'use strict';
const path = require('node:path');
const crypto = require('node:crypto');
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const { openDb } = require('./db');
const cards = require('./lib/cards');
const v = require('./lib/validate');
const { AppError } = v;

// ===================== CONFIG =====================
const CONFIG = {
  port: parseInt(process.env.PORT || '3000', 10),
  dbPath: process.env.DB_PATH || './data/bingo.sqlite',
  corsOrigin: (process.env.CORS_ORIGIN || '').trim(), // empty = same-origin only
  trustProxy: (process.env.TRUST_PROXY || '').trim(), // e.g. "1" behind a reverse proxy
  jsonLimit: '100kb',
  heartbeatMs: 25000,
  writeLimit: { windowMs: 60 * 1000, max: 30 }, // create / reset / delete
  callLimit: { windowMs: 60 * 1000, max: 120 }, // caller button
  maxSseClientsPerGame: 500,
  maxSseClientsTotal: 5000,
  shutdownTimeoutMs: 5000,
  limits: {
    titleMax: 80,
    subtitleMax: 120,
    itemsMax: 200,
    itemLenMax: 60,
    rangeMax: 999,
    gridSizes: [3, 4, 5],
    cardCountMax: 50
  }
};
// ==================================================

const PUBLIC_DIR = path.join(__dirname, 'public');
const store = openDb(CONFIG.dbPath);
const app = express();
app.disable('x-powered-by');
if (CONFIG.trustProxy) {
  app.set('trust proxy', /^\d+$/.test(CONFIG.trustProxy) ? Number(CONFIG.trustProxy) : CONFIG.trustProxy === 'true' ? true : CONFIG.trustProxy);
}

app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: false,
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'"],
        imgSrc: ["'self'", 'data:'],
        connectSrc: ["'self'"],
        fontSrc: ["'self'"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        frameAncestors: ["'none'"]
      }
    },
    crossOriginResourcePolicy: { policy: CONFIG.corsOrigin ? 'cross-origin' : 'same-origin' }
  })
);

// One log line per request: method, path (no query string), status, duration. Never headers or bodies.
app.use((req, res, next) => {
  const start = process.hrtime.bigint();
  res.once('close', () => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    console.log(`${new Date().toISOString()} ${req.method} ${req.path} ${res.statusCode} ${ms.toFixed(1)}ms`);
  });
  next();
});

app.get('/healthz', (req, res) => res.json({ ok: true }));

// ---------- SSE registry ----------
const sse = new Map(); // gameId -> Set<res>
let sseTotal = 0;

function broadcast(gameId, event, data) {
  const set = sse.get(gameId);
  if (!set) return;
  const msg = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const res of set) {
    try {
      res.write(msg);
    } catch (_) {
      set.delete(res);
      sseTotal--;
    }
  }
}

function dropClient(gameId, res) {
  const set = sse.get(gameId);
  if (set && set.delete(res)) {
    sseTotal--;
    if (set.size === 0) sse.delete(gameId);
  }
}

const heartbeat = setInterval(() => {
  for (const set of sse.values()) {
    for (const res of set) {
      try {
        res.write(': heartbeat\n\n');
      } catch (_) {
        /* closed; cleanup happens on 'close' */
      }
    }
  }
}, CONFIG.heartbeatMs);

// ---------- helpers ----------
const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');

function publicGame(g) {
  const out = {
    id: g.id,
    title: g.title,
    subtitle: g.subtitle,
    mode: g.mode,
    gridSize: g.gridSize,
    freeCenter: g.freeCenter,
    cardCount: g.cardCount,
    status: g.status
  };
  if (g.mode === 'numbers') out.rangeMax = g.rangeMax;
  return out;
}

function sendError(res, status, code, message) {
  res.status(status).json({ error: { code, message } });
}

function requireHost(req, res, next) {
  const token = v.parseBearer(req.get('authorization'));
  if (!token) return next(new AppError(401, 'UNAUTHORIZED', 'Host token required (Authorization: Bearer <token>).'));
  const given = Buffer.from(sha256(token), 'hex');
  const stored = Buffer.from(req.game.hostTokenHash, 'hex');
  if (given.length !== stored.length || !crypto.timingSafeEqual(given, stored)) {
    return next(new AppError(403, 'FORBIDDEN', 'Invalid host token.'));
  }
  next();
}

const limiterHandler = (req, res) => sendError(res, 429, 'RATE_LIMITED', 'Too many requests. Please slow down and try again shortly.');
const writeLimiter = rateLimit({
  ...CONFIG.writeLimit,
  standardHeaders: true,
  legacyHeaders: false,
  handler: limiterHandler,
  skip: (req) => req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS' || /\/call$/.test(req.path)
});
const callLimiter = rateLimit({
  ...CONFIG.callLimit,
  standardHeaders: true,
  legacyHeaders: false,
  handler: limiterHandler
});

// ---------- API ----------
const api = express.Router();

if (CONFIG.corsOrigin) {
  api.use((req, res, next) => {
    res.set('Access-Control-Allow-Origin', CONFIG.corsOrigin);
    res.set('Vary', 'Origin');
    res.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.set('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
  });
}

api.use(express.json({ limit: CONFIG.jsonLimit }));
api.use(writeLimiter);

api.param('id', (req, res, next, raw) => {
  try {
    req.gameId = v.validateGameId(raw);
    const game = store.getGame(req.gameId);
    if (!game) throw new AppError(404, 'GAME_NOT_FOUND', 'Game not found.');
    req.game = game;
    next();
  } catch (e) {
    next(e);
  }
});

api.post('/games', (req, res) => {
  const input = v.validateCreateBody(req.body, CONFIG.limits);
  const pool = input.mode === 'numbers' ? Array.from({ length: input.rangeMax }, (_, i) => String(i + 1)) : input.items;
  const seed = crypto.randomBytes(8).toString('hex');

  let result;
  try {
    result = cards.generateCards({
      pool,
      size: input.gridSize,
      freeCenter: input.freeCenter,
      count: input.cardCount,
      seed
    });
  } catch (e) {
    if (e instanceof cards.CardError) throw new AppError(422, e.code, e.message);
    throw e;
  }

  const hostToken = crypto.randomBytes(24).toString('base64url');
  const id = store.createGame({
    ...input,
    seed,
    hostTokenHash: sha256(hostToken),
    cards: result.cards
  });
  const game = store.getGame(id);
  res.status(201).json({ id, hostToken, cards: result.cards, game: publicGame(game) });
});

api.get('/games/:id', (req, res) => {
  res.json(publicGame(req.game));
});

api.get('/games/:id/cards/:number', (req, res) => {
  const n = v.parseCardNumber(req.params.number, req.game.cardCount);
  const card = store.getCard(req.game.id, n);
  if (!card) throw new AppError(404, 'CARD_NOT_FOUND', 'Card not found.');
  res.json(card);
});

api.get('/games/:id/state', (req, res) => {
  res.json(store.getState(req.game));
});

api.post('/games/:id/call', callLimiter, requireHost, (req, res) => {
  const r = store.recordNextCall(req.game);
  if (!r) throw new AppError(409, 'ALL_CALLED', 'All values have already been called.');
  broadcast(req.game.id, 'call', r);
  res.json(r);
});

api.post('/games/:id/reset', requireHost, (req, res) => {
  store.resetCalls(req.game.id);
  broadcast(req.game.id, 'reset', {});
  res.json({ ok: true });
});

api.get('/games/:id/events', (req, res, next) => {
  const gid = req.game.id;
  const set = sse.get(gid) || new Set();
  if (set.size >= CONFIG.maxSseClientsPerGame || sseTotal >= CONFIG.maxSseClientsTotal) {
    return next(new AppError(503, 'TOO_MANY_LISTENERS', 'Too many live listeners. Try again later.'));
  }
  res.set({
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no'
  });
  res.flushHeaders();
  res.write('retry: 3000\n: connected\n\n');
  set.add(res);
  sse.set(gid, set);
  sseTotal++;
  req.on('close', () => dropClient(gid, res));
});

api.delete('/games/:id', requireHost, (req, res) => {
  const gid = req.game.id;
  store.deleteGame(gid);
  broadcast(gid, 'deleted', {});
  const set = sse.get(gid);
  if (set) {
    for (const r of set) {
      try {
        r.end();
      } catch (_) {
        /* ignore */
      }
    }
    sseTotal -= set.size;
    sse.delete(gid);
  }
  res.json({ ok: true });
});

api.use((req, res) => sendError(res, 404, 'NOT_FOUND', 'Unknown API route.'));
app.use('/api', api);

// ---------- static + SPA ----------
app.use(express.static(PUBLIC_DIR, { maxAge: '1h' }));
app.get('/play/:id', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'index.html')));
app.use((req, res) => sendError(res, 404, 'NOT_FOUND', 'Not found.'));

// ---------- error handler ----------
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (res.headersSent) return res.end();
  if (err instanceof AppError) return sendError(res, err.status, err.code, err.message);
  if (err && err.type === 'entity.too.large') return sendError(res, 413, 'PAYLOAD_TOO_LARGE', 'Request body is too large (max 100kb).');
  if (err && err.type === 'entity.parse.failed') return sendError(res, 400, 'INVALID_JSON', 'Request body is not valid JSON.');
  console.error(`${new Date().toISOString()} ERROR ${req.method} ${req.path}: ${err && err.message}`);
  sendError(res, 500, 'INTERNAL_ERROR', 'Something went wrong.');
});

// ---------- startup / shutdown ----------
const server = app.listen(CONFIG.port, () => {
  console.log(`Bingo server listening on http://localhost:${CONFIG.port} (db: ${CONFIG.dbPath})`);
});

let shuttingDown = false;
function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(`${signal} received, shutting down...`);
  clearInterval(heartbeat);
  for (const set of sse.values()) {
    for (const res of set) {
      try {
        res.end();
      } catch (_) {
        /* ignore */
      }
    }
  }
  sse.clear();
  sseTotal = 0;
  const force = setTimeout(() => process.exit(1), CONFIG.shutdownTimeoutMs);
  force.unref();
  server.close(() => {
    try {
      store.close();
    } catch (_) {
      /* ignore */
    }
    process.exit(0);
  });
  if (typeof server.closeAllConnections === 'function') server.closeAllConnections();
}
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

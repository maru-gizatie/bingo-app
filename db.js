'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const Database = require('better-sqlite3');

const ID_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

const SCHEMA_V1 = `
CREATE TABLE IF NOT EXISTS games (
  id TEXT PRIMARY KEY,
  host_token_hash TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  mode TEXT NOT NULL CHECK (mode IN ('numbers','words')),
  range_max INTEGER NOT NULL,
  grid_size INTEGER NOT NULL CHECK (grid_size IN (3,4,5)),
  free_center INTEGER NOT NULL CHECK (free_center IN (0,1)),
  card_count INTEGER NOT NULL CHECK (card_count BETWEEN 1 AND 50),
  seed TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','closed'))
);
CREATE TABLE IF NOT EXISTS game_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  value TEXT NOT NULL,
  position INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS cards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  card_number INTEGER NOT NULL,
  cells TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  UNIQUE (game_id, card_number)
);
CREATE TABLE IF NOT EXISTS calls (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  value TEXT NOT NULL,
  call_order INTEGER NOT NULL,
  called_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  UNIQUE (game_id, value),
  UNIQUE (game_id, call_order)
);
CREATE INDEX IF NOT EXISTS idx_items_game ON game_items(game_id);
CREATE INDEX IF NOT EXISTS idx_cards_game ON cards(game_id);
CREATE INDEX IF NOT EXISTS idx_calls_game ON calls(game_id);
`;

function migrate(db) {
  const v = db.pragma('user_version', { simple: true });
  if (v < 1) {
    db.transaction(() => {
      db.exec(SCHEMA_V1);
      db.pragma('user_version = 1');
    })();
  }
}

function mapGame(r) {
  if (!r) return null;
  return {
    id: r.id,
    hostTokenHash: r.host_token_hash,
    title: r.title,
    subtitle: r.subtitle,
    mode: r.mode,
    rangeMax: r.range_max,
    gridSize: r.grid_size,
    freeCenter: r.free_center === 1,
    cardCount: r.card_count,
    seed: r.seed,
    createdAt: r.created_at,
    status: r.status
  };
}

function newGameId() {
  let id = '';
  for (let i = 0; i < 8; i++) id += ID_ALPHABET[crypto.randomInt(ID_ALPHABET.length)];
  return id;
}

function openDb(dbPath) {
  fs.mkdirSync(path.dirname(path.resolve(dbPath)), { recursive: true });
  const db = new Database(dbPath);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  migrate(db);

  const q = {
    insGame: db.prepare(`INSERT INTO games (id, host_token_hash, title, subtitle, mode, range_max, grid_size, free_center, card_count, seed)
                         VALUES (@id, @hostTokenHash, @title, @subtitle, @mode, @rangeMax, @gridSize, @freeCenter, @cardCount, @seed)`),
    insItem: db.prepare('INSERT INTO game_items (game_id, value, position) VALUES (?, ?, ?)'),
    insCard: db.prepare('INSERT INTO cards (game_id, card_number, cells) VALUES (?, ?, ?)'),
    getGame: db.prepare('SELECT * FROM games WHERE id = ?'),
    items: db.prepare('SELECT value FROM game_items WHERE game_id = ? ORDER BY position'),
    card: db.prepare('SELECT card_number, cells FROM cards WHERE game_id = ? AND card_number = ?'),
    calls: db.prepare('SELECT value, call_order, called_at FROM calls WHERE game_id = ? ORDER BY call_order DESC'),
    callValues: db.prepare('SELECT value FROM calls WHERE game_id = ?'),
    insCall: db.prepare('INSERT INTO calls (game_id, value, call_order) VALUES (?, ?, ?)'),
    delCalls: db.prepare('DELETE FROM calls WHERE game_id = ?'),
    delGame: db.prepare('DELETE FROM games WHERE id = ?')
  };

  function getItems(gameId) {
    return q.items.all(gameId).map((r) => r.value);
  }

  function poolOf(game) {
    if (game.mode === 'numbers') return Array.from({ length: game.rangeMax }, (_, i) => String(i + 1));
    return getItems(game.id);
  }

  const createTx = db.transaction((g) => {
    let id = newGameId();
    for (let i = 0; i < 10 && q.getGame.get(id); i++) id = newGameId();
    if (q.getGame.get(id)) throw new Error('Could not allocate a game id');
    q.insGame.run({
      id,
      hostTokenHash: g.hostTokenHash,
      title: g.title,
      subtitle: g.subtitle,
      mode: g.mode,
      rangeMax: g.rangeMax,
      gridSize: g.gridSize,
      freeCenter: g.freeCenter ? 1 : 0,
      cardCount: g.cardCount,
      seed: g.seed
    });
    if (g.mode === 'words') g.items.forEach((v, i) => q.insItem.run(id, v, i));
    for (const c of g.cards) q.insCard.run(id, c.cardNumber, JSON.stringify(c.cells));
    return id;
  });

  const callTx = db.transaction((game, pick) => {
    const used = new Set(q.callValues.all(game.id).map((r) => r.value));
    const pool = poolOf(game);
    const remaining = pool.filter((v) => !used.has(v));
    if (remaining.length === 0) return null;
    const value = remaining[pick(remaining.length)];
    const order = used.size + 1;
    q.insCall.run(game.id, value, order);
    return { value, order, remaining: remaining.length - 1, total: pool.length };
  });

  return {
    createGame: (g) => createTx(g),
    getGame: (id) => mapGame(q.getGame.get(id)),
    getCard(gameId, n) {
      const r = q.card.get(gameId, n);
      return r ? { cardNumber: r.card_number, cells: JSON.parse(r.cells) } : null;
    },
    getState(game) {
      const calls = q.calls
        .all(game.id)
        .map((r) => ({ value: r.value, order: r.call_order, calledAt: r.called_at }));
      const total = game.mode === 'numbers' ? game.rangeMax : getItems(game.id).length;
      return { calls, total, called: calls.length, remaining: total - calls.length };
    },
    recordNextCall: (game, pick = (n) => crypto.randomInt(n)) => callTx(game, pick),
    resetCalls: (id) => q.delCalls.run(id).changes,
    deleteGame: (id) => q.delGame.run(id).changes,
    close: () => db.close()
  };
}

module.exports = { openDb };

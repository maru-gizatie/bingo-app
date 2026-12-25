# Bingo App

Printable, unique bingo cards plus a live caller. Hosts create a game, print cards and call numbers or words. Players open a short link (or enter a game code) on their phone, see their card and watch calls arrive in real time. English and Amharic are supported.

**Stack:** Node.js 20+, Express, SQLite (better-sqlite3), Server-Sent Events, helmet, express-rate-limit. The frontend is one HTML file plus `app.js` and `style.css`, with no framework and no build step.

## Project structure

```
bingo-app/
  package.json
  server.js            Express app, routes, SSE, startup/shutdown
  db.js                SQLite schema, migration, data-access functions
  lib/cards.js         Pure card generation + win checking
  lib/validate.js      Input validation helpers + AppError
  public/index.html    Markup for host and player views
  public/app.js        All client logic + TRANSLATIONS object
  public/style.css     Styles, dark mode, print stylesheet
  .env.example
  README.md
```

## Prerequisites

- Node.js 20 or newer (`node -v`)
- A C/C++ toolchain is only needed if no prebuilt better-sqlite3 binary exists for your platform

## Install and run

```bash
npm install
npm start
```

Open <http://localhost:3000>.

To load settings from a `.env` file (Node 20.6+):

```bash
cp .env.example .env
npm run start:env
```

| Variable | Default | Meaning |
| --- | --- | --- |
| `PORT` | `3000` | HTTP port |
| `DB_PATH` | `./data/bingo.sqlite` | SQLite file (directory is created automatically) |
| `CORS_ORIGIN` | empty | Optional single allowed origin for API calls |
| `TRUST_PROXY` | empty | Set to `1` behind one reverse proxy so rate limits see real client IPs |

Limits and defaults live in the `CONFIG` object at the top of `server.js`.

## Voice announcements

In a numbers game the host page speaks each call through the browser's Web Speech API (`speechSynthesis`), for example "B... Seven!", "I... Twenty-two!", "O... Seventy-two!". Letters follow the standard ranges: B 1–15, I 16–30, N 31–45, G 46–60, O 61–75. Numbers above 75 are spoken without a letter. Word games speak the word itself.

Host controls, under the caller panel: **Enable voice** (saved in this browser), **Volume**, **Speech speed**, and **Repeat last number**. Announcements play one at a time from a queue, so calls never talk over each other. Volume and speed changes apply from the next announcement. Only the host's page speaks; player pages stay silent.

## Try it with example data

**Numbers game (classic 5x5, free center, 1-75):** on the home page enter a title, keep "Numbers", set highest number 75, size 5x5, free center on, 10 cards, then **Create game**. Print the cards, press **Call next** (or Space), and open the player link on a phone.

**Words game:** choose "Words" and paste, one per line:

```
ሰላም
እንጀራ
ቡና
Apple
Banana
Cherry
Mango
Orange
Papaya
Lemon
Guava
Grape
```

Choose 3x3 with free center and 5 cards (8 words needed per card, 12 are provided).

**Same thing with curl:**

```bash
curl -s -X POST http://localhost:3000/api/games \
  -H 'Content-Type: application/json' \
  -d '{"title":"Sunday Bingo","mode":"numbers","rangeMax":75,"gridSize":5,"freeCenter":true,"cardCount":3}'
# keep "id" and "hostToken" from the response
curl -s http://localhost:3000/api/games/ID
curl -s http://localhost:3000/api/games/ID/cards/1
curl -s -X POST http://localhost:3000/api/games/ID/call -H 'Authorization: Bearer HOST_TOKEN'
curl -s http://localhost:3000/api/games/ID/state
curl -N http://localhost:3000/api/games/ID/events
```

## API summary

| Method and path | Auth | Purpose |
| --- | --- | --- |
| `POST /api/games` | none | Create a game, returns `{ id, hostToken, cards, game }` |
| `GET /api/games/:id` | none | Public game info |
| `GET /api/games/:id/cards/:number` | none | One card |
| `GET /api/games/:id/state` | none | Calls (newest first) and remaining |
| `POST /api/games/:id/call` | host | Draw the next value (409 when all called) |
| `POST /api/games/:id/reset` | host | Clear calls, keep cards |
| `GET /api/games/:id/events` | none | SSE: `call`, `reset`, `deleted`, heartbeat comment every 25 s |
| `DELETE /api/games/:id` | host | Delete game and all rows |
| `GET /healthz` | none | `{ "ok": true }` |

Host auth is `Authorization: Bearer <hostToken>`. Errors are always `{ "error": { "code", "message" } }`.

## Unit-test-style examples

Run from the project root with `node` (no test framework needed):

```js
const assert = require('node:assert');
const c = require('./lib/cards');

// 5x5 card, free center, numbers 1..75
const pool = Array.from({ length: 75 }, (_, i) => String(i + 1));
const opts = { pool, size: 5, freeCenter: true, count: 20, seed: 'demo-seed' };
const a = c.generateCards(opts);
const b = c.generateCards(opts);
assert.deepStrictEqual(a.cards, b.cards);              // deterministic for the same seed
assert.strictEqual(a.cards[0].cells.length, 25);
assert.strictEqual(a.cards[0].cells[12], null);        // free center
assert.strictEqual(new Set(a.cards[0].cells.filter(x => x !== null)).size, 24); // 24 distinct numbers
const keys = a.cards.map(x => x.cells.filter(v => v !== null).sort().join(','));
assert.strictEqual(new Set(keys).size, 20);            // all cards differ

// Not enough values
assert.throws(() => c.generateCards({ pool: pool.slice(0, 10), size: 5, freeCenter: true, count: 1, seed: 's' }),
  /needs at least 24/);
// Not enough combinations for unique cards: C(9,8)=9 < 10
assert.throws(() => c.generateCards({ pool: pool.slice(0, 9), size: 3, freeCenter: true, count: 10, seed: 's' }),
  /at least 10 values/);

// Win checking: top row complete (free center is automatic)
const cells = a.cards[0].cells;
assert.deepStrictEqual(c.checkWins({ size: 5, cells, marked: [0, 1, 2, 3, 4] }), ['row-1']);
// Middle row needs only 4 marks because the center is free
assert.ok(c.checkWins({ size: 5, cells, marked: [10, 11, 13, 14] }).includes('row-3'));
// Four corners
assert.ok(c.checkWins({ size: 5, cells, marked: [0, 4, 20, 24] }).includes('corners'));
console.log('all good');
```

## Back up the SQLite file

The database runs in WAL mode, so do not copy only the `.sqlite` file while the server is running. Use one of:

```bash
# Safest (needs the sqlite3 CLI): consistent online backup
sqlite3 data/bingo.sqlite ".backup 'backup-$(date +%F).sqlite'"

# Or stop the server, then copy the file and any -wal/-shm files
cp data/bingo.sqlite* /safe/place/
```

To restore, stop the server and put the backup at `DB_PATH`. Schedule the first command with cron for regular backups.

## Deploy

### Linux server (systemd + nginx)

1. Install Node.js 20+, then `git clone` the repo to `/opt/bingo-app` and run `npm ci --omit=dev`.
2. Create `/etc/systemd/system/bingo.service`:

```ini
[Unit]
Description=Bingo app
After=network.target

[Service]
WorkingDirectory=/opt/bingo-app
ExecStart=/usr/bin/node server.js
Environment=PORT=3000
Environment=DB_PATH=/var/lib/bingo/bingo.sqlite
Environment=TRUST_PROXY=1
User=bingo
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

3. `sudo mkdir -p /var/lib/bingo && sudo chown bingo /var/lib/bingo`, then `sudo systemctl enable --now bingo`.
4. Put nginx in front with HTTPS (for example via certbot). SSE needs buffering off:

```nginx
location / {
  proxy_pass http://127.0.0.1:3000;
  proxy_http_version 1.1;
  proxy_set_header Connection "";
  proxy_set_header Host $host;
  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  proxy_buffering off;
  proxy_read_timeout 1h;
}
```

### Render or Railway

- Build command: `npm install`. Start command: `npm start`.
- Attach a **persistent disk/volume** (for example mounted at `/data`) and set `DB_PATH=/data/bingo.sqlite`. Without a volume the database is lost on every deploy.
- Set `TRUST_PROXY=1`. Render and Railway provide the `PORT` variable automatically.
- Run a single instance only (see limitations).

## Known limitations

- SSE broadcasting is held in memory, so it works with a single server process only. Multiple instances would need a shared pub/sub layer.
- There are no user accounts. Whoever holds the host key controls the game, and a lost key cannot be recovered. The host key is stored in the host's browser `localStorage`.
- Marks are stored per device in `localStorage`. They are not synced across devices.
- Anyone who knows a game code can view any card number. There is no per-player authentication.
- Games never expire automatically. Delete old games from the host screen, or add a cleanup job.
- Free center works on 3x3 and 5x5 only. A 4x4 grid has no center cell.
- Card uniqueness is bounded by random retries (20 attempts, 200 redraws per card). When a request is barely feasible the server returns a clear error asking for more values.
- Speech synthesis depends on the browser and installed voices. Amharic voices are often missing.

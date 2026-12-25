'use strict';
/**
 * Pure card-generation logic. No I/O, no globals, deterministic for a given seed.
 * Cell values are always strings. A free center is stored as null.
 */

class CardError extends Error {
  constructor(code, message, minimum) {
    super(message);
    this.name = 'CardError';
    this.code = code;
    this.minimum = minimum;
  }
}

// FNV-1a: string seed -> uint32
function hashSeed(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Fisher-Yates; returns a new array
function shuffle(arr, rand) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
}

function freeIndex(size) {
  return size % 2 === 1 ? (size * size - 1) / 2 : -1;
}

function cellsNeeded(size, freeCenter) {
  return size * size - (freeCenter ? 1 : 0);
}

// C(n, k), capped at `cap` (avoids overflow)
function combinationsCapped(n, k, cap) {
  if (k > n) return 0;
  k = Math.min(k, n - k);
  let r = 1;
  for (let i = 1; i <= k; i++) {
    r = (r * (n - k + i)) / i;
    if (r >= cap) return cap;
  }
  return Math.round(r);
}

// Smallest pool size that can yield `count` different cards of `need` cells
function minPoolForUnique(need, count) {
  let m = need;
  while (combinationsCapped(m, need, count) < count) m++;
  return m;
}

function layout(picked, size, freeCenter) {
  const cells = new Array(size * size);
  const fi = freeCenter ? freeIndex(size) : -1;
  let k = 0;
  for (let i = 0; i < cells.length; i++) cells[i] = i === fi ? null : picked[k++];
  return cells;
}

/**
 * generateCards({ pool, size, freeCenter, count, seed, maxAttempts, maxRedraws })
 * Returns { cards: [{ cardNumber, cells }], attempt }.
 * Uniqueness = identical sorted value sets are duplicates.
 * Loops are bounded: at most maxAttempts * count * maxRedraws shuffles.
 */
function generateCards({ pool, size, freeCenter, count, seed, maxAttempts = 20, maxRedraws = 200 }) {
  if (!Array.isArray(pool)) throw new CardError('INVALID_POOL', 'pool must be an array.');
  if (freeCenter && size % 2 === 0) throw new CardError('INVALID_FREE_CENTER', 'A free center needs an odd grid size.');
  const need = cellsNeeded(size, freeCenter);
  const distinct = new Set(pool).size;
  if (distinct !== pool.length) throw new CardError('DUPLICATE_VALUES', 'pool values must be distinct.');
  if (pool.length < need) {
    throw new CardError(
      'NOT_ENOUGH_VALUES',
      `Not enough values: a ${size}x${size} card${freeCenter ? ' with a free center' : ''} needs at least ${need} distinct values, but only ${pool.length} were provided.`,
      need
    );
  }
  const minUnique = minPoolForUnique(need, count);
  if (pool.length < minUnique) {
    throw new CardError(
      'NOT_ENOUGH_FOR_UNIQUE_CARDS',
      `Cannot make ${count} different cards from ${pool.length} values. You need at least ${minUnique} values for ${count} unique ${size}x${size} cards.`,
      minUnique
    );
  }

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const rand = mulberry32(hashSeed(attempt === 0 ? seed : `${seed}:${attempt}`));
    const seen = new Set();
    const out = [];
    let ok = true;
    for (let n = 1; n <= count && ok; n++) {
      let placed = false;
      for (let r = 0; r < maxRedraws; r++) {
        const picked = shuffle(pool, rand).slice(0, need);
        const key = picked.slice().sort().join('\u0001');
        if (!seen.has(key)) {
          seen.add(key);
          out.push({ cardNumber: n, cells: layout(picked, size, freeCenter) });
          placed = true;
          break;
        }
      }
      if (!placed) ok = false;
    }
    if (ok) return { cards: out, attempt };
  }
  throw new CardError(
    'GENERATION_FAILED',
    `Could not generate ${count} unique cards after ${maxAttempts} attempts. Add more values (at least ${minUnique + 5} is safer).`,
    minUnique + 5
  );
}

// Win patterns as index lists (row-major)
function winPatterns(size) {
  const p = [];
  for (let r = 0; r < size; r++) {
    p.push({ id: `row-${r + 1}`, indices: Array.from({ length: size }, (_, c) => r * size + c) });
  }
  for (let c = 0; c < size; c++) {
    p.push({ id: `col-${c + 1}`, indices: Array.from({ length: size }, (_, r) => r * size + c) });
  }
  p.push({ id: 'diag-main', indices: Array.from({ length: size }, (_, i) => i * size + i) });
  p.push({ id: 'diag-anti', indices: Array.from({ length: size }, (_, i) => i * size + (size - 1 - i)) });
  p.push({ id: 'corners', indices: [0, size - 1, size * (size - 1), size * size - 1] });
  p.push({ id: 'full', indices: Array.from({ length: size * size }, (_, i) => i) });
  return p;
}

/**
 * checkWins({ size, cells, marked }) -> array of completed pattern ids.
 * `marked` is any iterable of cell indices. Free (null) cells always count as marked.
 */
function checkWins({ size, cells, marked }) {
  const m = new Set(marked);
  const ok = (i) => cells[i] === null || m.has(i);
  return winPatterns(size)
    .filter((pat) => pat.indices.every(ok))
    .map((pat) => pat.id);
}

module.exports = {
  CardError,
  hashSeed,
  mulberry32,
  shuffle,
  freeIndex,
  cellsNeeded,
  combinationsCapped,
  minPoolForUnique,
  generateCards,
  winPatterns,
  checkWins
};

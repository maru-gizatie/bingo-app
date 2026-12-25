'use strict';

class AppError extends Error {
  constructor(status, code, message) {
    super(message);
    this.name = 'AppError';
    this.status = status;
    this.code = code;
  }
}

const bad = (message, code = 'VALIDATION_ERROR') => new AppError(400, code, message);
const len = (s) => Array.from(s).length;

function cleanText(s) {
  return s.normalize('NFC').replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
}

function isPlainObject(x) {
  return x !== null && typeof x === 'object' && !Array.isArray(x);
}

function validateCreateBody(body, L) {
  if (!isPlainObject(body)) throw bad('Request body must be a JSON object.');

  if (typeof body.title !== 'string') throw bad('title is required and must be a string.');
  const title = cleanText(body.title);
  if (title.length < 1 || len(title) > L.titleMax) throw bad(`title must be 1-${L.titleMax} characters.`);

  let subtitle = '';
  if (body.subtitle !== undefined && body.subtitle !== null) {
    if (typeof body.subtitle !== 'string') throw bad('subtitle must be a string.');
    subtitle = cleanText(body.subtitle);
    if (len(subtitle) > L.subtitleMax) throw bad(`subtitle must be at most ${L.subtitleMax} characters.`);
  }

  if (body.mode !== 'numbers' && body.mode !== 'words') throw bad("mode must be 'numbers' or 'words'.");
  const mode = body.mode;

  if (!Number.isInteger(body.gridSize) || !L.gridSizes.includes(body.gridSize)) {
    throw bad(`gridSize must be one of ${L.gridSizes.join(', ')}.`);
  }
  const gridSize = body.gridSize;

  if (!Number.isInteger(body.cardCount) || body.cardCount < 1 || body.cardCount > L.cardCountMax) {
    throw bad(`cardCount must be an integer from 1 to ${L.cardCountMax}.`);
  }
  const cardCount = body.cardCount;

  let freeCenter = true;
  if (body.freeCenter !== undefined) {
    if (typeof body.freeCenter !== 'boolean') throw bad('freeCenter must be true or false.');
    freeCenter = body.freeCenter;
  }
  if (gridSize % 2 === 0) freeCenter = false; // even grids have no center cell

  let rangeMax = 0;
  let items = [];
  if (mode === 'numbers') {
    if (!Number.isInteger(body.rangeMax) || body.rangeMax < 1 || body.rangeMax > L.rangeMax) {
      throw bad(`rangeMax must be an integer from 1 to ${L.rangeMax}.`);
    }
    rangeMax = body.rangeMax;
  } else {
    if (!Array.isArray(body.items)) throw bad('items must be an array of strings in words mode.');
    if (body.items.length > L.itemsMax) throw bad(`items may contain at most ${L.itemsMax} entries.`);
    const seen = new Set();
    for (const raw of body.items) {
      if (typeof raw !== 'string') throw bad('every item must be a string.');
      const item = cleanText(raw);
      if (item.length < 1) throw bad('items must not be empty.');
      if (len(item) > L.itemLenMax) throw bad(`each item must be at most ${L.itemLenMax} characters.`);
      const key = item.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        items.push(item);
      }
    }
  }

  return { title, subtitle, mode, rangeMax, items, gridSize, freeCenter, cardCount };
}

function validateGameId(raw) {
  if (typeof raw !== 'string' || !/^[A-Za-z0-9]{8}$/.test(raw)) {
    throw new AppError(400, 'INVALID_GAME_ID', 'Game code must be 8 letters or digits.');
  }
  return raw.toUpperCase();
}

function parseCardNumber(raw, max) {
  if (typeof raw !== 'string' || !/^\d{1,3}$/.test(raw)) {
    throw new AppError(400, 'INVALID_CARD_NUMBER', 'Card number must be a positive integer.');
  }
  const n = parseInt(raw, 10);
  if (n < 1 || n > max) throw new AppError(404, 'CARD_NOT_FOUND', `Card number must be between 1 and ${max}.`);
  return n;
}

function parseBearer(header) {
  if (typeof header !== 'string') return null;
  const m = /^Bearer ([A-Za-z0-9_-]{16,128})$/.exec(header.trim());
  return m ? m[1] : null;
}

module.exports = { AppError, cleanText, validateCreateBody, validateGameId, parseCardNumber, parseBearer };

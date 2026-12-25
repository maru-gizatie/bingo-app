(() => {
  'use strict';

  // ===================================================================
  // TRANSLATIONS: all UI strings live here. Use {name} for placeholders.
  // ===================================================================
  const TRANSLATIONS = {
    en: {
      appName: 'Bingo',
      skip: 'Skip to content',
      joinTitle: 'Join with code',
      joinLabel: 'Game code',
      joinBtn: 'Join',
      invalidCode: 'Enter the 8-character game code.',
      resumeTitle: 'Your saved game',
      resumeText: 'You have a saved game with code {id}.',
      resumeBtn: 'Resume game',
      createTitle: 'Create a new game',
      fTitle: 'Title',
      fSubtitle: 'Subtitle (optional)',
      fMode: 'Game type',
      modeNumbers: 'Numbers',
      modeWords: 'Words',
      fRange: 'Highest number (1–999)',
      fItems: 'Words (one per line, up to 200)',
      fGrid: 'Card size',
      fCount: 'Number of cards (1–50)',
      fFree: 'Free center square',
      createBtn: 'Create game',
      creating: 'Creating game…',
      titleRequired: 'Please enter a title.',
      itemsCount: '{n} unique items',
      needed: 'Each card needs {need} values.',
      warnTooFew: 'Not enough values: you need at least {n}.',
      warnCombos: 'To make {count} different cards you need at least {n} values.',
      warnDup: '{n} duplicate line(s) will be ignored.',
      warnLong: '{n} line(s) are longer than {max} characters.',
      warnMax: 'Too many items: the maximum is {max}.',
      warnRange: 'The highest number must be a whole number from 1 to 999.',
      warnCount: 'The number of cards must be a whole number from 1 to 50.',
      gameCode: 'Game code',
      shareLink: 'Player link',
      copy: 'Copy',
      copied: 'Copied.',
      copyFail: 'Could not copy automatically. Please copy it by hand.',
      hostToken: 'Host key',
      hostTokenNote: 'Your host key is shown only once and is saved in this browser. Keep it private.',
      caller: 'Caller',
      callNext: 'Call next',
      reset: 'Reset',
      speak: 'Enable voice',
      voiceVolume: 'Volume',
      voiceSpeed: 'Speech speed',
      repeatLast: 'Repeat last number',
      speakUnsupported: 'Speech is not supported in this browser.',
      spaceHint: 'Tip: press Space to call the next value.',
      lastFive: 'Last five',
      allCalls: 'All calls',
      print: 'Print cards',
      downloadKey: 'Download answer key (.txt)',
      deleteGame: 'Delete game',
      confirmDelete: 'Delete this game and all its cards? This cannot be undone.',
      confirmReset: 'Clear all calls and start a new round?',
      cardsPreview: 'Cards',
      cardOf: 'Card {n} of {m}',
      free: 'FREE',
      freeLabel: 'FREE = free space',
      remaining: '{n} left of {total}',
      noCalls: '—',
      allCalled: 'All values have been called.',
      resetDone: 'Calls cleared. New round!',
      cardNumber: 'Your card number',
      showCard: 'Show card',
      yourCard: 'Your card',
      cardHint: 'Enter a card number from 1 to {max}.',
      invalidCard: 'Enter a card number from 1 to {max}.',
      bingo: 'BINGO!',
      bingoWith: 'Pattern: {p}',
      patRow: 'Row {n}',
      patCol: 'Column {n}',
      patDiag: 'Diagonal',
      patCorners: 'Four corners',
      patFull: 'Full card',
      live: 'Live',
      offline: 'Reconnecting…',
      gameNotFound: 'Game not found. Check the code and try again.',
      errNetwork: 'Network problem. Please check your connection.',
      footer: 'Free bingo for classrooms, families, churches and communities.',
      deleted: 'This game was deleted by the host.',
      resetNotice: 'The host started a new round.',
      answerKey: 'Answer key',
      code: 'Code'
    },
    am: {
      appName: 'ቢንጎ',
      skip: 'ወደ ይዘቱ ዝለል',
      joinTitle: 'በኮድ ይቀላቀሉ',
      joinLabel: 'የጨዋታ ኮድ',
      joinBtn: 'ተቀላቀል',
      invalidCode: 'ባለ 8 ቁምፊ የጨዋታ ኮድ ያስገቡ።',
      resumeTitle: 'የተቀመጠ ጨዋታዎ',
      resumeText: 'ኮድ {id} ያለው የተቀመጠ ጨዋታ አለዎት።',
      resumeBtn: 'ጨዋታውን ቀጥል',
      createTitle: 'አዲስ ጨዋታ ፍጠር',
      fTitle: 'ርዕስ',
      fSubtitle: 'ንዑስ ርዕስ (አማራጭ)',
      fMode: 'የጨዋታ አይነት',
      modeNumbers: 'ቁጥሮች',
      modeWords: 'ቃላት',
      fRange: 'ከፍተኛው ቁጥር (1–999)',
      fItems: 'ቃላት (በአንድ መስመር አንድ፣ እስከ 200)',
      fGrid: 'የካርድ መጠን',
      fCount: 'የካርዶች ብዛት (1–50)',
      fFree: 'ነጻ የመሃል ካሬ',
      createBtn: 'ጨዋታ ፍጠር',
      creating: 'ጨዋታ በመፍጠር ላይ…',
      titleRequired: 'እባክዎ ርዕስ ያስገቡ።',
      itemsCount: '{n} ልዩ ቃላት',
      needed: 'እያንዳንዱ ካርድ {need} እሴቶች ያስፈልጉታል።',
      warnTooFew: 'እሴቶች በቂ አይደሉም፤ ቢያንስ {n} ያስፈልጋሉ።',
      warnCombos: '{count} የተለያዩ ካርዶች ለመስራት ቢያንስ {n} እሴቶች ያስፈልጋሉ።',
      warnDup: '{n} የተደጋገሙ መስመሮች ይዘለላሉ።',
      warnLong: '{n} መስመሮች ከ{max} ቁምፊ በላይ ናቸው።',
      warnMax: 'ብዙ ቃላት ነው፤ ከፍተኛው {max} ነው።',
      warnRange: 'ከፍተኛው ቁጥር ከ1 እስከ 999 ያለ ሙሉ ቁጥር መሆን አለበት።',
      warnCount: 'የካርዶች ብዛት ከ1 እስከ 50 ያለ ሙሉ ቁጥር መሆን አለበት።',
      gameCode: 'የጨዋታ ኮድ',
      shareLink: 'የተጫዋቾች አገናኝ',
      copy: 'ቅዳ',
      copied: 'ተቀድቷል።',
      copyFail: 'በራስ-ሰር መቅዳት አልተቻለም። እባክዎ በእጅ ይቅዱ።',
      hostToken: 'የአስተናጋጅ ቁልፍ',
      hostTokenNote: 'የአስተናጋጅ ቁልፍዎ አንድ ጊዜ ብቻ ይታያል፤ በዚህ አሳሽ ውስጥ ተቀምጧል። በሚስጥር ይያዙት።',
      caller: 'ጠሪ',
      callNext: 'ቀጣዩን ጥራ',
      reset: 'እንደገና አስጀምር',
      speak: 'ድምጽ አንቃ',
      voiceVolume: 'ድምጽ ደረጃ',
      voiceSpeed: 'የንግግር ፍጥነት',
      repeatLast: 'የመጨረሻውን ቁጥር ድገም',
      speakUnsupported: 'ይህ አሳሽ የድምጽ ንባብን አይደግፍም።',
      spaceHint: 'ጠቃሚ ምክር፦ ቀጣዩን ለመጥራት Space ይጫኑ።',
      lastFive: 'የመጨረሻዎቹ አምስት',
      allCalls: 'ሁሉም የተጠሩ',
      print: 'ካርዶችን አትም',
      downloadKey: 'የመልስ ቁልፍ አውርድ (.txt)',
      deleteGame: 'ጨዋታውን ሰርዝ',
      confirmDelete: 'ይህን ጨዋታ እና ካርዶቹን በሙሉ መሰረዝ ይፈልጋሉ? ይህ ሊመለስ አይችልም።',
      confirmReset: 'ሁሉንም ጥሪዎች አጽድቶ አዲስ ዙር ይጀመር?',
      cardsPreview: 'ካርዶች',
      cardOf: 'ካርድ {n} ከ{m}',
      free: 'ነጻ',
      freeLabel: 'ነጻ = ነጻ ካሬ',
      remaining: 'ከ{total} {n} ቀርተዋል',
      noCalls: '—',
      allCalled: 'ሁሉም እሴቶች ተጠርተዋል።',
      resetDone: 'ጥሪዎች ጸድተዋል። አዲስ ዙር!',
      cardNumber: 'የካርድዎ ቁጥር',
      showCard: 'ካርዱን አሳይ',
      yourCard: 'ካርድዎ',
      cardHint: 'ከ1 እስከ {max} ያለ የካርድ ቁጥር ያስገቡ።',
      invalidCard: 'ከ1 እስከ {max} ያለ የካርድ ቁጥር ያስገቡ።',
      bingo: 'ቢንጎ!',
      bingoWith: 'ንድፍ፦ {p}',
      patRow: 'ረድፍ {n}',
      patCol: 'ዓምድ {n}',
      patDiag: 'ሰያፍ',
      patCorners: 'አራት ማዕዘኖች',
      patFull: 'ሙሉ ካርድ',
      live: 'በቀጥታ',
      offline: 'እንደገና በመገናኘት ላይ…',
      gameNotFound: 'ጨዋታው አልተገኘም። ኮዱን አረጋግጠው እንደገና ይሞክሩ።',
      errNetwork: 'የአውታረ መረብ ችግር። ግንኙነትዎን ያረጋግጡ።',
      footer: 'ለትምህርት ቤቶች፣ ቤተሰቦች፣ አብያተ ክርስቲያናት እና ማህበረሰቦች ነጻ ቢንጎ።',
      deleted: 'ይህ ጨዋታ በአስተናጋጁ ተሰርዟል።',
      resetNotice: 'አስተናጋጁ አዲስ ዙር ጀምሯል።',
      answerKey: 'የመልስ ቁልፍ',
      code: 'ኮድ'
    }
  };

  const LIM = { itemsMax: 200, itemLenMax: 60, rangeMax: 999, cardMax: 50 };
  const GAME_ID_RE = /^[A-Za-z0-9]{8}$/;

  // ---------- tiny helpers ----------
  const $ = (id) => document.getElementById(id);
  const mk = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const lsGet = (k) => { try { return localStorage.getItem(k); } catch (_) { return null; } };
  const lsSet = (k, val) => { try { localStorage.setItem(k, val); } catch (_) { /* ignore */ } };
  const lsDel = (k) => { try { localStorage.removeItem(k); } catch (_) { /* ignore */ } };

  const S = {
    lang: 'en', view: 'host', game: null, cards: [], token: null,
    calls: [], total: 0, remaining: 0, es: null, poll: null, busy: false,
    speak: false, volume: 1, rate: 1, lastSpoken: null, resumeId: null,
    card: null, marks: new Set(), cellEls: [], lastWinKey: ''
  };

  function t(key, vars) {
    const dict = TRANSLATIONS[S.lang] || TRANSLATIONS.en;
    const s = dict[key] !== undefined ? dict[key] : TRANSLATIONS.en[key] !== undefined ? TRANSLATIONS.en[key] : key;
    return s.replace(/\{(\w+)\}/g, (m, k) => (vars && k in vars ? vars[k] : m));
  }

  let msgTimer = null;
  function showMsg(text, type) {
    const el = $('message');
    el.textContent = text;
    el.className = 'message ' + (type || 'info');
    clearTimeout(msgTimer);
    if (text) msgTimer = setTimeout(() => { el.textContent = ''; }, 9000);
  }

  class ApiError extends Error {
    constructor(status, code, message) { super(message); this.status = status; this.code = code; }
  }

  async function api(method, path, opts) {
    const o = opts || {};
    const headers = {};
    if (o.body !== undefined) headers['Content-Type'] = 'application/json';
    if (o.token) headers.Authorization = 'Bearer ' + o.token;
    let res;
    try {
      res = await fetch('/api' + path, { method, headers, body: o.body !== undefined ? JSON.stringify(o.body) : undefined });
    } catch (_) {
      throw new ApiError(0, 'NETWORK', t('errNetwork'));
    }
    let data = null;
    try { data = await res.json(); } catch (_) { /* no body */ }
    if (!res.ok) {
      const e = data && data.error ? data.error : {};
      throw new ApiError(res.status, e.code || 'ERROR', e.message || res.statusText);
    }
    return data;
  }

  // ---------- i18n ----------
  function applyStatic() {
    document.documentElement.lang = S.lang;
    document.title = t('appName');
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.getAttribute('data-i18n')); });
    const btn = $('lang-toggle');
    btn.textContent = S.lang === 'en' ? 'አማርኛ' : 'English';
    btn.lang = S.lang === 'en' ? 'am' : 'en';
  }

  function setLang(l) {
    S.lang = l;
    lsSet('bingo:lang', l);
    applyStatic();
    rerender();
  }

  // ---------- pure card helpers (mirror lib/cards.js) ----------
  function combosCapped(n, k, cap) {
    if (k > n) return 0;
    k = Math.min(k, n - k);
    let r = 1;
    for (let i = 1; i <= k; i++) { r = (r * (n - k + i)) / i; if (r >= cap) return cap; }
    return Math.round(r);
  }
  function minPoolForUnique(need, count) {
    let m = need;
    while (combosCapped(m, need, count) < count) m++;
    return m;
  }
  function winPatterns(size) {
    const p = [];
    for (let r = 0; r < size; r++) p.push({ id: 'row-' + (r + 1), idx: Array.from({ length: size }, (_, c) => r * size + c) });
    for (let c = 0; c < size; c++) p.push({ id: 'col-' + (c + 1), idx: Array.from({ length: size }, (_, r) => r * size + c) });
    p.push({ id: 'diag-main', idx: Array.from({ length: size }, (_, i) => i * size + i) });
    p.push({ id: 'diag-anti', idx: Array.from({ length: size }, (_, i) => i * size + (size - 1 - i)) });
    p.push({ id: 'corners', idx: [0, size - 1, size * (size - 1), size * size - 1] });
    p.push({ id: 'full', idx: Array.from({ length: size * size }, (_, i) => i) });
    return p;
  }
  function checkWins(size, cells, marked) {
    const ok = (i) => cells[i] === null || marked.has(i);
    return winPatterns(size).filter((p) => p.idx.every(ok)).map((p) => p.id);
  }
  function patName(id) {
    const m = /^(row|col)-(\d+)$/.exec(id);
    if (m) return t(m[1] === 'row' ? 'patRow' : 'patCol', { n: m[2] });
    const map = { 'diag-main': 'patDiag', 'diag-anti': 'patDiag', corners: 'patCorners', full: 'patFull' };
    return t(map[id] || 'patFull');
  }

  // ---------- caller rendering (shared by host and player) ----------
  function callIds() {
    return S.view === 'host'
      ? { current: 'current-value', last: 'last-five', all: 'all-calls', remaining: 'remaining' }
      : { current: 'p-current', last: 'p-last', all: 'p-all', remaining: 'p-remaining' };
  }
  function fillList(ol, list) {
    ol.replaceChildren();
    for (const c of list) {
      const li = mk('li', 'chip', c.value);
      li.title = '#' + c.order;
      ol.appendChild(li);
    }
  }
  function renderCalls() {
    const ids = callIds();
    const top = S.calls[0];
    const cur = $(ids.current);
    cur.textContent = top ? top.value : t('noCalls');
    cur.classList.toggle('empty', !top);
    fillList($(ids.last), S.calls.slice(0, 5));
    fillList($(ids.all), S.calls);
    $(ids.remaining).textContent = S.game ? t('remaining', { n: S.remaining, total: S.total }) : '';
  }
  function onCallsChanged() {
    renderCalls();
    if (S.view === 'player' && S.card) { paintCells(); evaluate(); }
  }
  function applyCall(d) {
    if (S.calls.some((c) => c.order === d.order)) return false;
    S.calls.unshift({ value: d.value, order: d.order });
    S.calls.sort((a, b) => b.order - a.order);
    S.total = d.total;
    S.remaining = d.remaining;
    onCallsChanged();
    return true;
  }
  async function refreshState() {
    if (!S.game) return;
    try {
      const r = await api('GET', `/games/${S.game.id}/state`);
      S.calls = r.calls.map((c) => ({ value: c.value, order: c.order }));
      S.total = r.total;
      S.remaining = r.remaining;
      onCallsChanged();
    } catch (e) { /* transient; SSE or next poll will retry */ }
  }

  // ---------- SSE ----------
  function setLive(on) {
    const el = $('live-status');
    el.hidden = false;
    el.textContent = t(on ? 'live' : 'offline');
    el.classList.toggle('off', !on);
    S.liveOn = on;
  }
  function closeStream() {
    if (S.es) { S.es.close(); S.es = null; }
    if (S.poll) { clearInterval(S.poll); S.poll = null; }
  }
  function parse(e) { try { return JSON.parse(e.data); } catch (_) { return null; } }
  function connect(id) {
    closeStream();
    if (!('EventSource' in window)) {
      S.poll = setInterval(refreshState, 5000);
      return;
    }
    const es = new EventSource(`/api/games/${id}/events`);
    S.es = es;
    es.onopen = () => { setLive(true); refreshState(); };
    es.onerror = () => setLive(false);
    es.addEventListener('call', (e) => {
      const d = parse(e);
      if (!d) return;
      const added = applyCall(d);
      if (added && S.view === 'host') announceCall(d);
    });
    es.addEventListener('reset', () => {
      onRoundReset();
      S.calls = [];
      S.remaining = S.total;
      if (S.view === 'player' && S.game) {
        for (let n = 1; n <= S.game.cardCount; n++) lsDel(`bingo:marks:${S.game.id}:${n}`);
        S.marks = new Set();
        showMsg(t('resetNotice'), 'ok');
      }
      S.lastWinKey = '';
      onCallsChanged();
    });
    es.addEventListener('deleted', () => {
      closeStream();
      setLive(false);
      showMsg(t('deleted'), 'error');
    });
  }

  // ---------- voice announcements (Web Speech API) ----------
  // Calls are spoken one at a time through a queue, so a new announcement
  // never cuts off or talks over the one before it.
  const speechOk = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  const VOICE_KEYS = { on: 'bingo:voice', volume: 'bingo:voiceVolume', rate: 'bingo:voiceRate' };
  const VOICE_QUEUE_MAX = 8; // pending announcements; beyond this the oldest pending one is dropped
  const BINGO_RANGES = [['B', 1, 15], ['I', 16, 30], ['N', 31, 45], ['G', 46, 60], ['O', 61, 75]];
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
    'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const voice = { queue: [], current: null, item: null, utterance: null, timer: null };

  // 0-999 as English words: 7 -> "seven", 22 -> "twenty-two", 72 -> "seventy-two"
  function numberToWords(n) {
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
    const rest = n % 100;
    return ONES[Math.floor(n / 100)] + ' hundred' + (rest ? ' ' + numberToWords(rest) : '');
  }
  function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function bingoLetter(n) {
    for (const [letter, lo, hi] of BINGO_RANGES) if (n >= lo && n <= hi) return letter;
    return null;
  }
  // Returns { text, lang } for one call. Number games get "B... Seven!"; word games speak the word.
  function announcementFor(value, mode) {
    if (mode !== 'numbers') {
      return { text: String(value), lang: S.lang === 'am' ? 'am-ET' : 'en-US' };
    }
    const n = Number(value);
    if (!Number.isInteger(n) || n < 1) return { text: String(value), lang: 'en-US' };
    const words = capitalize(numberToWords(n));
    const letter = bingoLetter(n); // null only for numbers above 75 (custom ranges)
    return { text: letter ? `${letter}... ${words}!` : `${words}!`, lang: 'en-US' };
  }
  function readSetting(raw, min, max, fallback) {
    const n = parseFloat(raw);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
  }
  function pickVoice(u, lang) {
    const want = lang.toLowerCase();
    const list = window.speechSynthesis.getVoices() || [];
    const match = list.find((v) => v.lang && v.lang.toLowerCase() === want)
      || list.find((v) => v.lang && v.lang.toLowerCase().startsWith(want.slice(0, 2)));
    if (match) u.voice = match;
  }

  function enqueueSpeech(item) {
    if (!S.speak || !speechOk) return;
    if (voice.queue.length >= VOICE_QUEUE_MAX) voice.queue.shift();
    voice.queue.push(item);
    if (!voice.current) playNextSpeech();
  }
  function playNextSpeech() {
    clearTimeout(voice.timer);
    voice.current = null;
    voice.utterance = null;
    voice.item = null;
    const item = voice.queue.shift();
    if (!item || !S.speak || !speechOk) return;
    const token = {};
    voice.current = token;
    voice.item = item;
    // A callback only moves the queue on if its utterance is still the current one.
    // This ignores late events from utterances that were stopped or timed out.
    const finish = () => { if (voice.current === token) playNextSpeech(); };
    try {
      const u = new SpeechSynthesisUtterance(item.text);
      u.lang = item.lang;
      u.volume = S.volume;
      u.rate = S.rate;
      pickVoice(u, item.lang);
      u.onend = finish;
      u.onerror = finish;
      voice.utterance = u; // keep a reference so the browser does not discard it mid-speech
      // Safety net: some browsers never fire onend. Move on after a generous estimate.
      voice.timer = setTimeout(finish, Math.max(4000, (item.text.length * 350) / S.rate));
      window.speechSynthesis.speak(u);
    } catch (_) {
      finish();
    }
  }
  function stopSpeech() {
    clearTimeout(voice.timer);
    voice.queue = [];
    voice.current = null;
    voice.utterance = null;
    voice.item = null;
    if (speechOk) {
      try { window.speechSynthesis.cancel(); } catch (_) { /* ignore */ }
    }
  }
  function announceCall(d) {
    S.lastSpoken = announcementFor(d.value, S.game ? S.game.mode : 'numbers');
    enqueueSpeech(S.lastSpoken);
    updateVoiceControls();
  }
  function repeatLast() {
    if (!S.lastSpoken || !S.speak || !speechOk) return;
    const same = (i) => i && i.text === S.lastSpoken.text;
    if (same(voice.item) || voice.queue.some(same)) return; // already being said or waiting
    enqueueSpeech(S.lastSpoken);
  }
  function onRoundReset() {
    stopSpeech();
    S.lastSpoken = null;
    updateVoiceControls();
  }
  function updateVoiceControls() {
    $('btn-repeat').disabled = !(S.speak && speechOk && S.lastSpoken);
  }
  function initVoice() {
    const sp = $('speak-toggle');
    const vol = $('voice-volume');
    const rate = $('voice-rate');
    S.volume = readSetting(lsGet(VOICE_KEYS.volume), 0, 1, 1);
    S.rate = readSetting(lsGet(VOICE_KEYS.rate), 0.5, 2, 1);
    S.speak = speechOk && lsGet(VOICE_KEYS.on) === 'on';
    vol.value = String(S.volume);
    rate.value = String(S.rate);
    $('voice-volume-out').textContent = Math.round(S.volume * 100) + '%';
    $('voice-rate-out').textContent = S.rate.toFixed(1) + '×';
    if (!speechOk) {
      sp.disabled = true;
      sp.title = t('speakUnsupported');
      vol.disabled = true;
      rate.disabled = true;
    }
    sp.checked = S.speak;
    sp.addEventListener('change', () => {
      S.speak = sp.checked;
      lsSet(VOICE_KEYS.on, S.speak ? 'on' : 'off');
      if (!S.speak) stopSpeech();
      updateVoiceControls();
    });
    // Volume and speed are read when each announcement starts, so changes apply from the next call.
    vol.addEventListener('input', () => {
      S.volume = readSetting(vol.value, 0, 1, 1);
      lsSet(VOICE_KEYS.volume, String(S.volume));
      $('voice-volume-out').textContent = Math.round(S.volume * 100) + '%';
    });
    rate.addEventListener('input', () => {
      S.rate = readSetting(rate.value, 0.5, 2, 1);
      lsSet(VOICE_KEYS.rate, String(S.rate));
      $('voice-rate-out').textContent = S.rate.toFixed(1) + '×';
    });
    $('btn-repeat').addEventListener('click', repeatLast);
    updateVoiceControls();
  }

  // ---------- host: form ----------
  function parseItems(text) {
    const seen = new Set();
    const items = [];
    let dup = 0, long = 0;
    for (const raw of text.split(/\r?\n/)) {
      const s = raw.normalize('NFC').replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
      if (!s) continue;
      if (Array.from(s).length > LIM.itemLenMax) long++;
      const k = s.toLowerCase();
      if (seen.has(k)) { dup++; continue; }
      seen.add(k);
      items.push(s);
    }
    return { items, dup, long };
  }
  function readForm() {
    const mode = document.querySelector('input[name="mode"]:checked').value;
    const size = parseInt($('f-grid').value, 10);
    const free = $('f-free').checked && size % 2 === 1;
    return {
      mode, size, free,
      count: Number($('f-count').value),
      range: Number($('f-range').value),
      parsed: parseItems($('f-items').value)
    };
  }
  function updateHints() {
    const f = readForm();
    const ul = $('form-hints');
    ul.replaceChildren();
    let blocking = false;
    const add = (text, cls) => ul.appendChild(mk('li', cls, text));
    const need = f.size * f.size - (f.free ? 1 : 0);
    add(t('needed', { need }));

    let pool = 0;
    if (f.mode === 'numbers') {
      if (!Number.isInteger(f.range) || f.range < 1 || f.range > LIM.rangeMax) { add(t('warnRange'), 'err'); blocking = true; }
      else pool = f.range;
      $('items-info').textContent = '';
    } else {
      pool = f.parsed.items.length;
      $('items-info').textContent = t('itemsCount', { n: pool });
      if (f.parsed.dup) add(t('warnDup', { n: f.parsed.dup }), 'warn');
      if (f.parsed.long) { add(t('warnLong', { n: f.parsed.long, max: LIM.itemLenMax }), 'err'); blocking = true; }
      if (pool > LIM.itemsMax) { add(t('warnMax', { max: LIM.itemsMax }), 'err'); blocking = true; }
    }
    const countOk = Number.isInteger(f.count) && f.count >= 1 && f.count <= LIM.cardMax;
    if (!countOk) { add(t('warnCount'), 'err'); blocking = true; }
    if (pool > 0 && pool < need) { add(t('warnTooFew', { n: need }), 'err'); blocking = true; }
    else if (pool >= need && countOk) {
      const m = minPoolForUnique(need, f.count);
      if (pool < m) { add(t('warnCombos', { count: f.count, n: m }), 'err'); blocking = true; }
    }
    S.blocking = blocking;
  }
  function onModeChange() {
    const words = document.querySelector('input[name="mode"]:checked').value === 'words';
    $('numbers-fields').hidden = words;
    $('words-fields').hidden = !words;
    updateHints();
  }
  function onGridChange() {
    const size = parseInt($('f-grid').value, 10);
    const free = $('f-free');
    if (size % 2 === 0) { free.checked = false; free.disabled = true; }
    else if (free.disabled) { free.disabled = false; free.checked = true; }
    updateHints();
  }

  async function onCreate(e) {
    e.preventDefault();
    const title = $('f-title').value.trim();
    if (!title) { showMsg(t('titleRequired'), 'error'); $('f-title').focus(); return; }
    updateHints();
    if (S.blocking) { showMsg($('form-hints').textContent, 'error'); return; }
    const f = readForm();
    const body = {
      title, subtitle: $('f-subtitle').value.trim(), mode: f.mode,
      gridSize: f.size, freeCenter: f.free, cardCount: f.count
    };
    if (f.mode === 'numbers') body.rangeMax = f.range; else body.items = f.parsed.items;
    const btn = $('create-btn');
    btn.disabled = true;
    showMsg(t('creating'), 'info');
    try {
      const d = await api('POST', '/games', { body });
      lsSet('bingo:host:' + d.id, d.hostToken);
      lsSet('bingo:lastHost', d.id);
      showMsg('', 'info');
      enterHost(d.game, d.cards, d.hostToken);
    } catch (err) {
      showMsg(err.message, 'error');
    } finally {
      btn.disabled = false;
    }
  }

  // ---------- host: game ----------
  function cardElement(card) {
    const g = S.game;
    const art = mk('article', 'bingo-card');
    art.appendChild(mk('h3', 'bc-title', g.title));
    if (g.subtitle) art.appendChild(mk('p', 'bc-sub', g.subtitle));
    art.appendChild(mk('p', 'bc-num', t('cardOf', { n: card.cardNumber, m: g.cardCount })));
    const grid = mk('div', 'grid' + (g.mode === 'words' ? ' words' : ''));
    grid.style.setProperty('--n', String(g.gridSize));
    for (const v of card.cells) {
      const isFree = v === null;
      const c = mk('div', 'cell' + (isFree ? ' free' : '') + (!isFree && Array.from(v).length > 14 ? ' long' : ''), isFree ? t('free') : v);
      grid.appendChild(c);
    }
    art.appendChild(grid);
    if (g.freeCenter) art.appendChild(mk('p', 'bc-free', t('freeLabel')));
    return art;
  }
  function renderHostCards() {
    const list = $('cards-list');
    list.replaceChildren();
    for (const c of S.cards) list.appendChild(cardElement(c));
  }
  function renderResume() {
    $('resume-text').textContent = t('resumeText', { id: S.resumeId });
  }

  function enterHost(game, cards, token) {
    stopSpeech();
    S.lastSpoken = null;
    S.game = game; S.cards = cards; S.token = token;
    S.calls = []; S.total = 0; S.remaining = 0;
    $('join-section').hidden = true;
    $('resume-section').hidden = true;
    $('create-section').hidden = true;
    $('game-section').hidden = false;
    $('g-title').textContent = game.title;
    $('g-subtitle').textContent = game.subtitle;
    $('g-code').textContent = game.id;
    const link = location.origin + '/play/' + game.id;
    const a = $('g-link');
    a.textContent = link;
    a.href = link;
    $('g-token').textContent = token;
    renderHostCards();
    renderCalls();
    refreshState();
    connect(game.id);
    $('g-title').scrollIntoView();
  }

  async function resumeGame() {
    const id = S.resumeId;
    const token = lsGet('bingo:host:' + id);
    try {
      const game = await api('GET', '/games/' + id);
      const list = await Promise.all(Array.from({ length: game.cardCount }, (_, i) => api('GET', `/games/${id}/cards/${i + 1}`)));
      enterHost(game, list, token);
    } catch (e) {
      if (e.status === 404) {
        lsDel('bingo:host:' + id);
        lsDel('bingo:lastHost');
        $('resume-section').hidden = true;
      }
      showMsg(e.message, 'error');
    }
  }

  async function callNext() {
    if (S.busy || !S.game || S.view !== 'host') return;
    S.busy = true;
    try {
      const d = await api('POST', `/games/${S.game.id}/call`, { token: S.token });
      if (applyCall(d)) announceCall(d);
    } catch (e) {
      showMsg(e.status === 409 ? t('allCalled') : e.message, e.status === 409 ? 'info' : 'error');
    } finally {
      S.busy = false;
    }
  }
  async function resetCalls() {
    if (!window.confirm(t('confirmReset'))) return;
    try {
      await api('POST', `/games/${S.game.id}/reset`, { token: S.token });
      onRoundReset();
      S.calls = [];
      S.remaining = S.total;
      renderCalls();
      showMsg(t('resetDone'), 'ok');
    } catch (e) { showMsg(e.message, 'error'); }
  }
  async function deleteGame() {
    if (!window.confirm(t('confirmDelete'))) return;
    try {
      await api('DELETE', `/games/${S.game.id}`, { token: S.token });
      lsDel('bingo:host:' + S.game.id);
      lsDel('bingo:lastHost');
      closeStream();
      stopSpeech();
      location.assign('/');
    } catch (e) { showMsg(e.message, 'error'); }
  }
  function downloadKey() {
    const g = S.game;
    const lines = [g.title];
    if (g.subtitle) lines.push(g.subtitle);
    lines.push(`${t('answerKey')} - ${t('code')}: ${g.id}`, '');
    for (const c of S.cards) {
      lines.push(t('cardOf', { n: c.cardNumber, m: g.cardCount }));
      for (let r = 0; r < g.gridSize; r++) {
        const row = c.cells.slice(r * g.gridSize, (r + 1) * g.gridSize).map((v) => (v === null ? t('free') : v));
        lines.push(row.join(' | '));
      }
      lines.push('');
    }
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bingo-${g.id}-answer-key.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showMsg(t('copied'), 'ok');
    } catch (_) {
      showMsg(t('copyFail'), 'error');
    }
  }

  function startHost() {
    S.view = 'host';
    $('view-host').hidden = false;
    const last = lsGet('bingo:lastHost');
    if (last && GAME_ID_RE.test(last) && lsGet('bingo:host:' + last)) {
      S.resumeId = last;
      $('resume-section').hidden = false;
      renderResume();
    }
    $('create-form').addEventListener('submit', onCreate);
    document.querySelectorAll('input[name="mode"]').forEach((r) => r.addEventListener('change', onModeChange));
    $('f-grid').addEventListener('change', onGridChange);
    ['f-range', 'f-items', 'f-count', 'f-free'].forEach((id) => $(id).addEventListener('input', updateHints));
    $('resume-btn').addEventListener('click', resumeGame);
    $('btn-call').addEventListener('click', callNext);
    $('btn-reset').addEventListener('click', resetCalls);
    $('btn-delete').addEventListener('click', deleteGame);
    $('btn-print').addEventListener('click', () => window.print());
    $('btn-download').addEventListener('click', downloadKey);
    $('copy-link').addEventListener('click', () => copyText($('g-link').textContent));
    $('copy-token').addEventListener('click', () => copyText($('g-token').textContent));
    initVoice();
    window.addEventListener('pagehide', stopSpeech);
    onGridChange();
    onModeChange();
  }

  // ---------- player ----------
  const marksKey = (n) => `bingo:marks:${S.game.id}:${n}`;
  function loadMarks(n) {
    try {
      const arr = JSON.parse(lsGet(marksKey(n)) || '[]');
      return new Set(Array.isArray(arr) ? arr.filter((i) => Number.isInteger(i)) : []);
    } catch (_) { return new Set(); }
  }
  function saveMarks() { lsSet(marksKey(S.card.cardNumber), JSON.stringify([...S.marks])); }

  function renderPlayerHead() {
    $('p-title').textContent = S.game.title;
    $('p-subtitle').textContent = S.game.subtitle;
    $('card-number').max = String(S.game.cardCount);
    $('p-hint').textContent = t('cardHint', { max: S.game.cardCount });
  }
  function renderPlayerCard() {
    const g = S.game, c = S.card;
    const wrap = $('p-card');
    wrap.replaceChildren();
    wrap.appendChild(mk('p', 'bc-num', t('cardOf', { n: c.cardNumber, m: g.cardCount })));
    const grid = mk('div', 'grid' + (g.mode === 'words' ? ' words' : ''));
    grid.style.setProperty('--n', String(g.gridSize));
    S.cellEls = c.cells.map((v, i) => {
      let el;
      if (v === null) {
        el = mk('div', 'cell free marked', t('free'));
      } else {
        el = mk('button', 'cell' + (Array.from(v).length > 14 ? ' long' : ''), v);
        el.type = 'button';
        el.addEventListener('click', () => toggleMark(i));
      }
      grid.appendChild(el);
      return el;
    });
    wrap.appendChild(grid);
    paintCells();
  }
  function calledSet() { return new Set(S.calls.map((c) => c.value)); }
  function paintCells() {
    if (!S.card) return;
    const called = calledSet();
    S.card.cells.forEach((v, i) => {
      if (v === null) return;
      const el = S.cellEls[i];
      const marked = S.marks.has(i);
      const isCalled = called.has(v);
      el.classList.toggle('marked', marked);
      el.classList.toggle('called', isCalled && !marked);
      el.classList.toggle('uncalled', marked && !isCalled);
      el.setAttribute('aria-pressed', marked ? 'true' : 'false');
    });
  }
  function evaluate() {
    const banner = $('banner');
    if (!S.card) { banner.textContent = ''; return; }
    const called = calledSet();
    const eff = new Set([...S.marks].filter((i) => called.has(S.card.cells[i])));
    const wins = checkWins(S.game.gridSize, S.card.cells, eff);
    const key = wins.join(',');
    if (key === S.lastWinKey) return;
    S.lastWinKey = key;
    banner.textContent = wins.length
      ? `${t('bingo')} ${t('bingoWith', { p: wins.map(patName).join(', ') })}`
      : '';
  }
  function toggleMark(i) {
    if (S.marks.has(i)) S.marks.delete(i); else S.marks.add(i);
    saveMarks();
    paintCells();
    evaluate();
  }
  async function showCard(n) {
    const max = S.game.cardCount;
    if (!Number.isInteger(n) || n < 1 || n > max) { showMsg(t('invalidCard', { max }), 'error'); return; }
    try {
      S.card = await api('GET', `/games/${S.game.id}/cards/${n}`);
      S.marks = loadMarks(n);
      S.lastWinKey = '';
      lsSet(`bingo:card:${S.game.id}`, String(n));
      $('card-number').value = String(n);
      renderPlayerCard();
      evaluate();
      showMsg('', 'info');
    } catch (e) { showMsg(e.message, 'error'); }
  }
  async function startPlayer(rawId) {
    S.view = 'player';
    $('view-player').hidden = false;
    $('card-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (S.game) showCard(parseInt($('card-number').value, 10));
    });
    if (!GAME_ID_RE.test(rawId)) { showMsg(t('gameNotFound'), 'error'); $('card-form').hidden = true; return; }
    try {
      S.game = await api('GET', '/games/' + rawId.toUpperCase());
    } catch (e) {
      showMsg(e.status === 404 ? t('gameNotFound') : e.message, 'error');
      $('card-form').hidden = true;
      return;
    }
    renderPlayerHead();
    const saved = parseInt(lsGet(`bingo:card:${S.game.id}`) || '', 10);
    await refreshState();
    if (Number.isInteger(saved)) await showCard(saved);
    connect(S.game.id);
  }

  // ---------- common wiring ----------
  function rerender() {
    if (S.view === 'host') {
      updateHints();
      if (S.resumeId) renderResume();
      if (S.game) renderHostCards();
    } else if (S.game) {
      renderPlayerHead();
      if (S.card) { renderPlayerCard(); S.lastWinKey = ''; evaluate(); }
    }
    renderCalls();
    if (S.liveOn !== undefined) setLive(S.liveOn);
  }

  function init() {
    const stored = lsGet('bingo:lang');
    S.lang = stored === 'am' || stored === 'en' ? stored : (navigator.language || '').toLowerCase().startsWith('am') ? 'am' : 'en';
    applyStatic();
    $('lang-toggle').addEventListener('click', () => setLang(S.lang === 'en' ? 'am' : 'en'));

    $('join-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const code = $('join-code').value.trim();
      if (!GAME_ID_RE.test(code)) { showMsg(t('invalidCode'), 'error'); return; }
      location.assign('/play/' + code.toUpperCase());
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== ' ' && e.code !== 'Space') return;
      if (S.view !== 'host' || !S.game || e.repeat) return;
      const tag = (e.target && e.target.tagName) || '';
      if (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(tag)) return;
      e.preventDefault();
      callNext();
    });

    const m = location.pathname.match(/^\/play\/([^/]+)\/?$/);
    if (m) startPlayer(decodeURIComponent(m[1])); else startHost();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

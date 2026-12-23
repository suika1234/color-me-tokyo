'use strict';

// ---------- Word data ----------
// To add a deck, add an object here. Every word needs ja (the kanji), ro (rōmaji reading) and en (its meaning).
// The picture card shows the emoji, or a color circle (color), or a numeral with dots (n).
// Decks follow the 14 lessons of "Japanese N5 Kanji Step by Step, Volume 1" — each deck is one lesson's kanji.
const DECKS = [
  {
    id: 'lesson1', title: 'One, two, three: people and Japan', icon: '🇯🇵',
    words: [
      { ja: '一', ro: 'ichi', en: 'one', n: 1 },
      { ja: '二', ro: 'ni', en: 'two', n: 2 },
      { ja: '三', ro: 'san', en: 'three', n: 3 },
      { ja: '人', ro: 'hito', en: 'person', emoji: '🧑' },
      { ja: '日', ro: 'hi', en: 'day, sun', emoji: '☀️' },
      { ja: '本', ro: 'hon', en: 'book, origin', emoji: '📖' },
    ],
  },
  {
    id: 'lesson2', title: 'Four to nine: counting people and things', icon: '🔢',
    words: [
      { ja: '四', ro: 'yon', en: 'four', n: 4 },
      { ja: '五', ro: 'go', en: 'five', n: 5 },
      { ja: '六', ro: 'roku', en: 'six', n: 6 },
      { ja: '七', ro: 'nana', en: 'seven', n: 7 },
      { ja: '八', ro: 'hachi', en: 'eight', n: 8 },
      { ja: '九', ro: 'kyū', en: 'nine', n: 9 },
    ],
  },
  {
    id: 'lesson3', title: 'Ten, months, yen and years', icon: '💴',
    words: [
      { ja: '十', ro: 'jū', en: 'ten', n: 10 },
      { ja: '月', ro: 'tsuki', en: 'moon, month', emoji: '🌙' },
      { ja: '円', ro: 'en', en: 'yen', emoji: '🪙' },
      { ja: '年', ro: 'toshi', en: 'year', emoji: '📅' },
      { ja: '百', ro: 'hyaku', en: 'hundred', emoji: '💯' },
      { ja: '千', ro: 'sen', en: 'thousand', emoji: '💴' },
    ],
  },
  {
    id: 'lesson4', title: 'Mountains, rivers and teachers', icon: '⛰️',
    words: [
      { ja: '山', ro: 'yama', en: 'mountain', emoji: '⛰️' },
      { ja: '川', ro: 'kawa', en: 'river', emoji: '🌊' },
      { ja: '分', ro: 'fun', en: 'minute', emoji: '⏱️' },
      { ja: '先', ro: 'saki', en: 'ahead, previous', emoji: '⏮️' },
      { ja: '生', ro: 'sei', en: 'life, birth', emoji: '👶' },
    ],
  },
  {
    id: 'lesson5', title: 'The days of the week', icon: '📅',
    words: [
      { ja: '大', ro: 'ō', en: 'big', emoji: '🐘' },
      { ja: '火', ro: 'hi', en: 'fire', emoji: '🔥' },
      { ja: '水', ro: 'mizu', en: 'water', emoji: '💧' },
      { ja: '木', ro: 'ki', en: 'tree', emoji: '🌳' },
      { ja: '金', ro: 'kin', en: 'gold, money', emoji: '💰' },
      { ja: '土', ro: 'tsuchi', en: 'earth, soil', emoji: '🌍' },
    ],
  },
  {
    id: 'lesson6', title: 'Up and down, in and out', icon: '🚪',
    words: [
      { ja: '入', ro: 'hai', en: 'enter', emoji: '🚪' },
      { ja: '上', ro: 'ue', en: 'up', emoji: '⬆️' },
      { ja: '下', ro: 'shita', en: 'down', emoji: '⬇️' },
      { ja: '出', ro: 'de', en: 'exit, go out', emoji: '🏃' },
      { ja: '気', ro: 'ki', en: 'spirit, air', emoji: '💨' },
      { ja: '何', ro: 'nani', en: 'what', emoji: '❓' },
    ],
  },
  {
    id: 'lesson7', title: 'Going, coming and seeing', icon: '🚶',
    words: [
      { ja: '今', ro: 'ima', en: 'now', emoji: '⏰' },
      { ja: '行', ro: 'iku', en: 'go', emoji: '🚶' },
      { ja: '見', ro: 'miru', en: 'see', emoji: '👀' },
      { ja: '来', ro: 'kuru', en: 'come', emoji: '🙋' },
      { ja: '後', ro: 'ato', en: 'after, behind', emoji: '👉' },
      { ja: '前', ro: 'mae', en: 'before, front', emoji: '👈' },
    ],
  },
  {
    id: 'lesson8', title: 'Countries and clock time', icon: '🌏',
    words: [
      { ja: '小', ro: 'chii', en: 'small', emoji: '🐭' },
      { ja: '中', ro: 'naka', en: 'middle, inside', emoji: '🎯' },
      { ja: '外', ro: 'soto', en: 'outside', emoji: '🏞️' },
      { ja: '半', ro: 'han', en: 'half', emoji: '🌗' },
      { ja: '国', ro: 'kuni', en: 'country', emoji: '🌏' },
      { ja: '時', ro: 'toki', en: 'time', emoji: '🕐' },
    ],
  },
  {
    id: 'lesson9', title: 'People, names and school', icon: '🏫',
    words: [
      { ja: '子', ro: 'ko', en: 'child', emoji: '🧒' },
      { ja: '女', ro: 'onna', en: 'woman', emoji: '👩' },
      { ja: '名', ro: 'na', en: 'name', emoji: '📛' },
      { ja: '耳', ro: 'mimi', en: 'ear', emoji: '👂' },
      { ja: '学', ro: 'gaku', en: 'study, learn', emoji: '📚' },
      { ja: '高', ro: 'taka', en: 'tall, high', emoji: '🦒' },
    ],
  },
  {
    id: 'lesson10', title: 'Eat, write, speak and listen', icon: '💬',
    words: [
      { ja: '休', ro: 'yasu', en: 'rest', emoji: '😴' },
      { ja: '食', ro: 'shoku', en: 'eat, food', emoji: '🍚' },
      { ja: '書', ro: 'kaku', en: 'write', emoji: '✏️' },
      { ja: '話', ro: 'hanasu', en: 'speak, talk', emoji: '💬' },
      { ja: '語', ro: 'go', en: 'language', emoji: '🗣️' },
      { ja: '聞', ro: 'kiku', en: 'listen, hear', emoji: '🎧' },
    ],
  },
  {
    id: 'lesson11', title: 'Morning, afternoon, every day', icon: '🕛',
    words: [
      { ja: '万', ro: 'man', en: 'ten thousand', emoji: '🏦' },
      { ja: '午', ro: 'go', en: 'noon', emoji: '🕛' },
      { ja: '每', ro: 'mai', en: 'every', emoji: '🔁' },
      { ja: '男', ro: 'otoko', en: 'man', emoji: '👨' },
      { ja: '長', ro: 'naga', en: 'long, chief', emoji: '📏' },
    ],
  },
  {
    id: 'lesson12', title: 'Weather, left and right', icon: '🌧️',
    words: [
      { ja: '天', ro: 'ten', en: 'heaven, sky', emoji: '☁️' },
      { ja: '右', ro: 'migi', en: 'right', emoji: '👉' },
      { ja: '左', ro: 'hidari', en: 'left', emoji: '👈' },
      { ja: '雨', ro: 'ame', en: 'rain', emoji: '🌧️' },
      { ja: '間', ro: 'aida', en: 'between, interval', emoji: '↔️' },
    ],
  },
  {
    id: 'lesson13', title: 'Family and the four directions', icon: '🧭',
    words: [
      { ja: '父', ro: 'chichi', en: 'father', emoji: '👨' },
      { ja: '北', ro: 'kita', en: 'north', emoji: '⬆️' },
      { ja: '母', ro: 'haha', en: 'mother', emoji: '👩' },
      { ja: '西', ro: 'nishi', en: 'west', emoji: '⬅️' },
      { ja: '東', ro: 'higashi', en: 'east', emoji: '➡️' },
      { ja: '南', ro: 'minami', en: 'south', emoji: '⬇️' },
    ],
  },
  {
    id: 'lesson14', title: 'Friends, school and trains', icon: '🚃',
    words: [
      { ja: '友', ro: 'tomo', en: 'friend', emoji: '🧑‍🤝‍🧑' },
      { ja: '白', ro: 'shiro', en: 'white', emoji: '⚪' },
      { ja: '車', ro: 'kuruma', en: 'car', emoji: '🚗' },
      { ja: '校', ro: 'kō', en: 'school', emoji: '🏫' },
      { ja: '電', ro: 'den', en: 'electricity', emoji: '⚡' },
      { ja: '読', ro: 'yo', en: 'read', emoji: '👓' },
    ],
  },
];

const FLIP_BACK_MS = 1000;
// Stars by moves, as a multiple of the number of pairs (a perfect game is 1×).
const THREE_STARS_MAX = 2.25;
const TWO_STARS_MAX = 3.5;
const OUTLINED_COLORS = ['white', 'black', 'silver'];
// Lesson decks are small (5-6 kanji), so unlike the other memory games there's just one board size.
const SIZES = {
  normal: { label: 'Play', cols: 4 },
};
const size = 'normal';
const STORAGE_PREFIX = 'blb-kanji-memory:';
// Demo mode (?demo=1, see demo.js) is for recording videos: it never shows or saves best scores.
const DEMO = new URLSearchParams(location.search).get('demo') === '1';

// ---------- Storage (optional: the game works without it) ----------
function readStore(key) {
  try { return localStorage.getItem(STORAGE_PREFIX + key); } catch (e) { return null; }
}
function writeStore(key, value) {
  try { localStorage.setItem(STORAGE_PREFIX + key, String(value)); } catch (e) { /* storage blocked */ }
}
function bestKey(d) {
  return 'best:' + d.id;
}
function readBest(d) {
  const best = parseInt(readStore(bestKey(d)), 10);
  return Number.isFinite(best) ? best : null;
}
function pairsFor(d) {
  return d.words.length;
}

// ---------- Speech ----------
const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
let japaneseVoice = null;
let soundOn = readStore('sound') !== 'off';

// Apple lists robotic "Eloquence" voices (Eddy, Flo, Grandma…) first, so prefer the standard ones.
const STANDARD_VOICES = /^(Kyoko|Otoya|O-Ren|Google 日本語)/i;

function pickVoice() {
  const japanese = window.speechSynthesis.getVoices().filter(v => /^ja/i.test(v.lang));
  japaneseVoice = japanese.find(v => STANDARD_VOICES.test(v.name)) || japanese[0] || null;
}
if (canSpeak) {
  pickVoice();
  window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
}

function say(text) {
  if (!canSpeak || !soundOn || !japaneseVoice) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = japaneseVoice;
    utterance.lang = japaneseVoice.lang;
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  } catch (e) { /* no audio, carry on */ }
}

// ---------- Page elements ----------
const $ = id => document.getElementById(id);
const screens = { picker: $('picker'), game: $('game'), win: $('win') };
const board = $('board');
const movesEl = $('moves');
const noteEl = $('match-note');
const statusEl = $('sr-status');
const soundBtn = $('sound-btn');

// ---------- Game state ----------
let deck = null;
let cards = [];
let open = [];
let moves = 0;
let pairsFound = 0;
let pairsInPlay = 0;
let streak = 0;
let locked = false;

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function showScreen(name) {
  for (const [key, section] of Object.entries(screens)) section.hidden = key !== name;
  document.body.dataset.screen = name;
}

// ---------- Deck picker ----------
function renderPicker() {
  const grid = $('deck-grid');
  grid.replaceChildren(...DECKS.map(d => {
    const btn = el('button', 'deck-btn');
    btn.type = 'button';
    const best = readBest(d);
    btn.append(
      el('span', 'deck-icon', d.icon),
      el('span', 'deck-title', d.title),
      el('span', 'deck-meta', pairsFor(d) + ' pairs'),
      ...(DEMO ? [] : [el('span', 'deck-meta', best === null ? 'Not played yet' : 'Best: ' + best + ' moves')]),
    );
    btn.querySelector('.deck-icon').setAttribute('aria-hidden', 'true');
    btn.addEventListener('click', () => startGame(d));
    return btn;
  }));
}

function openPicker() {
  renderPicker();
  showScreen('picker');
  window.scrollTo(0, 0);
  $('deck-grid').firstElementChild.focus({ preventScroll: true });
}

// ---------- Cards ----------
function pictureLabel(word) {
  if (word.color) return 'Color: ' + word.en;
  if (word.n) return 'Number ' + word.n;
  return 'Picture: ' + word.en;
}

function updateLabel(card) {
  const face = card.kind === 'word' ? `Kanji: ${card.word.ja} (${card.word.ro})` : pictureLabel(card.word);
  card.el.setAttribute('aria-label', card.up
    ? `${card.name}, ${face}${card.matched ? ', matched' : ''}`
    : `${card.name}, face down`);
}

function buildFront(card) {
  const front = el('span', 'card-face card-front');
  const { word } = card;
  if (card.kind === 'word') {
    front.classList.add('is-word');
    const text = el('span', 'card-word', word.ja);
    text.lang = 'ja';
    text.append(el('span', 'card-romaji', word.ro));
    // Kanji strings are short, so this mostly just hits the upper cap — kept for parity with the other games.
    const fit = Math.min(5.5, 16 / word.ja.length, 52 / word.ro.length);
    text.style.setProperty('--word-size', (fit * 4 / SIZES[size].cols).toFixed(2) + 'cqw');
    front.append(text);
  } else if (word.color) {
    const swatch = el('span', 'swatch');
    swatch.style.setProperty('--swatch', word.color);
    if (OUTLINED_COLORS.includes(word.en)) swatch.classList.add('swatch-outlined');
    front.append(swatch);
  } else if (word.n) {
    const dots = el('span', 'dots');
    for (let i = 0; i < word.n; i++) dots.append(el('span', 'dot'));
    if (word.n > 8) dots.classList.add('dots-wide'); // two rows of five
    front.append(el('span', 'numeral', String(word.n)), dots);
  } else {
    front.append(el('span', 'card-emoji', word.emoji));
  }
  return front;
}

function buildCard(card, index, total) {
  const btn = el('button', 'card');
  btn.type = 'button';
  const inner = el('span', 'card-inner');
  const back = el('span', 'card-face card-back');
  back.append(el('span', 'lemon', '🍋'));
  inner.append(back, buildFront(card));
  inner.setAttribute('aria-hidden', 'true');
  btn.append(inner);
  btn.addEventListener('click', () => flip(card));
  card.el = btn;
  card.name = `Card ${index + 1} of ${total}`;
  updateLabel(card);
  return btn;
}

// ---------- Playing ----------
function startGame(chosen) {
  deck = chosen;
  moves = 0;
  pairsFound = 0;
  streak = 0;
  open = [];
  locked = false;
  movesEl.textContent = '0';
  pairsInPlay = pairsFor(deck);
  $('game-title').textContent = deck.title;
  noteEl.textContent = 'Tap two cards to match a picture with its kanji.';
  cards = shuffle(deck.words.slice(0, pairsInPlay).flatMap((word, pair) => [
    { pair, kind: 'picture', word, up: false, matched: false },
    { pair, kind: 'word', word, up: false, matched: false },
  ]));
  const tiles = cards.map((card, i) => buildCard(card, i, cards.length));
  board.style.setProperty('--cols', SIZES[size].cols);
  board.replaceChildren(...tiles);
  showScreen('game');
  sizeBoard(true);
  board.firstElementChild.focus({ preventScroll: true });
}

function flip(card) {
  if (locked || card.up) return;
  card.up = true;
  card.el.classList.add('is-flipped');
  updateLabel(card);
  if (card.kind === 'word') say(card.word.ja);

  open.push(card);
  if (open.length < 2) return;

  moves++;
  movesEl.textContent = String(moves);
  const [a, b] = open;
  open = [];

  if (a.pair === b.pair) {
    for (const c of [a, b]) {
      c.matched = true;
      c.el.classList.add('is-matched');
      c.el.setAttribute('aria-disabled', 'true');
      updateLabel(c);
    }
    if (card.kind === 'picture') say(card.word.ja);
    showNote(card.word);
    streak++;
    Effects.match([a.el, b.el], streak, soundOn);
    pairsFound++;
    if (pairsFound === pairsInPlay) {
      locked = true;
      setTimeout(finish, 1100);
    }
  } else {
    locked = true;
    streak = 0;
    statusEl.textContent = 'Not a match. Try again.';
    for (const c of [a, b]) c.el.classList.add('is-miss');
    setTimeout(() => {
      for (const c of [a, b]) {
        c.up = false;
        c.el.classList.remove('is-flipped', 'is-miss');
        updateLabel(c);
      }
      locked = false;
    }, FLIP_BACK_MS);
  }
}

function showNote(word) {
  const ja = el('strong', '', word.ja);
  ja.lang = 'ja';
  noteEl.replaceChildren(ja, ` (${word.ro}) = ${word.en}`);
  if (word.card) noteEl.append(' · ', el('span', 'card-number', `Card #${word.card} in Volume 1`));
}

function finish() {
  const pairs = pairsInPlay;
  const stars = moves <= pairs * THREE_STARS_MAX ? 3 : moves <= pairs * TWO_STARS_MAX ? 2 : 1;
  const best = readBest(deck);
  const isBest = best === null || moves < best;
  if (isBest && !DEMO) writeStore(bestKey(deck), moves);

  $('win-summary').textContent = `You matched all ${pairs} pairs in ${deck.title} in ${moves} moves.`;
  const starsEl = $('win-stars');
  starsEl.replaceChildren(...[1, 2, 3].map(n => el('span', n <= stars ? '' : 'star-off', '★')));
  starsEl.setAttribute('aria-label', `${stars} out of 3 stars`);
  starsEl.setAttribute('role', 'img');
  $('win-best').textContent = DEMO ? '' : isBest ? 'New best score!' : `Your best: ${best} moves`;

  showScreen('win');
  Effects.win(soundOn);
  $('win').scrollIntoView({ block: 'start' });
  $('win-title').focus({ preventScroll: true });
}

// ---------- Fit the board on one screen ----------
// Card width w, gap g: board height = rows*w + (rows-1)*g, board width = cols*w + (cols-1)*g.
// Keep the header in view if the board can still be a good size; otherwise scroll it away.
// The choice is made once per game so phone toolbars showing/hiding don't make the board jump.
let keepHeader = true;

function sizeBoard(newGame) {
  if (screens.game.hidden) return;
  board.style.width = '';
  const cols = SIZES[size].cols;
  const rows = Math.ceil(board.children.length / cols);
  const gap = parseFloat(getComputedStyle(board).columnGap) || 0;
  const fullWidth = Math.min(board.parentElement.clientWidth, 640);
  const below = noteEl.offsetHeight + 12 + 16;
  const widthFor = height => {
    const cardSize = (height - below - (rows - 1) * gap) / rows;
    return Math.max(200, Math.min(fullWidth, Math.floor(cols * cardSize + (cols - 1) * gap)));
  };

  const boardTop = board.getBoundingClientRect().top + window.scrollY;
  const barTop = screens.game.getBoundingClientRect().top + window.scrollY - 8;
  const withHeader = widthFor(window.innerHeight - boardTop);
  if (newGame) keepHeader = withHeader >= Math.min(fullWidth * 0.9, 420);

  board.style.width = (keepHeader ? withHeader : widthFor(window.innerHeight - (boardTop - barTop))) + 'px';
  if (newGame) window.scrollTo(0, keepHeader ? 0 : barTop);
}

// ---------- Controls ----------
function updateSoundButton() {
  soundBtn.setAttribute('aria-pressed', String(soundOn));
  soundBtn.textContent = soundOn ? '🔊 Sound on' : '🔇 Sound off';
}

if (canSpeak) {
  updateSoundButton();
  soundBtn.addEventListener('click', () => {
    soundOn = !soundOn;
    writeStore('sound', soundOn ? 'on' : 'off');
    if (!soundOn) window.speechSynthesis.cancel();
    updateSoundButton();
  });
} else {
  soundBtn.hidden = true;
}

$('decks-btn').addEventListener('click', openPicker);
$('another-btn').addEventListener('click', openPicker);
$('again-btn').addEventListener('click', () => startGame(deck));
window.addEventListener('resize', () => sizeBoard(false));

renderPicker();

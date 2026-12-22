'use strict';
/* Wok & Flame — Cooking Simulator. Original game; hands-on spoon + drag ingredients. */

const INGREDIENTS = [
  { id:'oil',     label:'Oil',            emoji:'🫒', color:'#f6c453' },
  { id:'onion',   label:'Onion & Garlic', emoji:'🧅', color:'#e8b4d8' },
  { id:'egg',     label:'Egg',            emoji:'🍳', color:'#ffd23f' },
  { id:'paneer',  label:'Paneer',         emoji:'🧈', color:'#fff3d6' },
  { id:'tofu',    label:'Tofu / Soya',    emoji:'🍮', color:'#f2e3c6' },
  { id:'noodles', label:'Noodles',        emoji:'🍜', color:'#f0b35e' },
  { id:'maggi',   label:'Maggi',          emoji:'🍝', color:'#e89b3c' },
  { id:'rice',    label:'Rice',           emoji:'🍚', color:'#ffffff' },
  { id:'veggies', label:'Veggies',        emoji:'🥕', color:'#ff8a3c' },
  { id:'greens',  label:'Greens',         emoji:'🥬', color:'#5fbf5a' },
  { id:'sprouts', label:'Sprouts',        emoji:'🌱', color:'#b7e39a' },
  { id:'sauce',   label:'Sauce',          emoji:'🥣', color:'#a63d1e' },
  { id:'chilli',  label:'Chilli',         emoji:'🌶️', color:'#e63b2e' },
  { id:'cheese',  label:'Cheese',         emoji:'🧀', color:'#ffcf3f' },
  { id:'corn',    label:'Corn',           emoji:'🌽', color:'#ffd23f' },
  { id:'potato',  label:'Potato',         emoji:'🥔', color:'#d9a05b' },
  { id:'momo',    label:'Momos',          emoji:'🥟', color:'#f7e3bd' },
];
const ING = Object.fromEntries(INGREDIENTS.map(i => [i.id, i]));

/* 25 dishes — first 12 unlocked, rest unlock as you serve. */
const DISHES = [
  { name:'Maggi Goreng',        cat:'Maggi',        emoji:'🍝', diff:2, price:120, ing:['oil','onion','egg','tofu','maggi','greens','sprouts','sauce'] },
  { name:'Masala Maggi',        cat:'Maggi',        emoji:'🍜', diff:1, price:80,  ing:['oil','onion','maggi','veggies','chilli','sauce'] },
  { name:'Hakka Noodles',       cat:'Noodles',      emoji:'🍜', diff:1, price:140, ing:['oil','onion','noodles','veggies','sprouts','sauce'] },
  { name:'Egg Fried Rice',      cat:'Fried Rice',   emoji:'🍚', diff:1, price:130, ing:['oil','onion','egg','rice','veggies','sauce'] },
  { name:'Veg Manchurian',      cat:'Indo-Chinese', emoji:'🧆', diff:2, price:150, ing:['oil','onion','veggies','corn','chilli','sauce'] },
  { name:'Paneer Chilli',       cat:'Indo-Chinese', emoji:'🌶️', diff:2, price:210, ing:['oil','onion','paneer','veggies','chilli','sauce'] },
  { name:'Cheese Maggi',        cat:'Maggi',        emoji:'🧀', diff:1, price:110, ing:['oil','onion','maggi','cheese','chilli'] },
  { name:'Chowmein',            cat:'Noodles',      emoji:'🥡', diff:1, price:120, ing:['oil','onion','noodles','egg','veggies','sauce'] },
  { name:'Crispy Corn',         cat:'Starters',     emoji:'🌽', diff:1, price:140, ing:['oil','onion','corn','chilli','sauce'] },
  { name:'Honey Chilli Potato', cat:'Starters',     emoji:'🍟', diff:2, price:150, ing:['oil','onion','potato','chilli','sauce'] },
  { name:'Veg Fried Rice',      cat:'Fried Rice',   emoji:'🍚', diff:1, price:120, ing:['oil','onion','rice','veggies','sprouts','sauce'] },
  { name:'Spring Rolls',        cat:'Starters',     emoji:'🌯', diff:2, price:130, ing:['oil','onion','veggies','noodles','sauce'] },
  { name:'Schezwan Noodles',    cat:'Noodles',      emoji:'🔥', diff:2, price:160, ing:['oil','onion','noodles','veggies','chilli','sauce'] },
  { name:'Singapore Noodles',   cat:'Noodles',      emoji:'🍜', diff:3, price:180, ing:['oil','onion','noodles','egg','veggies','sprouts','chilli','sauce'] },
  { name:'Schezwan Fried Rice', cat:'Fried Rice',   emoji:'🔥', diff:2, price:160, ing:['oil','onion','rice','veggies','chilli','sauce'] },
  { name:'Burnt Garlic Rice',   cat:'Fried Rice',   emoji:'🧄', diff:2, price:150, ing:['oil','onion','rice','greens','veggies','sauce'] },
  { name:'Gobi Manchurian',     cat:'Indo-Chinese', emoji:'🥦', diff:2, price:140, ing:['oil','onion','veggies','greens','chilli','sauce'] },
  { name:'Soya Chilli',         cat:'Indo-Chinese', emoji:'🍢', diff:2, price:160, ing:['oil','onion','tofu','veggies','chilli','sauce'] },
  { name:'Butter Garlic Noodles',cat:'Noodles',     emoji:'🧈', diff:2, price:170, ing:['oil','onion','noodles','cheese','greens'] },
  { name:'Pad Thai',            cat:'Noodles',      emoji:'🍤', diff:3, price:220, ing:['oil','onion','noodles','egg','sprouts','veggies','chilli','sauce'] },
  { name:'Ramen Bowl',          cat:'Noodles',      emoji:'🍥', diff:3, price:230, ing:['oil','onion','noodles','egg','greens','corn','sauce'] },
  { name:'Steamed Momos',       cat:'Starters',     emoji:'🥟', diff:1, price:110, ing:['momo','greens','chilli','sauce'] },
  { name:'Fried Momos',         cat:'Starters',     emoji:'🥟', diff:2, price:130, ing:['oil','onion','momo','chilli','sauce'] },
  { name:'Peri Peri Fries',     cat:'Starters',     emoji:'🍟', diff:1, price:120, ing:['oil','potato','chilli','cheese'] },
  { name:'Triple Schezwan Rice',cat:'Fried Rice',   emoji:'👑', diff:3, price:250, ing:['oil','onion','rice','noodles','egg','veggies','chilli','sauce'] },
];
const CUSTOMERS = [
  { name:"Auntie", emoji:'👩' }, { name:'Uncle', emoji:'👨' }, { name:'College Gang', emoji:'🎒' },
  { name:'Foodie Didi', emoji:'💁‍♀️' }, { name:'Auto Bhaiya', emoji:'🛺' }, { name:'Gym Bro', emoji:'💪' },
  { name:'Nani', emoji:'👵' }, { name:'Office Team', emoji:'💼' },
];
const NOTES = [
  { id:'none',        text:'Garam-garam, please!' },
  { id:'extraEgg',    text:'Extra egg, please!' },
  { id:'extraCheese', text:'Extra cheese daal do!' },
  { id:'lessSpicy',   text:'Less spicy, haan?' },
  { id:'extraSpicy',  text:'Full teekha chahiye! 🔥' },
  { id:'noEgg',       text:'No egg, please.' },
  { id:'none',        text:'Jaldi banana, bhook lagi hai!' },
];
function applyNote(dish, noteId) {
  let ing = [...dish.ing];
  if (noteId === 'extraEgg' && !ing.includes('egg')) ing.push('egg');
  if (noteId === 'extraCheese' && !ing.includes('cheese')) ing.push('cheese');
  if (noteId === 'extraSpicy' && !ing.includes('chilli')) ing.push('chilli');
  if (noteId === 'lessSpicy') ing = ing.filter(i => i !== 'chilli');
  if (noteId === 'noEgg') ing = ing.filter(i => i !== 'egg');
  return ing;
}
/* Pure scoring — unit-testable in Node. */
function computeScore(s) {
  const accuracy = s.required ? Math.max(0, (s.correct - s.wrong * 0.5) / s.required) : 0;
  const cookQuality = s.cooked < 70 ? s.cooked / 70 * 0.6
    : s.cooked <= 100 ? 0.75 + (s.cooked - 70) / 30 * 0.25
    : Math.max(0.3, 1 - (s.cooked - 100) / 40);
  const burnPenalty = Math.min(0.45, (s.burn || 0) / 100 * 0.45);
  const speed = s.patienceTotal ? Math.max(0, s.patienceLeft / s.patienceTotal) : 0;
  const tossScore = Math.min(1, (s.tosses || 0) / 3);
  const stirScore = Math.min(1, (s.stirs || 0) / 6);
  const total = Math.max(0, Math.min(1,
    accuracy * 0.42 + cookQuality * 0.24 + speed * 0.14 + tossScore * 0.1 + stirScore * 0.1 - burnPenalty));
  const stars = total >= 0.82 ? 3 : total >= 0.62 ? 2 : total >= 0.4 ? 1 : 0;
  const coins = Math.round((s.price || 100) * total) + (stars === 3 ? 30 : stars === 2 ? 15 : 0);
  return { accuracy, cookQuality, speed, tossScore, stirScore, total, stars, coins };
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { INGREDIENTS, DISHES, applyNote, computeScore };
}

if (typeof document !== 'undefined') {
const $ = id => document.getElementById(id);
const store = {
  get(k, d) { try { const v = localStorage.getItem('wokflame:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('wokflame:' + k, JSON.stringify(v)); } catch {} },
};
let unlocked = Math.min(DISHES.length, Math.max(12, store.get('unlocked', 12)));
let best = store.get('best', 0);
let muted = store.get('muted', false);

const G = {
  playing:false, orderIndex:0, ordersPerShift:5, dish:null, required:[], added:new Set(), wrong:0,
  burner:false, heat:0, cooked:0, burn:0, tosses:0, stirs:0, lastStirAt:0,
  patience:90, patienceTotal:90, coins:0, streak:0, shiftStars:0, served:0, lastTick:0, steamAcc:0,
};

/* ---------- audio (generated, no files) ---------- */
let AC = null;
function audio() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch {} } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
function tone(freq, dur = .12, type = 'sine', gain = .08, when = 0) {
  if (muted) return; const ac = audio(); if (!ac) return;
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + when;
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + .02);
}
let lastSizzle = 0;
function sizzle(big = false) {
  if (muted) return; const now = performance.now(); if (now - lastSizzle < 160) return; lastSizzle = now;
  const ac = audio(); if (!ac) return;
  const len = ac.sampleRate * (big ? .5 : .22), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource(); src.buffer = buf;
  const f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 3200;
  const g = ac.createGain(); g.gain.value = big ? .16 : .07;
  src.connect(f).connect(g).connect(ac.destination); src.start();
}
const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch {} };

/* ---------- UI helpers ---------- */
/* 3D: dynamic flame glow on counter/wok, driven by burner + heat */
function syncGlow() {
  const stage = document.querySelector('.stage');
  const glow = G.burner ? [0.18, 0.42, 0.68, 1][G.heat] : 0;
  stage.style.setProperty('--glow', glow);
  stage.dataset.heat = String(G.heat);
}
function setHint(text) { const h = $('hint'); h.textContent = text; h.classList.remove('pop'); void h.offsetWidth; h.classList.add('pop'); }
function updateHud() {
  $('coins').textContent = G.coins; $('streak').textContent = G.streak;
  $('bestScore').textContent = best;
  $('unlockInfo').textContent = unlocked + '/' + DISHES.length + ' dishes unlocked';
  $('soundBtn').textContent = muted ? '🔇' : '🔊';
  $('soundBtn').setAttribute('aria-pressed', String(!muted));
}
function confetti() {
  const box = $('confetti'); const colors = ['#f5b93f','#ff7a66','#7ee08a','#ffd23f','#ff9d5c','#fff3d6'];
  for (let i = 0; i < 70; i++) {
    const el = document.createElement('i');
    el.style.left = Math.random() * 100 + '%';
    el.style.background = colors[i % colors.length];
    el.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
    el.style.animationDelay = (Math.random() * .5) + 's';
    box.appendChild(el); setTimeout(() => el.remove(), 3800);
  }
}

/* ---------- tray ---------- */
function buildTray() {
  const tray = $('tray'); tray.innerHTML = '';
  INGREDIENTS.forEach(ing => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'ing'; b.dataset.id = ing.id;
    b.setAttribute('aria-label', 'Add ' + ing.label + ' — drag into the wok or tap');
    b.innerHTML = '<span class="emo" aria-hidden="true">' + ing.emoji + '</span><span>' + ing.label + '</span>';
    tray.appendChild(b);
  });
}
function markTray() {
  document.querySelectorAll('.ing').forEach(el =>
    el.classList.toggle('added', G.added.has(el.dataset.id)));
}

/* ---------- order flow ---------- */
function pickDish() {
  const pool = DISHES.slice(0, unlocked);
  const maxDiff = G.orderIndex < 2 ? 2 : 3;
  let candidates = pool.filter(d => d.diff <= maxDiff);
  if (!candidates.length) candidates = pool;
  let dish;
  do { dish = candidates[Math.floor(Math.random() * candidates.length)]; }
  while (G.dish && dish.name === G.dish.name && candidates.length > 1);
  return dish;
}
function newOrder() {
  G.dish = pickDish();
  const cust = CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)];
  const note = NOTES[Math.floor(Math.random() * NOTES.length)];
  G.required = applyNote(G.dish, note.id);
  G.added = new Set(); G.wrong = 0; G.burner = false; G.heat = 0;
  G.cooked = 0; G.burn = 0; G.tosses = 0; G.stirs = 0; G.lastStirAt = 0;
  G.patienceTotal = Math.max(55, 95 - G.orderIndex * 8 - G.dish.diff * 5);
  G.patience = G.patienceTotal; G.serveHinted = false; G.stirAcc = 0;
  $('customer').textContent = cust.emoji + ' ' + cust.name + "'s order";
  $('orderCount').textContent = 'Order ' + (G.orderIndex + 1) + '/' + G.ordersPerShift + ' · ' + G.dish.cat;
  $('dishName').textContent = G.dish.name;
  $('dishNote').textContent = note.text;
  $('checklist').innerHTML = G.required.map(id =>
    '<li data-id="' + id + '"><span class="box"></span>' + ING[id].label + '</li>').join('');
  $('heat').value = 0; $('heatLabel').textContent = 'Off';
  const bb = $('burnerBtn'); bb.textContent = '🔥 Light burner'; bb.classList.remove('lit');
  $('flames').setAttribute('opacity', '0');
  $('foodSurface').setAttribute('opacity', '0');
  $('foodPieces').innerHTML = ''; $('foodPieces').style.transform = '';
  $('tossCount').textContent = '0';
  $('trayNote').textContent = 'ingredient ko kadhai mein drag karo 👆';
  markTray(); updateMeters(); updateButtons(); syncGlow();
  setHint('Tap the gold button to light the burner 🔥');
  const card = document.querySelector('.order-card');
  card.style.animation = 'none'; void card.offsetWidth; card.style.animation = '';
}
function updateButtons() {
  $('tossBtn').disabled = !G.playing || !G.burner || G.added.size === 0;
  $('serveBtn').disabled = !G.playing || G.cooked < 70;
}
function updateMeters() {
  $('cookedFill').style.width = Math.min(100, G.cooked) + '%';
  $('cookedText').textContent = Math.round(G.cooked) + '%';
  $('burnFill').style.width = Math.min(100, G.burn) + '%';
  $('burnText').textContent = G.burn < 25 ? 'safe' : G.burn < 60 ? 'dhyaan!' : 'jal raha! 😱';
  const pct = Math.max(0, G.patience / G.patienceTotal * 100);
  $('patienceFill').style.width = pct + '%';
  $('patienceWrap').classList.toggle('low', pct < 30);
  $('patienceWrap').setAttribute('aria-valuenow', String(Math.round(pct)));
  $('patienceText').textContent = '⏳ ' + Math.ceil(Math.max(0, G.patience)) + 's patience';
}

/* ---------- cooking actions ---------- */
function lightBurner() {
  if (!G.playing) return;
  G.burner = !G.burner;
  const bb = $('burnerBtn');
  if (G.burner) {
    bb.textContent = '🔥 Burner ON — tap to off'; bb.classList.add('lit');
    if (G.heat === 0) { G.heat = 2; $('heat').value = 2; $('heatLabel').textContent = 'Medium ★'; }
    $('flames').setAttribute('opacity', '1');
    tone(180, .25, 'sawtooth', .05); sizzle(true); buzz(30);
    setHint('Ingredient ko tray se drag karke kadhai mein daalo 👆');
  } else {
    bb.textContent = '🔥 Light burner'; bb.classList.remove('lit');
    $('flames').setAttribute('opacity', '0');
    setHint('Burner off hai — gold button dabao 🔥');
  }
  syncGlow(); updateButtons();
}
function addIngredient(id, dropX) {
  if (!G.playing) return;
  if (!G.burner) { setHint('Pehle burner jalao! Gold button 🔥'); buzz(60); return; }
  const el = document.querySelector('.ing[data-id="' + id + '"]');
  if (G.added.has(id)) { setHint(ING[id].label + ' already daal diya hai 👍'); return; }
  G.added.add(id);
  const correct = G.required.includes(id);
  if (!correct) {
    G.wrong++;
    if (el) { el.classList.add('wrong'); setTimeout(() => el.classList.remove('wrong'), 500); }
    tone(160, .2, 'square', .06); buzz([40, 40, 40]);
    setHint('Arre! ' + ING[id].label + ' is dish mein nahi hai 😬');
  } else {
    tone(620, .1, 'sine', .07); tone(880, .12, 'sine', .05, .07); buzz(20);
    const li = document.querySelector('#checklist li[data-id="' + id + '"]');
    if (li) { li.classList.add('done'); li.querySelector('.box').textContent = '✓'; }
    const left = G.required.filter(r => !G.added.has(r)).length;
    setHint(left ? 'Sahi! ' + left + ' ingredient aur baaki hai' : 'Sab ingredients in! Ab spoon ghumao stir karne ke liye 🥄');
  }
  /* drop animation + food piece */
  const stage = document.querySelector('.stage');
  const drop = document.createElement('span');
  drop.className = 'drop'; drop.textContent = ING[id].emoji;
  drop.style.left = (dropX != null ? dropX : 38 + Math.random() * 24) + '%';
  $('dropLayer').appendChild(drop); setTimeout(() => drop.remove(), 700);
  const splash = document.createElement('span');
  splash.className = 'splash';
  splash.style.left = (dropX != null ? dropX : 50) + '%';
  $('dropLayer').appendChild(splash); setTimeout(() => splash.remove(), 600);
  sizzle(true);
  const pieces = $('foodPieces');
  for (let i = 0; i < 5; i++) {
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
    const ang = Math.random() * Math.PI * 2, rad = Math.random() * 105;
    c.setAttribute('cx', 210 + Math.cos(ang) * rad);
    c.setAttribute('cy', 99 + Math.sin(ang) * rad * 0.16);
    const depth = 0.65 + Math.random() * 0.85;   /* near pieces bigger, far pieces smaller */
    c.setAttribute('rx', (9 + Math.random() * 9) * depth); c.setAttribute('ry', (4 + Math.random() * 3) * depth);
    c.setAttribute('fill', ING[id].color); c.setAttribute('class', 'food-piece');
    c.setAttribute('opacity', String(0.72 + depth * 0.2));
    c.dataset.depth = depth.toFixed(2);
    pieces.appendChild(c);
  }
  $('foodSurface').setAttribute('opacity', String(Math.min(.95, .35 + G.added.size * .1)));
  markTray(); updateButtons();
}
let swirlDeg = 0;
function stir(amountDeg) {
  if (!G.playing || !G.burner || G.added.size === 0) return;
  swirlDeg += amountDeg;
  $('foodPieces').style.transform = 'rotate(' + (swirlDeg % 360) + 'deg)';
  G.stirAcc = (G.stirAcc || 0) + Math.abs(amountDeg);
  G.lastStirAt = performance.now();
  if (G.stirAcc >= 140) {
    G.stirAcc = 0; G.stirs++;
    sizzle(); buzz(8);
    if (G.stirs === 3) setHint('Wah, stir mast ho raha hai! Flick up = toss 🥄⬆️');
  }
}
let lastTossAt = 0;
function toss() {
  if (!G.playing || !G.burner || G.added.size === 0) return;
  const now = performance.now(); if (now - lastTossAt < 450) return; lastTossAt = now;
  G.tosses++; $('tossCount').textContent = G.tosses;
  G.lastStirAt = now;
  const wok = $('wokBtn'); wok.classList.remove('tossing'); void wok.offsetWidth; wok.classList.add('tossing');
  const stage = document.querySelector('.stage');
  stage.classList.remove('tossing-now'); void stage.offsetWidth; stage.classList.add('tossing-now');
  document.querySelectorAll('.food-piece').forEach((p, i) => {
    const d = parseFloat(p.dataset.depth || 1);
    p.classList.add('flying');
    p.style.transform = 'translateY(' + (-20 - Math.random() * 34 * d) + 'px) scale(' + (1.15 + d * 0.45) + ') rotate(' + (Math.random() * 50 - 25) + 'deg)';
    setTimeout(() => { p.style.transform = ''; p.classList.remove('flying'); }, 280 + i * 12);
  });
  sizzle(true); tone(340, .14, 'triangle', .07); buzz(25);
  if (G.cooked >= 70) setHint('Cooked ho gaya! Serve kar do 🍽️');
  else if (G.tosses >= 3) setHint('Toss perfect! Ab cooked 70% tak le jao 🌡️');
}
function serve() {
  if (!G.playing || G.cooked < 70) return;
  finishOrder(false);
}
function finishOrder(timedOut) {
  G.playing = false;
  const correct = G.required.filter(r => G.added.has(r)).length;
  const res = timedOut ? { stars:0, coins:0, total:0, accuracy:0, cookQuality:0, speed:0 }
    : computeScore({ correct, required:G.required.length, wrong:G.wrong, cooked:G.cooked, burn:G.burn,
        patienceLeft:G.patience, patienceTotal:G.patienceTotal, tosses:G.tosses, stirs:G.stirs, price:G.dish.price });
  let unlockMsg = '';
  if (res.stars >= 1) {
    G.streak++; G.served++; G.shiftStars += res.stars; G.coins += res.coins;
    if (unlocked < DISHES.length) {
      unlocked++; store.set('unlocked', unlocked);
      unlockMsg = '🔓 Nayi dish unlock: ' + DISHES[unlocked - 1].emoji + ' ' + DISHES[unlocked - 1].name + '!';
    }
  } else G.streak = 0;
  updateHud();
  $('resultStars').innerHTML = [1,2,3].map(i =>
    '<span class="' + (i <= res.stars ? 'on' : '') + '">★</span>').join('');
  $('resultTitle').textContent = timedOut ? 'Customer chala gaya 😢'
    : res.stars === 3 ? '3-Star Plate! 🌟' : res.stars === 2 ? 'Bahut badhiya! 😋'
    : res.stars === 1 ? 'Chalega, serve ho gaya 🙂' : 'Plate reject ho gayi 😬';
  $('resultText').textContent = (timedOut
    ? G.dish.name + ' time pe nahi bana. Agli baar heat medium rakho aur spoon ghumate raho!'
    : G.dish.emoji + ' ' + G.dish.name + ' — ' + correct + '/' + G.required.length + ' sahi ingredients, ' +
      Math.round(G.cooked) + '% cooked, ' + G.tosses + ' tosses, ' + G.stirs + ' stirs.') +
    (unlockMsg ? ' ' + unlockMsg : '');
  $('scoreLines').innerHTML = timedOut ? '<li><span>Coins</span><b>+0 🪙</b></li>' :
    '<li><span>🎯 Accuracy</span><b>' + Math.round(res.accuracy * 100) + '%</b></li>' +
    '<li><span>🍳 Cook quality</span><b>' + Math.round(res.cookQuality * 100) + '%</b></li>' +
    '<li><span>⏱️ Speed bonus</span><b>' + Math.round(res.speed * 100) + '%</b></li>' +
    '<li><span>🥄 Toss + stir</span><b>' + G.tosses + ' tosses · ' + G.stirs + ' stirs</b></li>' +
    '<li><span>🪙 Coins earned</span><b>+' + res.coins + '</b></li>';
  $('nextBtn').textContent = G.orderIndex + 1 >= G.ordersPerShift ? 'Shift summary 🏆' : 'Next order ▶';
  $('resultOverlay').classList.remove('hidden');
  if (res.stars === 3) { confetti(); [660,880,1100,1320].forEach((f,i) => tone(f,.16,'sine',.08,i*.1)); buzz([30,50,30]); }
  else if (res.stars >= 1) { tone(660,.15,'sine',.07); tone(880,.18,'sine',.07,.12); }
  else { tone(220,.3,'sawtooth',.05); buzz(120); }
}
function nextStep() {
  $('resultOverlay').classList.add('hidden');
  G.orderIndex++;
  if (G.orderIndex >= G.ordersPerShift) {
    if (G.coins > best) { best = G.coins; store.set('best', best); }
    $('summaryText').textContent = G.served >= 4 ? 'Master chef material! 🔥' :
      G.served >= 2 ? 'Solid shift, chef! Thoda aur practice.' : 'Koi baat nahi — agla shift tumhara hai!';
    $('summaryLines').innerHTML =
      '<li><span>🍽️ Orders served</span><b>' + G.served + '/' + G.ordersPerShift + '</b></li>' +
      '<li><span>⭐ Total stars</span><b>' + G.shiftStars + '/' + (G.ordersPerShift * 3) + '</b></li>' +
      '<li><span>🪙 Coins</span><b>' + G.coins + '</b></li>' +
      '<li><span>🏆 Best shift</span><b>' + best + ' coins</b></li>' +
      '<li><span>📖 Menu unlocked</span><b>' + unlocked + '/' + DISHES.length + ' dishes</b></li>';
    $('summaryOverlay').classList.remove('hidden');
    updateHud();
  } else {
    G.playing = true; newOrder();
  }
}
function startShift() {
  G.orderIndex = 0; G.coins = 0; G.streak = 0; G.shiftStars = 0; G.served = 0;
  G.playing = true; updateHud(); newOrder();
}

/* ---------- game loop ---------- */
function tick(now) {
  requestAnimationFrame(tick);
  if (!G.playing) { G.lastTick = now; return; }
  const dt = Math.min(.25, (now - (G.lastTick || now)) / 1000); G.lastTick = now;
  G.patience -= dt;
  if (G.patience <= 0) { G.patience = 0; updateMeters(); finishOrder(true); return; }
  if (G.burner && G.heat > 0 && G.added.size > 0 && G.cooked < 120) {
    const stirring = now - G.lastStirAt < 1300;
    const rate = [0, 2.4, 4.4, 6.8][G.heat] * (stirring ? 1.45 : 0.72);
    G.cooked = Math.min(120, G.cooked + rate * dt);
    if (G.heat === 3) G.burn = Math.min(100, G.burn + (stirring ? .9 : 3.6) * dt);
    if (G.cooked > 105) G.burn = Math.min(100, G.burn + 2.2 * dt);
    G.steamAcc += dt * (G.heat + (stirring ? 2 : 0));
    if (G.steamAcc > .55) { G.steamAcc = 0; spawnSteam(G.burn > 55); if (G.heat === 3) spawnEmber(); if (Math.random() < .5) sizzle(); }
    if (G.cooked >= 70 && !G.serveHinted) { G.serveHinted = true; setHint('Cooked! Serve button dabao 🍽️ (zyada pakaya toh jalega)'); }
    if (G.cooked < 70) G.serveHinted = false;
  }
  updateMeters(); updateButtons();
}
function spawnSteam(smoke) {
  const box = $('steam'); if (box.childElementCount > 26) return;   /* particle cap */
  const s = document.createElement('i');
  if (smoke) s.className = 'smoke';
  const depth = Math.random();                                       /* 0 far .. 1 near viewer */
  s.style.left = (32 + Math.random() * 36) + '%';
  s.style.setProperty('--sz', (16 + depth * 30) + 'px');
  s.style.setProperty('--blur', (1.5 + depth * 4.5) + 'px');
  s.style.setProperty('--op', String(0.35 + depth * 0.55));
  s.style.setProperty('--grow', String(1.5 + depth * 1.5));
  s.style.setProperty('--drift', (Math.random() * 44 - 12) + 'px');
  box.appendChild(s); setTimeout(() => s.remove(), 2200);
}
function spawnEmber() {
  const box = $('emberLayer'); if (!box || box.childElementCount > 18) return;
  const e = document.createElement('i');
  e.style.left = (36 + Math.random() * 28) + '%';
  e.style.setProperty('--ex', (Math.random() * 56 - 28) + 'px');
  box.appendChild(e); setTimeout(() => e.remove(), 1200);
}

/* ---------- hands-on: drag spoon to stir, flick to toss ---------- */
function initSpoon() {
  const spoon = $('spatula'), stage = document.querySelector('.stage');
  let drag = null;
  spoon.addEventListener('pointerdown', e => {
    e.preventDefault(); spoon.setPointerCapture(e.pointerId);
    const r = stage.getBoundingClientRect(), sr = spoon.getBoundingClientRect();
    drag = { dx: e.clientX - sr.left, dy: e.clientY - sr.top, lastX: e.clientX, lastY: e.clientY,
             lastT: performance.now(), lastAng: null, stageR: r };
    spoon.classList.add('dragging', 'used');
    if (G.playing && G.burner && G.added.size) setHint('Spoon ghumao stir karne ke liye ↻ · upar flick = toss ⬆️');
  });
  spoon.addEventListener('pointermove', e => {
    if (!drag) return;
    const r = drag.stageR;
    const x = Math.max(-10, Math.min(r.width - 40, e.clientX - r.left - drag.dx));
    const y = Math.max(-30, Math.min(r.height - 110, e.clientY - r.top - drag.dy));
    spoon.style.left = x + 'px'; spoon.style.top = y + 'px'; spoon.style.right = 'auto';
    const now = performance.now(), dt = Math.max(1, now - drag.lastT);
    const vy = (e.clientY - drag.lastY) / dt, vx = (e.clientX - drag.lastX) / dt;
    const tilt = Math.max(-26, Math.min(26, vx * 16));
    const lean = Math.max(-14, Math.min(20, -vy * 12));
    spoon.style.transform = 'perspective(520px) rotate(' + tilt + 'deg) rotateX(' + lean + 'deg) scale(1.06)';
    spoon.style.setProperty('--spoonShadowX', (-14 - vx * 22) + 'px');
    if (vy < -0.95 && G.added.size) toss();           /* quick flick up = toss */
    /* stirring = angular movement of spoon tip around wok centre */
    const cx = r.left + r.width / 2, cy = r.top + r.height * 0.34;
    const ang = Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI;
    if (drag.lastAng != null) {
      let d = ang - drag.lastAng;
      if (d > 180) d -= 360; if (d < -180) d += 360;
      const dist = Math.hypot(e.clientX - drag.lastX, e.clientY - drag.lastY);
      stir(d + Math.sign(d || 1) * dist * 0.35);      /* circular + back-forth both count */
    }
    drag.lastAng = ang; drag.lastX = e.clientX; drag.lastY = e.clientY; drag.lastT = now;
  });
  const end = () => { drag = null; spoon.classList.remove('dragging'); spoon.style.transform = ''; };
  spoon.addEventListener('pointerup', end);
  spoon.addEventListener('pointercancel', end);
  spoon.addEventListener('keydown', e => {
    if (e.key.startsWith('Arrow')) { e.preventDefault(); stir(e.key === 'ArrowLeft' ? -45 : 45); }
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toss(); }
  });
}

/* ---------- hands-on: drag ingredients into wok (tap = fallback) ---------- */
function initTrayDrag() {
  const stage = document.querySelector('.stage');
  let drag = null;
  $('tray').addEventListener('pointerdown', e => {
    const btn = e.target.closest('.ing'); if (!btn) return;
    drag = { id: btn.dataset.id, startX: e.clientX, startY: e.clientY, ghost: null, moved: false };
  });
  window.addEventListener('pointermove', e => {
    if (!drag) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > 10) {
      drag.moved = true;
      drag.ghost = document.createElement('div');
      drag.ghost.className = 'drag-ghost'; drag.ghost.textContent = ING[drag.id].emoji;
      document.body.appendChild(drag.ghost);
      stage.classList.add('drop-ready');
    }
    if (drag.ghost) { drag.ghost.style.left = e.clientX + 'px'; drag.ghost.style.top = e.clientY + 'px'; }
  }, { passive: true });
  window.addEventListener('pointerup', e => {
    if (!drag) return;
    const d = drag; drag = null;
    stage.classList.remove('drop-ready');
    if (d.ghost) d.ghost.remove();
    if (!d.moved) { addIngredient(d.id); return; }              /* tap fallback */
    const r = stage.getBoundingClientRect();
    if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
      addIngredient(d.id, (e.clientX - r.left) / r.width * 100); /* dropped in wok */
    } else {
      setHint('Ingredient ko kadhai ke andar drop karo 🍳');
    }
  });
}

/* ---------- recipe book ---------- */
function renderMenu() {
  $('menuSub').textContent = unlocked + '/' + DISHES.length + ' dishes unlocked — serve karke baaki unlock karo! Pehle ' + 12 + ' shuru se khule hain.';
  const cats = [...new Set(DISHES.map(d => d.cat))];
  $('menuList').innerHTML = cats.map(cat =>
    '<h3 style="margin:12px 0 2px;color:var(--gold2)">' + cat + '</h3>' +
    DISHES.map((d, i) => ({ d, i })).filter(x => x.d.cat === cat).map(({ d, i }) => {
      const locked = i >= unlocked;
      return '<div class="menu-item' + (locked ? ' locked' : '') + '">' +
        '<span class="emo">' + (locked ? '🔒' : d.emoji) + '</span><div>' +
        '<small>' + d.cat + ' · ' + '⭐'.repeat(d.diff) + ' · 🪙' + d.price + '</small>' +
        '<h3>' + d.name + '</h3><p>' + (locked
          ? 'Serve ' + (i - unlocked + 1) + ' more dish(es) to unlock'
          : d.ing.map(id => ING[id].emoji + ' ' + ING[id].label).join(' · ')) + '</p></div></div>';
    }).join('')
  ).join('');
}

/* ---------- 3D parallax tilt ---------- */
function initParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
  const apply = () => {
    cx += (tx - cx) * 0.07; cy += (ty - cy) * 0.07;
    root.style.setProperty('--tiltX', cx.toFixed(3));
    root.style.setProperty('--tiltY', cy.toFixed(3));
    raf = (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) ? requestAnimationFrame(apply) : null;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(apply); };
  window.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;      /* don't fight spoon/ingredient drags */
    tx = (e.clientX / window.innerWidth - 0.5) * 2;
    ty = (e.clientY / window.innerHeight - 0.5) * 2;
    kick();
  }, { passive: true });
  /* gyro where the browser allows it without a permission prompt (Android etc.);
     iOS needs a user-gesture permission request, so we simply skip there. */
  if (typeof DeviceOrientationEvent !== 'undefined' &&
      typeof DeviceOrientationEvent.requestPermission !== 'function') {
    window.addEventListener('deviceorientation', e => {
      if (e.gamma == null || e.beta == null) return;
      tx = Math.max(-1, Math.min(1, e.gamma / 26));
      ty = Math.max(-1, Math.min(1, (e.beta - 42) / 26));
      kick();
    }, { passive: true });
  }
}

/* ---------- wire up ---------- */
buildTray(); updateHud(); renderMenu(); initSpoon(); initTrayDrag(); initParallax(); syncGlow();
$('burnerBtn').addEventListener('click', lightBurner);
$('tossBtn').addEventListener('click', toss);
$('wokBtn').addEventListener('click', () => { if (G.added.size) toss(); });
$('serveBtn').addEventListener('click', serve);
$('heat').addEventListener('input', e => {
  G.heat = Number(e.target.value);
  $('heatLabel').textContent = ['Off','Low','Medium ★','High 🔥'][G.heat];
  $('flames').setAttribute('opacity', G.burner && G.heat > 0 ? String(.45 + G.heat * .2) : '0');
  syncGlow();
  if (G.heat === 3) setHint('High heat! Spoon ghumate raho, warna jalega 🔥');
  else if (G.heat === 2) setHint('Medium heat — perfect sweet spot ★');
});
$('soundBtn').addEventListener('click', () => { muted = !muted; store.set('muted', muted); updateHud(); if (!muted) tone(760,.12); });
$('menuBtn').addEventListener('click', () => { renderMenu(); $('menuOverlay').classList.remove('hidden'); });
$('menuClose').addEventListener('click', () => $('menuOverlay').classList.add('hidden'));
$('menuOverlay').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.classList.add('hidden'); });
$('startBtn').addEventListener('click', () => { audio(); $('startOverlay').classList.add('hidden'); startShift(); });
$('nextBtn').addEventListener('click', nextStep);
$('againBtn').addEventListener('click', () => { $('summaryOverlay').classList.add('hidden'); startShift(); });
/* preview order behind start sheet */
G.dish = DISHES[0]; newOrder(); G.playing = false;
requestAnimationFrame(tick);
}

/* ── Memory Card Flip Challenge · game.js ── */

// 🎴 Emoji pools for each grid size
const EMOJIS = {
  4: ['🌟','🌙','🔥','💎','🌊','🎭','🦋','🌸'],
  6: ['🌟','🌙','🔥','💎','🌊','🎭','🦋','🌸','🐉','🌈','⚡','🎯','🦊','🎪','🍀','🏆','🎵','🎮'],
  8: ['🌟','🌙','🔥','💎','🌊','🎭','🦋','🌸','🐉','🌈','⚡','🎯','🦊','🎪','🍀','🏆','🎵','🎮','🚀','🦄','🍭','🌺','🎸','🐬','🦁','🐙','🍕','🤖','🌴','🎲','🔮','🎩']
};

// 🧠 Game state variables
let gridSize = 4, cards = [], flipped = [], matched = [];
let moves = 0, seconds = 0, locked = false, running = false, timerID = null, score = 0;
let premiumUnlocked = false; // Always prompt premium — never permanently saved

// 🔤 Escape HTML to prevent XSS
const esc = s => s.replace(/[<>&"']/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));

// 📄 Switch between pages (Home, Play, Scores, Forum)
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (id === 'scores') renderScores();
  if (id === 'forum') renderPosts();
  window.scrollTo(0, 0);
}

// 🔀 Fisher-Yates shuffle – randomly rearranges an array
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// 🎮 Start / restart the game
function initGame() {
  clearInterval(timerID);
  const pool = EMOJIS[gridSize].slice(0, (gridSize * gridSize) / 2);
  cards = shuffle([...pool, ...pool]).map((e, i) => ({ id: i, emoji: e, matched: false }));
  flipped = []; matched = []; moves = 0; seconds = 0; locked = false; running = false; score = 0;
  ['moves','pairs'].forEach(id => document.getElementById(id).textContent = 0);
  document.getElementById('timer').textContent = '00:00';
  document.getElementById('total').textContent = (gridSize * gridSize) / 2;
  document.getElementById('bar').style.width = '0%';
  const grid = document.getElementById('grid');
  grid.className = `grid g${gridSize}`;
  grid.innerHTML = '';
  cards.forEach(c => {
    const el = document.createElement('div');
    el.className = 'card';
    el.dataset.id = c.id;
    el.innerHTML = `<div class="card-inner"><div class="card-back"></div><div class="card-front">${c.emoji}</div></div>`;
    el.addEventListener('click', () => flipCard(c.id));
    grid.appendChild(el);
  });
}

// 🃏 Flip a card when clicked
function flipCard(id) {
  if (!running) startTimer();
  if (locked || cards[id].matched || flipped.includes(id) || flipped.length >= 2) return;
  flipped.push(id);
  document.querySelector(`.card[data-id="${id}"]`).classList.add('flip');
  if (flipped.length === 2) { moves++; document.getElementById('moves').textContent = moves; checkMatch(); }
}

// ✅ Check if the 2 flipped cards match
function checkMatch() {
  const [a, b] = flipped;
  if (cards[a].emoji === cards[b].emoji) {
    // 🎉 It's a match!
    setTimeout(() => {
      [a, b].forEach(id => { cards[id].matched = true; matched.push(id); document.querySelector(`.card[data-id="${id}"]`).classList.add('matched'); });
      flipped = [];
      document.getElementById('pairs').textContent = matched.length / 2;
      document.getElementById('bar').style.width = (matched.length / cards.length * 100) + '%';
      if (matched.length === cards.length) { clearInterval(timerID); running = false; setTimeout(showWin, 400); }
    }, 350);
  } else {
    // ❌ No match — flip back after a short delay
    locked = true;
    [a, b].forEach(id => document.querySelector(`.card[data-id="${id}"]`).classList.add('wrong'));
    setTimeout(() => {
      [a, b].forEach(id => document.querySelector(`.card[data-id="${id}"]`).classList.remove('flip','wrong'));
      flipped = []; locked = false;
    }, 900);
  }
}

// ⏱ Start the countdown timer
function startTimer() {
  running = true; seconds = 0;
  timerID = setInterval(() => {
    seconds++;
    document.getElementById('timer').textContent = `${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;
  }, 1000);
}

// 🏅 Calculate score (pairs + speed bonus + move bonus)
function calcScore() {
  const pairs = (gridSize * gridSize) / 2;
  return Math.round(pairs * 100 + Math.max(0, 300 - seconds) * 5 + Math.max(0, pairs * 3 - moves) * 10);
}

// 🎊 Show the win popup
function showWin() {
  score = calcScore();
  document.getElementById('r-score').textContent = score;
  document.getElementById('r-moves').textContent = moves;
  document.getElementById('r-time').textContent = document.getElementById('timer').textContent;
  document.getElementById('r-name').value = '';
  spawnConfetti();
  document.getElementById('modal').classList.add('show');
}

// 🎆 Confetti animation
function spawnConfetti() {
  const box = document.getElementById('confetti');
  box.innerHTML = '';
  const colors = ['#fbbf24','#22c55e','#60a5fa','#f87171','#a78bfa','#fb923c'];
  for (let i = 0; i < 55; i++) {
    const el = document.createElement('div');
    el.className = 'cp';
    el.style.cssText = `left:${Math.random()*100}%;background:${colors[i%6]};width:${6+Math.random()*8}px;height:${6+Math.random()*8}px;animation-duration:${1.5+Math.random()*2}s;animation-delay:${Math.random()*1.2}s;border-radius:${Math.random()>.5?'50%':'3px'}`;
    box.appendChild(el);
  }
}

// 💾 Save score to localStorage
document.getElementById('saveBtn').addEventListener('click', () => {
  const name = document.getElementById('r-name').value.trim();
  if (!name) { alert('Please enter your name! 😊'); return; }
  const all = JSON.parse(localStorage.getItem('memflip_scores') || '[]');
  all.push({ name, score, moves, time: document.getElementById('r-time').textContent, grid: gridSize });
  localStorage.setItem('memflip_scores', JSON.stringify(all.sort((a,b) => b.score - a.score).slice(0,50)));
  document.getElementById('modal').classList.remove('show');
  showPage('scores');
});

// 🏆 Render leaderboard
let activeFilter = 'all';
function renderScores() {
  const all = JSON.parse(localStorage.getItem('memflip_scores') || '[]');
  const list = activeFilter === 'all' ? all : all.filter(s => s.grid == activeFilter);
  const rows = document.getElementById('score-rows');
  document.getElementById('no-scores').style.display = list.length ? 'none' : 'block';
  rows.innerHTML = list.map((s, i) => `<div class="score-row"><span>${['🥇','🥈','🥉'][i]||i+1}</span><span>${esc(s.name)}</span><span style="color:#fbbf24;font-weight:900">${s.score}</span><span>${s.moves}</span><span class="badge">${s.grid}×${s.grid}</span></div>`).join('');
}

// 💬 Forum post & render
document.getElementById('postBtn').addEventListener('click', () => {
  const name = document.getElementById('f-name').value.trim(), title = document.getElementById('f-title').value.trim(), msg = document.getElementById('f-msg').value.trim();
  if (!name || !title || !msg) { alert('Fill in all fields! 😊'); return; }
  const posts = JSON.parse(localStorage.getItem('memflip_posts') || '[]');
  posts.unshift({ name, title, msg, date: new Date().toLocaleString() });
  localStorage.setItem('memflip_posts', JSON.stringify(posts.slice(0,80)));
  ['f-name','f-title','f-msg'].forEach(id => document.getElementById(id).value = '');
  renderPosts();
});
function renderPosts() {
  const posts = JSON.parse(localStorage.getItem('memflip_posts') || '[]');
  const el = document.getElementById('posts');
  el.innerHTML = posts.length
    ? posts.map(p => `<div class="post-card"><div class="post-top"><span>👤 <b>${esc(p.name)}</b></span><span>${p.date}</span></div><div class="post-title">${esc(p.title)}</div><div class="post-body">${esc(p.msg)}</div></div>`).join('')
    : '<p style="color:#aaa;text-align:center;padding:2rem">Be the first to post! 👋</p>';
}

// 👑 Premium unlock & close
function unlockPremium() { document.getElementById('prem-modal').classList.remove('show'); document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active')); document.querySelector('.mode-btn[data-grid="8"]').classList.add('active'); gridSize = 8; initGame(); showPage('play'); }
function closePremium() { document.getElementById('prem-modal').classList.remove('show'); }

// 🔌 Wire up all buttons
document.getElementById('restartBtn').addEventListener('click', initGame);
document.getElementById('againBtn').addEventListener('click', () => { document.getElementById('modal').classList.remove('show'); initGame(); });
document.querySelectorAll('.mode-btn').forEach(btn => btn.addEventListener('click', () => {
  if (btn.dataset.free === '0') { document.getElementById('prem-modal').classList.add('show'); return; }
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active'); gridSize = parseInt(btn.dataset.grid); initGame();
}));
document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
  btn.classList.add('active'); activeFilter = btn.dataset.f; renderScores();
}));

// 🚀 Start the game!
initGame();
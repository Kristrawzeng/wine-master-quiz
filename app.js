// ============ 題目數據 ============
// 每個選項對應一位大師 key：soros / buffett / lynch / graham
const QUESTIONS = [
  {
    title: '你揀酒會點？',
    options: [
      { text: '揀未試過嘅新款', master: 'soros' },
      { text: '揀陳年經典款', master: 'buffett' },
      { text: '揀身邊人推薦嘅', master: 'lynch' },
      { text: '揀最順口舒服嘅', master: 'graham' },
    ],
  },
  {
    title: '持有一隻股，你嘅心態？',
    options: [
      { text: '風向一變我就轉', master: 'soros' },
      { text: '揸到永遠', master: 'buffett' },
      { text: '由生活發現，信自己眼光', master: 'lynch' },
      { text: '計好估值先入手', master: 'graham' },
    ],
  },
  {
    title: '你嘅交易頻率？',
    options: [
      { text: '隨市況靈活變', master: 'soros' },
      { text: '買完就鎖入夾萬', master: 'buffett' },
      { text: '不停搵新故事', master: 'lynch' },
      { text: '等到平先出手', master: 'graham' },
    ],
  },
  {
    title: '今日飲完酒，你會？',
    options: [
      { text: '探索下一間酒吧', master: 'soros' },
      { text: '同一支酒飲到散場', master: 'buffett' },
      { text: '問隔離飲緊咩', master: 'lynch' },
      { text: '揀返自己熟悉嗰款', master: 'graham' },
    ],
  },
];

// ============ 大師人格資料 ============
const MASTERS = {
  soros: {
    emoji: '🌊',
    wineType: '探索派 · 變局玩家',
    name: '索羅斯',
    nameEn: 'George Soros',
    nickname: '市場變局操盤手',
    nicknameEn: 'THE GAME CHANGER',
    headline: '今日你就是索羅斯！',
    quote: '「市場變，我就變；風向轉，我轉得仲快。」',
    desc: '你係天生的探索者，唔怕未知，敢於轉向。',
    badge: '永遠唔會俾市場 FOMO 的人。',
    tag: '#我是索羅斯',
    accent: '#4a90d9',
  },
  buffett: {
    emoji: '🥃',
    wineType: '醇香派 · 長線玩家',
    name: '巴菲特',
    nameEn: 'Warren Buffett',
    nickname: '時間的朋友',
    nicknameEn: 'THE LONG-TERM LEGEND',
    headline: '今日你就是巴菲特！',
    quote: '「好酒值得慢慢品，好股值得揸到老。今日這杯，Holding Period：Forever。」',
    desc: '你係時間嘅朋友。好酒如好股，越陳越香，你信複利嘅力量。',
    badge: '連品酒都堅持長線持有。',
    tag: '#我是巴菲特',
    accent: '#c9a96e',
  },
  lynch: {
    emoji: '🍷',
    wineType: '清新派 · 機會獵人',
    name: '彼得·林奇',
    nameEn: 'Peter Lynch',
    nickname: '股市尋寶王',
    nicknameEn: 'THE OPPORTUNITY HUNTER',
    headline: '今日你就是彼得·林奇！',
    quote: '「行過超市都可以發現倍升股，飲杯酒都要研究下有咩新機會。」',
    desc: '你係生活嘅觀察者。從身邊發現機會，平凡裡見不平凡。',
    badge: '生活處處有 Alpha 的人。',
    tag: '#我是林奇',
    accent: '#d9605f',
  },
  graham: {
    emoji: '🧊',
    wineType: '舒適派 · 安全邊際大師',
    name: '格雷厄姆',
    nameEn: 'Benjamin Graham',
    nickname: '風險管理之神',
    nicknameEn: 'THE MARGIN OF SAFETY',
    headline: '今日你就是格雷厄姆！',
    quote: '「別人追求刺激，我追求安全邊際。飲酒都要有 Buffer。」',
    desc: '你係理性嘅價值投資者。計好先出手，最啱自己嘅先係最好。',
    badge: '全場最有風險意識的人。',
    tag: '#我是格雷厄姆',
    accent: '#6fa8a0',
  },
};

// ============ 狀態 ============
let state = {
  current: 0,        // 當前題號 0-3
  answers: [],       // 已選答案，每項為 master key
};

// ============ 元素 ============
const screens = {
  cover: document.getElementById('cover'),
  quiz: document.getElementById('quiz'),
  result: document.getElementById('result'),
};

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
  window.scrollTo(0, 0);
}

// ============ 封面 → 開始 ============
document.getElementById('startBtn').addEventListener('click', () => {
  state.current = 0;
  state.answers = [];
  renderQuestion();
  showScreen('quiz');
});

// ============ 渲染題目 ============
function renderQuestion() {
  const q = QUESTIONS[state.current];
  const total = QUESTIONS.length;

  // 進度
  document.getElementById('progressFill').style.width = `${((state.current + 1) / total) * 100}%`;
  document.getElementById('progressText').textContent = `${state.current + 1} / ${total}`;

  // 題目 + 選項
  const area = document.getElementById('questionArea');
  const selectedMaster = state.answers[state.current];

  area.innerHTML = `
    <div class="q-title">${q.title}</div>
    <div class="options">
      ${q.options.map((opt, i) => `
        <div class="option ${selectedMaster === opt.master ? 'selected' : ''}" data-master="${opt.master}">
          <div class="option-letter">${String.fromCharCode(65 + i)}</div>
          <div class="option-text">${opt.text}</div>
        </div>
      `).join('')}
    </div>
  `;

  // 綁定選擇
  area.querySelectorAll('.option').forEach(el => {
    el.addEventListener('click', () => {
      state.answers[state.current] = el.dataset.master;
      area.querySelectorAll('.option').forEach(o => o.classList.remove('selected'));
      el.classList.add('selected');
      updateNavButtons();
    });
  });

  updateNavButtons();
}

function updateNavButtons() {
  const answered = !!state.answers[state.current];
  const isLast = state.current === QUESTIONS.length - 1;
  const nextBtn = document.getElementById('nextBtn');
  nextBtn.disabled = !answered;
  nextBtn.textContent = isLast ? '看看結果 →' : '下一題 →';
  document.getElementById('prevBtn').style.visibility = state.current === 0 ? 'hidden' : 'visible';
}

// ============ 上一題 / 下一題 ============
document.getElementById('prevBtn').addEventListener('click', () => {
  if (state.current > 0) {
    state.current--;
    renderQuestion();
  }
});

document.getElementById('nextBtn').addEventListener('click', () => {
  if (!state.answers[state.current]) return;
  if (state.current < QUESTIONS.length - 1) {
    state.current++;
    renderQuestion();
  } else {
    showResult();
  }
});

// ============ 計分 + 顯示結果 ============
function showResult() {
  // 計分：統計每位大師出現次數
  const tally = { soros: 0, buffett: 0, lynch: 0, graham: 0 };
  state.answers.forEach(m => { tally[m]++; });

  // 找出最高分；平手時按 soros > buffett > lynch > graham 優先序
  const order = ['soros', 'buffett', 'lynch', 'graham'];
  let winner = order[0];
  order.forEach(m => {
    if (tally[m] > tally[winner]) winner = m;
  });

  const m = MASTERS[winner];
  document.getElementById('rEmoji').textContent = m.emoji;
  document.getElementById('rWineType').textContent = m.wineType;
  document.getElementById('rHeadline').textContent = m.headline;
  document.getElementById('rNickname').textContent = m.nickname;
  document.getElementById('rNicknameEn').textContent = m.nicknameEn;
  document.getElementById('rQuote').textContent = m.quote;
  document.getElementById('rDesc').textContent = m.desc;
  document.getElementById('rBadge').textContent = '專屬封號：' + m.badge;
  document.getElementById('rTag').textContent = m.tag;

  showScreen('result');
}

// ============ 再玩一次 ============
document.getElementById('retryBtn').addEventListener('click', () => {
  state.current = 0;
  state.answers = [];
  showScreen('cover');
});

// ============ 下載結果卡為 PNG ============
document.getElementById('downloadBtn').addEventListener('click', async () => {
  const card = document.getElementById('resultCard');
  const dl = document.getElementById('downloadTip');
  const btn = document.getElementById('downloadBtn');

  // 簡易 loading 提示
  let loader = document.createElement('div');
  loader.className = 'downloading show';
  loader.textContent = '正在生成結果卡…';
  document.body.appendChild(loader);

  btn.disabled = true;

  try {
    const dataUrl = await htmlToImage.toPng(card, {
      pixelRatio: 2,
      backgroundColor: '#1f1814',
      cacheBust: true,
    });
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = '杯酒人生-我的投資大師人格.png';
    a.click();
  } catch (e) {
    alert('下載失敗，請截圖分享都得！' + e.message);
  } finally {
    loader.remove();
    btn.disabled = false;
  }
});

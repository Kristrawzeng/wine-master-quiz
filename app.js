// ============ 題目數據 ============
// 每個選項對應一位大師 key：lynch / buffett / o_neil / livermore
const QUESTIONS = [
  {
    title: '你會點揀酒？',
    options: [
      { text: '試新款，探索新驚喜', master: 'lynch' },
      { text: '揀陳釀，經典最耐品', master: 'buffett' },
      { text: '揀個性鮮明、一試難忘', master: 'o_neil' },
      { text: '揀層次豐富、值得細味', master: 'livermore' },
    ],
  },
  {
    title: '持有一隻股，你嘅心態？',
    options: [
      { text: '市場方向一確認轉變，就順勢調整', master: 'livermore' },
      { text: '揸到永遠，好公司值得長期持有', master: 'buffett' },
      { text: '由生活發現機會，信自己眼光', master: 'lynch' },
      { text: '強勢股繼續持有，跌穿止損位就果斷離場', master: 'o_neil' },
    ],
  },
  {
    title: '投資同品酒，你最講究邊種節奏？',
    options: [
      { text: '等酒醒透、等趨勢明朗，唔急於一時', master: 'livermore' },
      { text: '遇上好酒就長線珍藏，Holding Period：Forever', master: 'buffett' },
      { text: '日日有新酒、新故事，最愛發掘潛力佳釀', master: 'lynch' },
      { text: '專挑最有爆發力的酒款，捕捉最佳入手時機', master: 'o_neil' },
    ],
  },
  {
    title: '如果侍酒師只推薦一支酒，你會點做？',
    options: [
      { text: '追問酒莊背景、產區特色，順便發掘其他值得一試嘅酒', master: 'lynch' },
      { text: '選擇經典名莊，相信經得起時間考驗嘅品質', master: 'buffett' },
      { text: '先試一啖，遇到令人驚艷嘅佳釀就立即入手', master: 'o_neil' },
      { text: '唔急住決定，先觀察酒款表現，再等最佳時機', master: 'livermore' },
    ],
  },
];

// ============ 大師人格資料 ============
const MASTERS = {
  o_neil: {
    emoji: '🌊',
    wineType: '動能派 · 突破獵人',
    name: '威廉·歐尼爾',
    nameEn: 'William O\'Neil',
    wineName: 'Napa Valley Cabernet Sauvignon',
    hashtags: ['#尋找增長股', '#留意突破與成交量', '#嚴守止蝕紀律'],
    nickname: '牛股捕手',
    nicknameSub: '突破行情收割機',
    nicknameEn: 'THE BREAKOUT HUNTER',
    headline: '你就是 William O\'Neil 傳人！',
    recordHighlight: '26 個月，投資戶口滾大 20 倍！',
    recordDesc: '憑強勢股策略創下個人投資戶口增長紀錄，30 歲更買入紐約證券交易所席位，其後創立 CAN SLIM 投資法，專攻市場領漲股！',
    quote: '「不買便宜，只買強勢；不猜市場，只跟隨突破。今晚只揀最有上升勢頭的一杯。」',
    ctaTitle: '即刻試一試',
    cta: '用「Footprint Chart」觀察心水股票成交情況，再用「智能訂單」set 好止蝕！',
    badge: '不追風口，只坐升浪；只跟強者同行的人',
    category: '美股 · 港股',
    tag: '#我是歐尼爾傳人',
    accent: '#4a90d9',
  },
  buffett: {
    emoji: '🍾',
    wineType: '醇香派 · 長線玩家',
    name: '巴菲特',
    nameEn: 'Warren Buffett',
    wineName: 'Gevrey-Chambertin Vieilles Vignes',
    hashtags: ['#堅守能力圈', '#研究公司點賺錢', '#耐心等待'],
    nickname: '時間的朋友',
    nicknameSub: '揸到世界盡頭的人',
    nicknameEn: 'THE LONG-TERM LEGEND',
    headline: '你就是巴菲特傳人！',
    recordHighlight: '近 60 年，靠複利滾出 5.5 萬倍！',
    recordDesc: '1965–2024 年，伯克希爾每股市值年複合增長達 19.9%，用時間寫下投資傳奇。',
    quote: '「好酒值得慢慢品，好股值得揸到老。今晚這杯，Holding Period：Forever。」',
    ctaTitle: '即刻試一試',
    cta: '用「<a class="cta-link" href="futunn://quote/concept?marketType=us">投資主題</a>」探索熟悉行業潛力股，再用「<a class="cta-link" href="futunn://url/https%3A%2F%2Fchat-ai.futunn.com%2F">牛牛 AI</a>」幫你深度拆解盈利模式！',
    badge: '連品酒都堅持長線持有。',
    category: '美股 · 港股 · ETF',
    tag: '#我是巴菲特傳人',
    accent: '#c9a96e',
  },
  lynch: {
    emoji: '🍷',
    wineType: '清新派 · 機會獵人',
    name: '彼得·林奇',
    nameEn: 'Peter Lynch',
    wineName: 'Brauneberger Juffer Sonnenuhr Riesling Spätlese',
    hashtags: ['#生活中搵靈感', '#研究企業增長', '#睇清財務數據'],
    nickname: '股市尋寶王',
    nicknameSub: '行街都識搵 Alpha 的人',
    nicknameEn: 'THE OPPORTUNITY HUNTER',
    headline: '你就是 Peter Lynch 傳人！',
    recordHighlight: '1 萬美元，滾大至 27 萬美元！',
    recordDesc: '掌舵麥哲倫基金期間，年均回報高達 29.2%，更將基金規模由 2,000 萬美元做大至 140 億美元，真正以眼光創造實力！',
    quote: '「行過超市都可以發現倍升股，飲杯酒都要研究下有咩新機會。」',
    ctaTitle: '即刻試一試',
    cta: '用「<a class="cta-link" href="futunn://quote/stockDetailV2?selectedType=financialreport&stockID=202597">可視化財務數據</a>」追蹤營收增長，再用「<a class="cta-link" href="futunn://url/https%3A%2F%2Fchat-ai.futunn.com%2F">牛牛 AI</a>」拆解背後嘅增長動力！',
    badge: '生活處處有 Alpha',
    category: '港股 · 美股 · 基金',
    tag: '#我是林奇傳人',
    accent: '#d9605f',
  },
  livermore: {
    emoji: '🧊',
    wineType: '趨勢派 · 市場狙擊手',
    name: '傑西·李佛摩',
    nameEn: 'Jesse Livermore',
    wineName: 'Chablis',
    hashtags: ['#等待趨勢', '#把握時機', '#睇錯就認錯'],
    nickname: '華爾街大淡友',
    nicknameSub: '最懂市場脾氣的人',
    nicknameEn: 'THE MARKET MASTER',
    headline: '你就是 Jesse Livermore 傳人！',
    recordHighlight: '六星期做淡，勁賺 300 萬美元！',
    recordDesc: '1907 年金融恐慌期間，精準捕捉跌勢，短短六星期靠做淡賺逾 300 萬美元。別人恐慌離場，佢卻喺危機中搵到機會！',
    quote: '「酒要慢慢品，市要慢慢看。最好的時機，往往留給最有耐性的人。」',
    ctaTitle: '即刻試一試',
    cta: '用「Volume Profile」觀察關注股票的成交密集區間，再用「智能訂單」預先 set 離場位！',
    badge: '市場越瘋狂，越清醒',
    category: '股票 · 商品 · 期貨',
    tag: '#我是李佛摩傳人',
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
  const tally = { lynch: 0, buffett: 0, o_neil: 0, livermore: 0 };
  state.answers.forEach(m => { tally[m]++; });

  // 找出最高分；平手時按 buffett > lynch > o_neil > livermore 優先序
  const order = ['buffett', 'lynch', 'o_neil', 'livermore'];
  let winner = order[0];
  order.forEach(m => {
    if (tally[m] > tally[winner]) winner = m;
  });

  const m = MASTERS[winner];
  document.getElementById('rEmoji').textContent = m.emoji;
  document.getElementById('rWineType').textContent = m.wineType;
  document.getElementById('rHeadline').textContent = m.headline;
  // hashtags 三個
  const ht = document.getElementById('rHashtags');
  ht.innerHTML = m.hashtags.map(t => `<span class="hash-tag">${t}</span>`).join('');
  document.getElementById('rNickname').textContent = m.nickname;
  document.getElementById('rNicknameSub').textContent = m.nicknameSub;
  document.getElementById('rNicknameEn').textContent = m.nicknameEn;
  document.getElementById('rWineName').textContent = '🍷 推薦酒款：' + m.wineName;
  document.getElementById('rRecordHighlight').textContent = m.recordHighlight;
  document.getElementById('rRecordDesc').textContent = m.recordDesc;
  document.getElementById('rQuote').textContent = m.quote;
  document.getElementById('rCtaTitle').textContent = m.ctaTitle;
  document.getElementById('rCta').innerHTML = m.cta;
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

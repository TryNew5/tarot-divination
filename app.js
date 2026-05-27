(function() {
  'use strict';

  // ===== 星空背景 =====
  const canvas = document.getElementById('stars');
  const ctx = canvas.getContext('2d');
  let stars = [];

  function initStars() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.floor((canvas.width * canvas.height) / 2000);
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.3,
        twinkle: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.005
      });
    }
  }

  function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.twinkle += s.speed;
      const alpha = 0.3 + Math.sin(s.twinkle) * 0.35 + 0.35;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200,190,230,${alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(drawStars);
  }

  initStars();
  drawStars();
  window.addEventListener('resize', () => { initStars(); });

  // ===== DOM引用 =====
  const $home = document.getElementById('home-screen');
  const $select = document.getElementById('select-screen');
  const $reading = document.getElementById('reading-screen');
  const $cardsContainer = document.getElementById('cards-container');
  const $readingCards = document.getElementById('reading-cards');
  const $spreadTitle = document.getElementById('spread-title');
  const $btnReveal = document.getElementById('btn-reveal');
  const $btnShuffle = document.getElementById('btn-shuffle');

  // ===== 应用状态 =====
  let state = {
    spread: null,        // 'single' | 'three' | 'celtic'
    deck: [],            // 当前排序的牌组
    drawn: [],           // 已抽取的牌 [{card, isReversed, order}] 按抽取顺序
    selectedIndices: [], // 当前页面选中的牌索引
    needed: 0            // 需要选几张
  };

  // ===== 牌阵配置 =====
  const SPREAD_CONFIG = {
    single: { name: '单张占卜', needed: 1, positions: ['命运指引'] },
    three:  { name: '三张牌阵', needed: 3, positions: ['过去', '现在', '未来'] },
    celtic: { name: '凯尔特十字', needed: 10, positions: [
      '当下核心', '阻碍或助力', '过去根源', '未来走向',
      '意识层面', '潜意识', '你的态度', '外部环境',
      '希望与恐惧', '最终结果'
    ]}
  };

  // 洗牌 (Fisher-Yates)
  function shuffleDeck() {
    const deck = TAROT_CARDS.map((c, i) => i);
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  }

  // 切换屏幕
  function showScreen(name) {
    $home.classList.remove('active');
    $select.classList.remove('active');
    $reading.classList.remove('active');
    if (name === 'home') $home.classList.add('active');
    if (name === 'select') $select.classList.add('active');
    if (name === 'reading') $reading.classList.add('active');
  }

  // ===== 首页：选择牌阵 =====
  document.querySelectorAll('.spread-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const spread = btn.dataset.spread;
      const config = SPREAD_CONFIG[spread];
      state.spread = spread;
      state.needed = config.needed;
      state.deck = shuffleDeck();
      state.drawn = [];
      state.selectedIndices = [];
      $spreadTitle.textContent = config.name;
      $btnReveal.disabled = true;
      renderSelectCards();
      showScreen('select');
    });
  });

  // ===== 选牌页：渲染牌组 =====
  function renderSelectCards() {
    const count = state.spread === 'single' ? 5 :
                 state.spread === 'three' ? 9 : 20;
    const displayCards = state.deck.slice(0, count);

    $cardsContainer.innerHTML = displayCards.map((cardIdx, displayIdx) => {
      const selected = state.selectedIndices.includes(displayIdx);
      return `
        <div class="tarot-card ${selected ? 'selected' : ''}" data-index="${displayIdx}">
          <div class="card-inner">
            <div class="card-back">
              <div class="deco-line"></div>
              <div class="deco-line"></div>
              <div class="deco-line"></div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // 绑定点击事件
    $cardsContainer.querySelectorAll('.tarot-card').forEach(cardEl => {
      cardEl.addEventListener('click', () => {
        const idx = parseInt(cardEl.dataset.index);
        const pos = state.selectedIndices.indexOf(idx);

        if (pos >= 0) {
          // 取消选中
          state.selectedIndices.splice(pos, 1);
        } else if (state.selectedIndices.length < state.needed) {
          // 添加选中
          state.selectedIndices.push(idx);
        } else {
          // 已满 → 替换掉最早的
          const removed = state.selectedIndices.shift();
          const oldEl = $cardsContainer.querySelector(`[data-index="${removed}"]`);
          if (oldEl) oldEl.classList.remove('selected');
          state.selectedIndices.push(idx);
        }

        // 同步 UI
        $cardsContainer.querySelectorAll('.tarot-card').forEach(el => {
          const i = parseInt(el.dataset.index);
          el.classList.toggle('selected', state.selectedIndices.includes(i));
        });

        $btnReveal.disabled = state.selectedIndices.length !== state.needed;
        $btnReveal.textContent = state.selectedIndices.length === state.needed ?
          '🔮 揭示命运' : `🔮 揭示命运 (${state.selectedIndices.length}/${state.needed})`;
      });
    });
  }

  // ===== 重新洗牌 =====
  $btnShuffle.addEventListener('click', () => {
    state.deck = shuffleDeck();
    state.drawn = [];
    state.selectedIndices = [];
    $btnReveal.disabled = true;
    $btnReveal.textContent = '🔮 揭示命运';
    renderSelectCards();
  });

  // ===== 揭示命运 → 进入解读页 =====
  $btnReveal.addEventListener('click', () => {
    const config = SPREAD_CONFIG[state.spread];
    // 按选中顺序抽取牌
    state.drawn = state.selectedIndices.map(orderIdx => {
      const cardIdx = state.deck[orderIdx];
      return {
        card: TAROT_CARDS[cardIdx],
        isReversed: Math.random() < 0.5,
        order: orderIdx
      };
    });
    renderReading();
    showScreen('reading');
  });

  // ===== 解读页渲染 =====
  function renderReading() {
    const config = SPREAD_CONFIG[state.spread];
    $readingCards.setAttribute('data-spread', state.spread);

    $readingCards.innerHTML = state.drawn.map((draw, i) => {
      const pos = config.positions[i] || `位置${i + 1}`;
      const card = draw.card;
      const meaning = draw.isReversed ? card.reversed : card.upright;
      const typeLabel = draw.isReversed ? '逆位' : '正位';
      const typeClass = draw.isReversed ? 'reversed' : 'upright';
      const cardFrontHTML = CardRenderer.renderCardFront(card, draw.isReversed);

      return `
        <div class="reading-card">
          <div class="reading-position">${pos}</div>
          <div class="tarot-card">
            <div class="card-inner">
              ${cardFrontHTML}
            </div>
          </div>
          <div class="reading-meaning">
            <div class="meaning-type ${typeClass}">${typeLabel} · ${card.nameZH}</div>
            <div class="meaning-text">${meaning}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  // ===== 按钮事件绑定 =====
  document.getElementById('btn-back-home').addEventListener('click', () => {
    showScreen('home');
  });

  document.getElementById('btn-new-reading').addEventListener('click', () => {
    showScreen('home');
  });

  document.getElementById('btn-back-select').addEventListener('click', () => {
    state.drawn = [];
    state.selectedIndices = [];
    $btnReveal.disabled = true;
    $btnReveal.textContent = '🔮 揭示命运';
    renderSelectCards();
    showScreen('select');
  });

  // 复制解读
  document.getElementById('btn-share').addEventListener('click', () => {
    const config = SPREAD_CONFIG[state.spread];
    const lines = ['══════ 塔罗占卜解读 ══════', ''];
    state.drawn.forEach((draw, i) => {
      const pos = config.positions[i] || `位置${i + 1}`;
      const typeLabel = draw.isReversed ? '逆位' : '正位';
      const meaning = draw.isReversed ? draw.card.reversed : draw.card.upright;
      lines.push(`【${pos}】${draw.card.nameZH} (${typeLabel})`);
      lines.push(`  ${meaning}`);
      lines.push('');
    });
    const text = lines.join('\n');
    navigator.clipboard.writeText(text).then(() => {
      const btn = document.getElementById('btn-share');
      const orig = btn.textContent;
      btn.textContent = '✅ 已复制';
      setTimeout(() => { btn.textContent = orig; }, 2000);
    }).catch(() => {
      alert('复制失败，请手动复制');
    });
  });

})();

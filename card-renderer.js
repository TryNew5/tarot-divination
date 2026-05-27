const CardRenderer = {
  // 大阿卡纳符号映射
  majorSymbols: {
    0:  '☆', // 愚者 ★
    1:  '∞', // 魔术师 ∞
    2:  '☾', // 女祭司 ☾
    3:  '♀', // 女皇 ♀
    4:  '♂', // 皇帝 ♂
    5:  '✝', // 教皇 ✝
    6:  '❤', // 恋人 ♥
    7:  '♘', // 战车 ♘
    8:  '♛', // 力量 ♛
    9:  '☉', // 隐者 ☉
    10: '⚙', // 命运之轮 ⚙
    11: '⚖', // 正义 ⚖
    12: '⇅', // 倒吊人 ⇅
    13: '✟', // 死神 ✟
    14: '♓', // 节制 ♓
    15: '♛', // 恶魔 (倒五角星用svg)
    16: '⛨', // 高塔 ⛨
    17: '★', // 星星 ★
    18: '☽', // 月亮 ☽
    19: '☀', // 太阳 ☀
    20: '♫', // 审判 ♫
    21: '◎', // 世界 ◎
  },

  // 小阿卡纳花色符号
  suitSymbols: {
    wands:     '♣', // ♣ 权杖
    cups:      '♥', // ♥ 圣杯
    swords:    '♠', // ♠ 宝剑
    pentacles: '♦', // ♦ 星币
  },

  suitColors: {
    wands:     '#f0a050',
    cups:      '#50a0f0',
    swords:    '#c0d0e0',
    pentacles: '#50c080',
  },

  suitNamesZH: {
    wands: '权杖', cups: '圣杯', swords: '宝剑', pentacles: '星币'
  },

  ranks: ['Ace','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Page','Knight','Queen','King'],
  ranksZH: ['王牌','二','三','四','五','六','七','八','九','十','侍从','骑士','皇后','国王'],

  // 生成卡面 HTML
  renderCardFront(card, isReversed) {
    const isMajor = card.type === 'major';
    const symbol = isMajor ? this.renderMajorSymbol(card.id) : this.renderMinorSymbols(card.id - 22);
    const revClass = isReversed ? ' reversed' : '';
    const revBadge = isReversed ? '<span class="reversed-badge">逆位</span>' : '';

    return `
      <div class="card-front${revClass}">
        ${revBadge}
        <div class="card-symbol">${symbol}</div>
        <div class="card-name">${card.nameZH}</div>
        <div class="card-name-en">${card.name}</div>
      </div>
    `;
  },

  // 大阿卡纳符号 (SVG装饰)
  renderMajorSymbol(id) {
    const symbols = [
      // 0: 愚者 - 星星与光芒
      `<svg viewBox="0 0 100 100"><circle cx="50" cy="42" r="8" fill="#f0d78c" opacity="0.8"/><circle cx="30" cy="30" r="2" fill="#f0d78c" opacity="0.5"/><circle cx="70" cy="25" r="2.5" fill="#f0d78c" opacity="0.6"/><circle cx="25" cy="58" r="1.8" fill="#f0d78c" opacity="0.4"/><circle cx="75" cy="55" r="2" fill="#f0d78c" opacity="0.5"/><line x1="50" y1="50" x2="30" y2="62" stroke="#f0d78c" stroke-width="1" opacity="0.4"/><line x1="50" y1="50" x2="70" y2="62" stroke="#f0d78c" stroke-width="1" opacity="0.4"/><text x="50" y="85" text-anchor="middle" fill="#a78bfa" font-size="11">新的旅程</text></svg>`,
      // 1: 魔术师 - 无限符号
      `<svg viewBox="0 0 100 100"><path d="M30 50 C30 30, 70 30, 70 50 C70 70, 30 70, 30 50" fill="none" stroke="#f0d78c" stroke-width="3"/><circle cx="50" cy="50" r="4" fill="#a78bfa"/><text x="50" y="85" text-anchor="middle" fill="#a78bfa" font-size="10">无限可能</text></svg>`,
      // 2: 女祭司 - 月亮
      `<svg viewBox="0 0 100 100"><circle cx="50" cy="40" r="20" fill="none" stroke="#a0c0ff" stroke-width="1.5"/><circle cx="42" cy="38" r="18" fill="#1c1038"/><path d="M50 20 Q65 35 50 60 Q35 35 50 20" fill="#a0c0ff" opacity="0.15"/><text x="50" y="85" text-anchor="middle" fill="#a0c0ff" font-size="10">内在智慧</text></svg>`,
      // 3: 女皇 - 金星符号♀ + 花环
      `<svg viewBox="0 0 100 100"><circle cx="50" cy="40" r="16" fill="none" stroke="#80d0a0" stroke-width="1.5"/><circle cx="50" cy="42" r="4" fill="#80d0a0"/><line x1="50" y1="58" x2="50" y2="72" stroke="#80d0a0" stroke-width="1.5"/><line x1="42" y1="66" x2="58" y2="66" stroke="#80d0a0" stroke-width="1.5"/><text x="50" y="90" text-anchor="middle" fill="#80d0a0" font-size="10">丰饶之母</text></svg>`,
      // 4: 皇帝 - 王冠
      `<svg viewBox="0 0 100 100"><polygon points="20,60 30,25 40,45 50,15 60,45 70,25 80,60" fill="none" stroke="#d4a853" stroke-width="2"/><rect x="20" y="60" width="60" height="8" rx="2" fill="none" stroke="#d4a853" stroke-width="1.5"/><text x="50" y="88" text-anchor="middle" fill="#d4a853" font-size="10">至高权威</text></svg>`,
      // 5: 教皇 - 十字架
      `<svg viewBox="0 0 100 100"><line x1="50" y1="15" x2="50" y2="65" stroke="#d4a853" stroke-width="3"/><line x1="35" y1="35" x2="65" y2="35" stroke="#d4a853" stroke-width="3"/><text x="50" y="85" text-anchor="middle" fill="#d4a853" font-size="10">精神指引</text></svg>`,
      // 6: 恋人 - 心形
      `<svg viewBox="0 0 100 100"><path d="M50 75 C20 55, 20 25, 50 40 C80 25, 80 55, 50 75Z" fill="#e07080" opacity="0.6"/><text x="50" y="92" text-anchor="middle" fill="#e07080" font-size="10">爱与抉择</text></svg>`,
      // 7: 战车 - 战车/星形
      `<svg viewBox="0 0 100 100"><polygon points="50,10 62,42 95,42 69,62 78,95 50,75 22,95 31,62 5,42 38,42" fill="none" stroke="#f0a050" stroke-width="1.5"/><text x="50" y="88" text-anchor="middle" fill="#f0a050" font-size="10">勇往直前</text></svg>`,
      // 8: 力量 - 狮子/∞
      `<svg viewBox="0 0 100 100"><path d="M30 45 C30 25, 70 25, 70 45 C70 65, 30 65, 30 45" fill="none" stroke="#f0d78c" stroke-width="2.5"/><circle cx="50" cy="45" r="5" fill="#f0d78c"/><text x="50" y="85" text-anchor="middle" fill="#f0d78c" font-size="10">以柔克刚</text></svg>`,
      // 9: 隐者 - 提灯
      `<svg viewBox="0 0 100 100"><circle cx="50" cy="38" r="9" fill="none" stroke="#a78bfa" stroke-width="1.5"/><line x1="50" y1="47" x2="50" y2="60" stroke="#a78bfa" stroke-width="1.5"/><line x1="38" y1="56" x2="62" y2="56" stroke="#a78bfa" stroke-width="1.5"/><circle cx="46" cy="36" r="2.5" fill="#f0d78c"/><text x="50" y="85" text-anchor="middle" fill="#a78bfa" font-size="10">内省之光</text></svg>`,
      // 10: 命运之轮 - 轮盘
      `<svg viewBox="0 0 100 100"><circle cx="50" cy="42" r="22" fill="none" stroke="#d4a853" stroke-width="2"/><circle cx="50" cy="42" r="4" fill="#d4a853"/><line x1="50" y1="20" x2="50" y2="64" stroke="#d4a853" stroke-width="1"/><line x1="28" y1="42" x2="72" y2="42" stroke="#d4a853" stroke-width="1"/><line x1="34" y1="26" x2="66" y2="58" stroke="#d4a853" stroke-width="0.8"/><line x1="34" y1="58" x2="66" y2="26" stroke="#d4a853" stroke-width="0.8"/><text x="50" y="88" text-anchor="middle" fill="#d4a853" font-size="10">命运转动</text></svg>`,
      // 11: 正义 - 天平
      `<svg viewBox="0 0 100 100"><line x1="50" y1="15" x2="50" y2="55" stroke="#c0d0e0" stroke-width="2"/><line x1="28" y1="42" x2="72" y2="42" stroke="#c0d0e0" stroke-width="2"/><circle cx="38" cy="32" r="6" fill="none" stroke="#c0d0e0" stroke-width="1.2"/><circle cx="62" cy="52" r="6" fill="none" stroke="#c0d0e0" stroke-width="1.2"/><text x="50" y="85" text-anchor="middle" fill="#c0d0e0" font-size="10">公平公正</text></svg>`,
      // 12: 倒吊人 - 倒挂
      `<svg viewBox="0 0 100 100"><line x1="50" y1="15" x2="50" y2="45" stroke="#a78bfa" stroke-width="2"/><line x1="35" y1="15" x2="65" y2="15" stroke="#a78bfa" stroke-width="1.5"/><circle cx="50" cy="55" r="8" fill="none" stroke="#a78bfa" stroke-width="1.5"/><line x1="50" y1="63" x2="50" y2="78" stroke="#a78bfa" stroke-width="1.5"/><line x1="38" y1="70" x2="62" y2="70" stroke="#a78bfa" stroke-width="1.5"/><text x="50" y="92" text-anchor="middle" fill="#a78bfa" font-size="10">换个视角</text></svg>`,
      // 13: 死神 - 骷髅/玫瑰
      `<svg viewBox="0 0 100 100"><rect x="30" y="22" width="40" height="45" rx="20" fill="none" stroke="#c0c0c0" stroke-width="1.5"/><circle cx="40" cy="38" r="4" fill="none" stroke="#c0c0c0" stroke-width="1"/><circle cx="60" cy="38" r="4" fill="none" stroke="#c0c0c0" stroke-width="1"/><line x1="40" y1="52" x2="60" y2="52" stroke="#c0c0c0" stroke-width="1"/><text x="50" y="85" text-anchor="middle" fill="#c0c0c0" font-size="10">转变重生</text></svg>`,
      // 14: 节制 - 调和
      `<svg viewBox="0 0 100 100"><path d="M30 55 L30 35 C30 20, 70 20, 70 35 L70 55" fill="none" stroke="#80d0d0" stroke-width="2"/><circle cx="50" cy="25" r="8" fill="none" stroke="#80d0d0" stroke-width="1.2"/><text x="50" y="85" text-anchor="middle" fill="#80d0d0" font-size="10">平衡之道</text></svg>`,
      // 15: 恶魔 - 倒五角星
      `<svg viewBox="0 0 100 100"><polygon points="50,10 62,42 95,42 69,62 78,95 50,75 22,95 31,62 5,42 38,42" fill="none" stroke="#c06060" stroke-width="2" transform="rotate(180 50 50)"/><text x="50" y="88" text-anchor="middle" fill="#c06060" font-size="10">挣脱束缚</text></svg>`,
      // 16: 高塔 - 塔楼
      `<svg viewBox="0 0 100 100"><rect x="32" y="18" width="36" height="55" fill="none" stroke="#a0a0b0" stroke-width="2"/><rect x="44" y="10" width="12" height="12" fill="none" stroke="#a0a0b0" stroke-width="1.5"/><circle cx="50" cy="42" r="3" fill="#d4a853"/><line x1="42" y1="55" x2="58" y2="55" stroke="#a0a0b0" stroke-width="1.2"/><text x="50" y="88" text-anchor="middle" fill="#a0a0b0" font-size="10">崩塌重建</text></svg>`,
      // 17: 星星 - 大星
      `<svg viewBox="0 0 100 100"><polygon points="50,8 58,35 88,35 64,53 73,80 50,64 27,80 36,53 12,35 42,35" fill="none" stroke="#80c0ff" stroke-width="2"/><circle cx="28" cy="20" r="2" fill="#80c0ff" opacity="0.6"/><circle cx="72" cy="15" r="1.5" fill="#80c0ff" opacity="0.4"/><circle cx="20" cy="50" r="2" fill="#80c0ff" opacity="0.5"/><circle cx="80" cy="45" r="1.5" fill="#80c0ff" opacity="0.4"/><text x="50" y="88" text-anchor="middle" fill="#80c0ff" font-size="10">希望之光</text></svg>`,
      // 18: 月亮 - 弯月
      `<svg viewBox="0 0 100 100"><path d="M50 18 A25 25 0 0 0 50 68 A20 20 0 0 1 50 18Z" fill="#a0c0ff" opacity="0.7"/><circle cx="38" cy="55" r="2" fill="#a0c0ff" opacity="0.5"/><circle cx="55" cy="62" r="1.5" fill="#a0c0ff" opacity="0.4"/><text x="50" y="88" text-anchor="middle" fill="#a0c0ff" font-size="10">潜意识界</text></svg>`,
      // 19: 太阳 - 太阳与光芒
      `<svg viewBox="0 0 100 100"><circle cx="50" cy="40" r="18" fill="none" stroke="#f0d060" stroke-width="2"/><line x1="50" y1="10" x2="50" y2="18" stroke="#f0d060" stroke-width="1.5"/><line x1="50" y1="62" x2="50" y2="70" stroke="#f0d060" stroke-width="1.5"/><line x1="20" y1="40" x2="28" y2="40" stroke="#f0d060" stroke-width="1.5"/><line x1="72" y1="40" x2="80" y2="40" stroke="#f0d060" stroke-width="1.5"/><line x1="29" y1="19" x2="34" y2="24" stroke="#f0d060" stroke-width="1.2"/><line x1="66" y1="56" x2="71" y2="61" stroke="#f0d060" stroke-width="1.2"/><line x1="29" y1="61" x2="34" y2="56" stroke="#f0d060" stroke-width="1.2"/><line x1="66" y1="24" x2="71" y2="19" stroke="#f0d060" stroke-width="1.2"/><text x="50" y="88" text-anchor="middle" fill="#f0d060" font-size="10">光明喜悦</text></svg>`,
      // 20: 审判 - 天使号角
      `<svg viewBox="0 0 100 100"><line x1="50" y1="15" x2="50" y2="55" stroke="#d4a853" stroke-width="2"/><line x1="35" y1="25" x2="65" y2="25" stroke="#d4a853" stroke-width="1.5"/><path d="M35 42 L40 30 L60 30 L65 42" fill="none" stroke="#d4a853" stroke-width="1.5"/><text x="50" y="85" text-anchor="middle" fill="#d4a853" font-size="10">觉醒召唤</text></svg>`,
      // 21: 世界 - 圆环
      `<svg viewBox="0 0 100 100"><circle cx="50" cy="42" r="22" fill="none" stroke="#80d0a0" stroke-width="2"/><ellipse cx="50" cy="42" rx="16" ry="22" fill="none" stroke="#80d0a0" stroke-width="1.2" transform="rotate(45 50 42)"/><text x="50" y="85" text-anchor="middle" fill="#80d0a0" font-size="10">圆满达成</text></svg>`
    ];
    return symbols[id] || symbols[0];
  },

  // 小阿卡纳符号 (显示对应数量的花色图标)
  renderMinorSymbols(offset) {
    const suitOrder = ['wands', 'cups', 'swords', 'pentacles'];
    const suitIndex = Math.floor(offset / 14);
    const rankIndex = offset % 14;
    const suit = suitOrder[suitIndex];
    const color = this.suitColors[suit];
    const suitEmoji = this.suitSymbols[suit];

    let count;
    if (rankIndex < 10) {
      count = rankIndex + 1; // Ace=1, Two=2, ... Ten=10
    } else {
      count = 1; // 宫廷牌显示1个放大符号
    }

    // 根据数量排列图标
    const rows = this.layoutSymbols(count, rankIndex >= 10);

    return `<div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
      ${rows.map(row =>
        `<div style="display:flex;gap:6px;">${row.map(() =>
          `<span style="font-size:${rankIndex >= 10 ? '2.5rem' : count > 6 ? '1.1rem' : '1.4rem'};color:${color};line-height:1;">${suitEmoji}</span>`
        ).join('')}</div>`
      ).join('')}
    </div>`;
  },

  // 排列符号布局
  layoutSymbols(count, isCourt) {
    if (isCourt || count === 1) return [['x']];
    const layouts = {
      2: [['x','x']],
      3: [['x','x','x']],
      4: [['x','x'],['x','x']],
      5: [['x','x','x'],['x','x']],
      6: [['x','x','x'],['x','x','x']],
      7: [['x','x','x','x'],['x','x','x']],
      8: [['x','x','x','x'],['x','x','x','x']],
      9: [['x','x','x'],['x','x','x'],['x','x','x']],
      10:[['x','x','x','x'],['x','x','x'],['x','x','x']],
    };
    return layouts[count] || [['x']];
  }
};

const TAROT_CARDS = [
  // ===== 大阿卡纳 (Major Arcana) - 22张 =====
  {
    id: 0, name: 'The Fool', nameZH: '愚者', type: 'major',
    upright: '新的开始、冒险、天真、自由、无限可能。你正站在人生新旅程的起点，放下恐惧，勇敢迈出第一步。',
    reversed: '鲁莽、轻率、犹豫不决、错失良机。你可能因为过度谨慎而错过机会，或因考虑不周而陷入困境。'
  },
  {
    id: 1, name: 'The Magician', nameZH: '魔术师', type: 'major',
    upright: '创造力、技能、意志力、资源齐备。你拥有实现目标所需的一切能力与资源，现在是行动的最佳时机。',
    reversed: '操纵、能力未开发、计划受阻、缺乏自信。你可能在浪费自己的天赋，或被人欺骗利用。'
  },
  {
    id: 2, name: 'The High Priestess', nameZH: '女祭司', type: 'major',
    upright: '直觉、潜意识、神秘智慧、内在认知。相信你的直觉，答案就在内心深处，静心倾听内在的声音。',
    reversed: '忽视直觉、隐藏的秘密、表面化、情感封闭。你忽略了内心的警告信号，或被隐藏的真相即将浮出水面。'
  },
  {
    id: 3, name: 'The Empress', nameZH: '女皇', type: 'major',
    upright: '丰饶、母性、创造、自然、繁荣。收获的季节即将到来，享受生活中的美好与富足，展现温柔与关怀。',
    reversed: '依赖、创造力受阻、情感贫瘠、过度保护。可能面临创作瓶颈或情感上的空虚，需要重新找回内在的力量。'
  },
  {
    id: 4, name: 'The Emperor', nameZH: '皇帝', type: 'major',
    upright: '权威、秩序、稳定、领导力、规则。建立秩序与结构，以坚定的意志掌控局面，承担责任。',
    reversed: '暴政、混乱、缺乏自律、权威滥用。权力被滥用或失控，感到无力掌控自己的生活。'
  },
  {
    id: 5, name: 'The Hierophant', nameZH: '教皇', type: 'major',
    upright: '传统、信仰、教育、精神指引、遵循规则。寻求智慧的导师或遵循既定的传统路径获得成长。',
    reversed: '挑战传统、非正统、盲目追随、教条主义。打破常规的思维方式，或受到不合理的规则束缚。'
  },
  {
    id: 6, name: 'The Lovers', nameZH: '恋人', type: 'major',
    upright: '爱情、和谐、选择、价值观一致、灵魂伴侣。一段重要的关系或人生选择摆在面前，追随内心的真实感受。',
    reversed: '分离、价值观冲突、不忠、错误选择。关系中可能出现分歧或面临道德困境，需要慎重抉择。'
  },
  {
    id: 7, name: 'The Chariot', nameZH: '战车', type: 'major',
    upright: '胜利、意志力、决心、掌控、前进。凭借坚定的意志和不懈的努力克服一切障碍，勇往直前。',
    reversed: '失控、失败、攻击性、方向迷失。可能因过于激进导致失控，或感到努力没有回报。'
  },
  {
    id: 8, name: 'Strength', nameZH: '力量', type: 'major',
    upright: '勇气、内在力量、耐心、驯服、自信。以柔克刚，用内心的力量与温和的坚持战胜困难。',
    reversed: '软弱、自我怀疑、失控、缺乏信心。感到内心力量不足，容易被情绪或外界压力击垮。'
  },
  {
    id: 9, name: 'The Hermit', nameZH: '隐者', type: 'major',
    upright: '内省、独处、智慧、指引、沉思。退一步审视自己的内心，在安静中找到答案和方向。',
    reversed: '孤独、孤立、逃避、拒绝指引。过度封闭自己，拒绝他人的帮助，感到被世界抛弃。'
  },
  {
    id: 10, name: 'Wheel of Fortune', nameZH: '命运之轮', type: 'major',
    upright: '命运转折、机遇、循环、好运降临。命运之轮正在转动，新的机遇和变化即将到来，顺势而为。',
    reversed: '厄运、失控的变化、阻力、循环停滞。可能面临不如意的变化，需要接受不可控的因素并调整心态。'
  },
  {
    id: 11, name: 'Justice', nameZH: '正义', type: 'major',
    upright: '公正、真相、因果、平衡、法律。公平的结果即将到来，为自己的行为负责，真相终会大白。',
    reversed: '不公、偏见、逃避责任、失衡。可能遭遇不公平的待遇，或需要反思自己是否逃避了应承担的责任。'
  },
  {
    id: 12, name: 'The Hanged Man', nameZH: '倒吊人', type: 'major',
    upright: '牺牲、换个角度、等待、放手、顿悟。暂时放下执着，换个视角看问题，在静止中获得新的领悟。',
    reversed: '停滞、无谓牺牲、固执、不愿放手。可能陷入僵局无法自拔，或做出不必要的牺牲。'
  },
  {
    id: 13, name: 'Death', nameZH: '死神', type: 'major',
    upright: '结束、转变、重生、放下过去。旧的事物必须终结，才能迎来新生——这是一场深刻的人生转变。',
    reversed: '抗拒改变、停滞、恐惧转变、腐朽。拒绝接受必然的改变，只会让痛苦延长，让旧的负担继续拖累你。'
  },
  {
    id: 14, name: 'Temperance', nameZH: '节制', type: 'major',
    upright: '平衡、调和、耐心、适度、融合。找到生活中的平衡点，以温和的方式处理矛盾，一切恰到好处。',
    reversed: '失衡、过度、缺乏节制、冲突。生活中某方面可能失去平衡，过度的行为导致问题。'
  },
  {
    id: 15, name: 'The Devil', nameZH: '恶魔', type: 'major',
    upright: '束缚、欲望、物质主义、执念、诱惑。你被某种欲望或执念所困，但要知道——锁链是自己可以解开的。',
    reversed: '解脱、觉醒、打破束缚、重获自由。终于看清了限制自己的枷锁，开始挣脱束缚走向光明。'
  },
  {
    id: 16, name: 'The Tower', nameZH: '高塔', type: 'major',
    upright: '突变、崩塌、启示、颠覆、重建。旧有的结构在崩塌，虽然痛苦，但破碎后才能建立更坚实的基础。',
    reversed: '避免灾难、勉强维持、恐惧改变、延迟清算。试图回避不可避免的改变，但越拖越痛苦。'
  },
  {
    id: 17, name: 'The Star', nameZH: '星星', type: 'major',
    upright: '希望、灵感、治愈、宁静、信念。在经历风暴之后，星空为你带来希望和内心的平静，相信美好的未来。',
    reversed: '绝望、缺乏信心、迷失方向、幻灭。暂时看不到希望，感到迷茫和无力，需要重新寻找内心的光亮。'
  },
  {
    id: 18, name: 'The Moon', nameZH: '月亮', type: 'major',
    upright: '幻觉、恐惧、潜意识、不确定性、梦境。前方道路朦胧不清，相信直觉的指引，小心隐藏的陷阱和欺骗。',
    reversed: '真相浮现、恐惧消散、混乱解除。迷雾正在散去，隐藏的真相即将揭晓，内心的不安逐渐平息。'
  },
  {
    id: 19, name: 'The Sun', nameZH: '太阳', type: 'major',
    upright: '快乐、成功、活力、自信、光明。阳光普照，一切充满生机和希望，享受成功和幸福的喜悦。',
    reversed: '暂时阴霾、信心不足、延迟的快乐。成功的道路上出现暂时的阻碍，但光明终究会到来。'
  },
  {
    id: 20, name: 'Judgement', nameZH: '审判', type: 'major',
    upright: '觉醒、重生、召唤、清算、释怀。听到内心的召唤，做出重要的人生决定，获得精神层面的升华。',
    reversed: '自我怀疑、逃避召唤、后悔、无法释怀。拒绝面对内心的声音，或陷入过去的遗憾无法自拔。'
  },
  {
    id: 21, name: 'The World', nameZH: '世界', type: 'major',
    upright: '完成、圆满、成就、旅程的终点、整合。一个重要的生命周期即将圆满结束，你已经完成了使命，值得庆祝。',
    reversed: '未完成、延迟、欠缺、不完整。离目标只差最后一步，需要补齐缺失的部分才能达成圆满。'
  },

  // ===== 小阿卡纳 (Minor Arcana) - 权杖 (Wands) 14张 =====
  {
    id: 22, name: 'Ace of Wands', nameZH: '权杖王牌', type: 'minor', suit: 'wands',
    upright: '新的创意、灵感迸发、激情、勇气、创业。一个充满激情的项目或创意正在萌芽，抓住这个契机勇敢行动。',
    reversed: '创意受阻、延迟开始、缺乏热情、方向错误。新计划遇到阻碍，或你还没有找到真正的热情所在。'
  },
  {
    id: 23, name: 'Two of Wands', nameZH: '权杖二', type: 'minor', suit: 'wands',
    upright: '规划、展望未来、决策、野心、探索。站在高处眺望远方，制定长远计划，准备迈向更广阔的天地。',
    reversed: '优柔寡断、计划受阻、害怕未知、缺乏远见。对未来感到迷茫，无法做出明确的决定。'
  },
  {
    id: 24, name: 'Three of Wands', nameZH: '权杖三', type: 'minor', suit: 'wands',
    upright: '扩展、远见、贸易、探索新领域、等待结果。你的计划已经开始起航，保持耐心，收获正在路上。',
    reversed: '计划受挫、视野狭窄、失望、退步。期待的结果迟迟未到，或计划遇到了意料之外的阻碍。'
  },
  {
    id: 25, name: 'Four of Wands', nameZH: '权杖四', type: 'minor', suit: 'wands',
    upright: '庆祝、和谐、回家、安定、里程碑。值得庆祝的时刻，家庭和睦，事业稳定，享受当下的美好。',
    reversed: '不稳定、家庭矛盾、延迟庆祝、缺乏归属感。原本和谐的局面出现裂痕，或庆祝活动未能如期进行。'
  },
  {
    id: 26, name: 'Five of Wands', nameZH: '权杖五', type: 'minor', suit: 'wands',
    upright: '竞争、冲突、挑战、角逐、多样性。激烈的竞争或不同意见的碰撞，正视冲突，它将激发出更好的方案。',
    reversed: '避免冲突、妥协、内耗、恶性竞争。逃避争端只会让问题积累，或陷入无意义的争吵。'
  },
  {
    id: 27, name: 'Six of Wands', nameZH: '权杖六', type: 'minor', suit: 'wands',
    upright: '胜利、认可、赞誉、自信、凯旋。你的努力得到了认可，享受胜利的荣耀和众人的赞誉。',
    reversed: '失败、傲慢、不被认可、短暂的胜利。可能遭遇挫折或威信扫地，过度的骄傲会带来问题。'
  },
  {
    id: 28, name: 'Seven of Wands', nameZH: '权杖七', type: 'minor', suit: 'wands',
    upright: '坚守、防御、勇气、坚持立场、竞争。你正站在高地捍卫自己的成果，保持坚定的信念，不要退缩。',
    reversed: '屈服、退缩、被压垮、放弃抵抗。感到无法承受压力，失去了坚持下去的勇气。'
  },
  {
    id: 29, name: 'Eight of Wands', nameZH: '权杖八', type: 'minor', suit: 'wands',
    upright: '迅速、行动、进展、旅行、消息。事情正在快速推进，好消息即将到来，一起都在加速中。',
    reversed: '延迟、停滞、混乱、错失时机。进展突然放缓，计划被推迟，需要重新审视节奏。'
  },
  {
    id: 30, name: 'Nine of Wands', nameZH: '权杖九', type: 'minor', suit: 'wands',
    upright: '坚韧、最后的坚守、毅力、经验、警惕。虽然疲惫但依然坚守阵地，你已经离胜利不远了，再坚持一下。',
    reversed: '放弃、疲惫不堪、固执、过度防御。快要撑不下去了，需要寻求帮助或重新评估策略。'
  },
  {
    id: 31, name: 'Ten of Wands', nameZH: '权杖十', type: 'minor', suit: 'wands',
    upright: '负担、责任过重、压力、努力、完成。你背负着沉重的责任，虽然艰难，但终点就在眼前。',
    reversed: '卸下重担、过度负荷、崩溃、学会拒绝。需要学会放下不必要的负担，或面临被压垮的风险。'
  },
  {
    id: 32, name: 'Page of Wands', nameZH: '权杖侍从', type: 'minor', suit: 'wands',
    upright: '探索、新消息、热情、冒险精神、学习的开始。充满好奇心，渴望探索未知领域，收到令人兴奋的消息。',
    reversed: '方向迷失、坏消息、半途而废、缺乏动力。对新鲜事物的热情转瞬即逝，很难坚持到底。'
  },
  {
    id: 33, name: 'Knight of Wands', nameZH: '权杖骑士', type: 'minor', suit: 'wands',
    upright: '行动、冒险、冲动、激情、追求。充满干劲，勇往直前，以闪电般的速度追逐目标。',
    reversed: '鲁莽、冲动、急躁、半途而废。行动过于急躁，缺乏思考，容易三分钟热度。'
  },
  {
    id: 34, name: 'Queen of Wands', nameZH: '权杖皇后', type: 'minor', suit: 'wands',
    upright: '自信、热情、魅力、独立、感染力。散发着温暖和自信的光芒，以领导魅力和热情感染周围的人。',
    reversed: '嫉妒、缺乏自信、专横、精疲力竭。热情变成了焦躁，自信变成了专横，需要找回内心的平衡。'
  },
  {
    id: 35, name: 'King of Wands', nameZH: '权杖国王', type: 'minor', suit: 'wands',
    upright: '领导力、远见、企业家精神、荣誉、魄力。成熟的领导者，以远见和魄力引领团队走向成功。',
    reversed: '专制、冲动决策、傲慢、不切实际。过于独断专行，或设定了不切实际的目标。'
  },

  // ===== 圣杯 (Cups) 14张 =====
  {
    id: 36, name: 'Ace of Cups', nameZH: '圣杯王牌', type: 'minor', suit: 'cups',
    upright: '新感情、爱、直觉、喜悦、情感丰盈。一段新的感情或情感的萌芽，心中洋溢着爱与喜悦。',
    reversed: '情感空虚、压抑、失恋、创造力枯竭。感到情感上的空虚或压抑，需要学会表达真实感受。'
  },
  {
    id: 37, name: 'Two of Cups', nameZH: '圣杯二', type: 'minor', suit: 'cups',
    upright: '伴侣、结合、平等、互相吸引、和谐。两个人之间的深度连接，无论是爱情还是友谊，都充满了相互理解和支持。',
    reversed: '分离、失衡、分手、不信任。关系中出现了裂痕，沟通不畅导致了隔阂。'
  },
  {
    id: 38, name: 'Three of Cups', nameZH: '圣杯三', type: 'minor', suit: 'cups',
    upright: '庆祝、友谊、聚会、喜悦、分享。与好友欢聚庆祝，分享生活中的快乐，享受美好的社交时光。',
    reversed: '过度放纵、孤立、八卦、友谊破裂。聚会变味或社交生活出现问题，需要警惕过度行为。'
  },
  {
    id: 39, name: 'Four of Cups', nameZH: '圣杯四', type: 'minor', suit: 'cups',
    upright: '厌倦、沉思、不满、错失机会、内省。对现状感到厌倦，沉浸在自己的思绪中，可能忽略了眼前的机遇。',
    reversed: '觉醒、新的动力、抓住机会、重新出发。从沉思中醒来，重新发现生活的热情和新的可能性。'
  },
  {
    id: 40, name: 'Five of Cups', nameZH: '圣杯五', type: 'minor', suit: 'cups',
    upright: '失落、悲伤、遗憾、聚焦损失。沉浸在失去的痛苦中，但别忘了身后还有两个完好的杯子——希望仍存。',
    reversed: '接纳、释怀、重新站立、看到希望。开始从悲伤中走出，看到仍有美好的事物值得珍惜。'
  },
  {
    id: 41, name: 'Six of Cups', nameZH: '圣杯六', type: 'minor', suit: 'cups',
    upright: '回忆、怀旧、纯真、过去的美好、给予。回忆起过去的美好时光，一份来自过去的礼物或重逢。',
    reversed: '沉溺过去、无法前行、幼稚、遗忘。活在过去中无法自拔，需要学会放下并面向未来。'
  },
  {
    id: 42, name: 'Seven of Cups', nameZH: '圣杯七', type: 'minor', suit: 'cups',
    upright: '幻想、选择、白日梦、多重可能。面对众多诱人的选择，需要脚踏实地，区分幻想与现实。',
    reversed: '清醒、决策、专注、现实。从幻想中醒来，做出务实的决定，专注于真正重要的目标。'
  },
  {
    id: 43, name: 'Eight of Cups', nameZH: '圣杯八', type: 'minor', suit: 'cups',
    upright: '离开、寻找更深层次的意义、放弃、转变。虽然不舍，但出于对更高精神追求的渴望，选择离开舒适区。',
    reversed: '徘徊、恐惧改变、勉强停留。知道应该离开却缺乏勇气，在原地徘徊消耗自己。'
  },
  {
    id: 44, name: 'Nine of Cups', nameZH: '圣杯九', type: 'minor', suit: 'cups',
    upright: '愿望成真、满足、幸福、享受。你的心愿即将或已经实现，尽情享受这份满足和成就感。',
    reversed: '不满足、贪婪、虚幻的幸福。得到的并不是你真正想要的，或满足感转瞬即逝。'
  },
  {
    id: 45, name: 'Ten of Cups', nameZH: '圣杯十', type: 'minor', suit: 'cups',
    upright: '完美家庭、幸福圆满、和谐、情感满足。最完满的情感状态——家庭和睦，爱意充盈，心想事成。',
    reversed: '家庭不和、破碎的梦、情感裂痕。理想中的幸福画面出现裂痕，家庭或情感关系需要修复。'
  },
  {
    id: 46, name: 'Page of Cups', nameZH: '圣杯侍从', type: 'minor', suit: 'cups',
    upright: '创意灵感、直觉、艺术家、新消息。灵感乍现，一份来自内心的创意或一段纯真的情感正在萌芽。',
    reversed: '情绪化、创意受阻、不成熟、幻想。过于情绪化或沉溺于不切实际的幻想，创意难以落地。'
  },
  {
    id: 47, name: 'Knight of Cups', nameZH: '圣杯骑士', type: 'minor', suit: 'cups',
    upright: '浪漫、魅力、追求理想、邀约。一位浪漫的追求者或一个令人心动的提议正向你走来。',
    reversed: '情绪泛滥、不切实际、欺骗、空头支票。甜言蜜语背后可能隐藏着不真诚，需要保持清醒的判断。'
  },
  {
    id: 48, name: 'Queen of Cups', nameZH: '圣杯皇后', type: 'minor', suit: 'cups',
    upright: '同理心、直觉力、温柔、关怀、情感智慧。以深切的同理心和直觉去关怀他人，情感上的成熟与智慧。',
    reversed: '过度情绪化、依赖、失去边界。过于沉浸在情绪中，或过度依赖他人来获取情感满足。'
  },
  {
    id: 49, name: 'King of Cups', nameZH: '圣杯国王', type: 'minor', suit: 'cups',
    upright: '情感成熟、宽容、冷静、外交。能够优雅地掌控自己的情绪，以包容和智慧处理复杂的人际关系。',
    reversed: '情绪失控、操纵、冷漠、压抑。情绪的不稳定导致失控，或滥用情感智慧操控他人。'
  },

  // ===== 宝剑 (Swords) 14张 =====
  {
    id: 50, name: 'Ace of Swords', nameZH: '宝剑王牌', type: 'minor', suit: 'swords',
    upright: '清晰的思维、真理、突破、正义、新想法。思想上的突破，清晰的认知照亮了前路，做出明智的决断。',
    reversed: '思维混乱、误解、错误决策。逻辑混乱，难以看清真相，做出的判断可能存在严重偏差。'
  },
  {
    id: 51, name: 'Two of Swords', nameZH: '宝剑二', type: 'minor', suit: 'swords',
    upright: '僵局、抉择、回避、平衡。面对两难抉择，你选择闭上眼睛不去面对，但最终还是要做出决定。',
    reversed: '无法抉择、信息过载、突破僵局。更多的信息涌入，让选择变得更加困难，但也可能带来突破。'
  },
  {
    id: 52, name: 'Three of Swords', nameZH: '宝剑三', type: 'minor', suit: 'swords',
    upright: '心碎、分离、悲伤、背叛。心灵受到伤害，你需要正视并接纳这份痛苦，它是愈合的第一步。',
    reversed: '恢复、释怀、走出悲伤。伤口正在愈合，痛苦逐渐减轻，你开始从阴影中走出。'
  },
  {
    id: 53, name: 'Four of Swords', nameZH: '宝剑四', type: 'minor', suit: 'swords',
    upright: '休息、恢复、冥想、暂停。身心俱疲，需要一段安静的时光来恢复和充电，暂时放下所有烦恼。',
    reversed: '不安、重返社会、过度休息。长期休息后需要重新投入生活，或休息被外界打断。'
  },
  {
    id: 54, name: 'Five of Swords', nameZH: '宝剑五', type: 'minor', suit: 'swords',
    upright: '冲突、背叛、胜利后的空虚。你赢得了争论却失去了友谊，思考这场胜利的真正代价。',
    reversed: '和解、放下争端、止损。从无谓的冲突中抽身，寻求和解或接受过去的损失。'
  },
  {
    id: 55, name: 'Six of Swords', nameZH: '宝剑六', type: 'minor', suit: 'swords',
    upright: '过渡、离开、向好的方向转变、疗愈。从困境中驶向平静的目的地，带着必要的行李开启疗愈之旅。',
    reversed: '无法离开、情绪包袱、困境延续。想要离开却放不下过去的负担，陷入停滞不前的状态。'
  },
  {
    id: 56, name: 'Seven of Swords', nameZH: '宝剑七', type: 'minor', suit: 'swords',
    upright: '策略、机智、隐藏、灵活应变。需要运用智慧和策略来解决问题，不是所有事情都要光明正大地硬碰硬。',
    reversed: '败露、欺骗、弄巧成拙。小聪明被识破，或自己成为被骗的对象，需要回到正道上。'
  },
  {
    id: 57, name: 'Eight of Swords', nameZH: '宝剑八', type: 'minor', suit: 'swords',
    upright: '自我设限、被困、无助感。你觉得被困住了，但束缚你的是自己的想法——换个角度看，出路就在眼前。',
    reversed: '解脱、看到出路、打破限制。突破了自我设限的思维，开始看到新的可能和自由之路。'
  },
  {
    id: 58, name: 'Nine of Swords', nameZH: '宝剑九', type: 'minor', suit: 'swords',
    upright: '焦虑、噩梦、恐惧、失眠、自责。深夜被焦虑和恐惧缠绕，你所担心的大部分事情都不会实际发生。',
    reversed: '释然、希望、噩梦结束、求助。焦虑开始缓解，学会了寻求帮助或发现恐惧被夸大了。'
  },
  {
    id: 59, name: 'Ten of Swords', nameZH: '宝剑十', type: 'minor', suit: 'swords',
    upright: '终结、谷底、背叛、彻底结束。已经跌到谷底，没有什么比现在更糟了——接下来只有上升的路。',
    reversed: '恢复、转机、从废墟中站起。最糟糕的时刻已经过去，你开始从谷底慢慢爬升，曙光在前。'
  },
  {
    id: 60, name: 'Page of Swords', nameZH: '宝剑侍从', type: 'minor', suit: 'swords',
    upright: '求知欲、警觉、新想法、沟通。充满了对知识的渴望，思维敏锐，善于观察和分析周围的一切。',
    reversed: '浮躁、流言、缺乏深度。思维跳脱但浅尝辄止，或被卷入流言蜚语的是非之中。'
  },
  {
    id: 61, name: 'Knight of Swords', nameZH: '宝剑骑士', type: 'minor', suit: 'swords',
    upright: '果断、迅速、勇敢、逻辑。以迅雷不及掩耳之势出击，思维敏捷，行动快速，毫不犹豫。',
    reversed: '冲动、鲁莽、言辞伤人。行动过快导致失误，或言语过于锋利而伤害他人。'
  },
  {
    id: 62, name: 'Queen of Swords', nameZH: '宝剑皇后', type: 'minor', suit: 'swords',
    upright: '洞察力、独立、公正、理性、经验。通过敏锐的洞察力和丰富的经验做出冷静客观的判断。',
    reversed: '冷酷、刻薄、偏见、孤僻。理性变成了冷酷，犀利的言辞变成了刻薄，需要温暖与同理心的调和。'
  },
  {
    id: 63, name: 'King of Swords', nameZH: '宝剑国王', type: 'minor', suit: 'swords',
    upright: '权威、真理、专业、纪律、公正。以理性和专业权威做出公正的判断，是思想领域的领袖。',
    reversed: '滥用权力、冷漠、不公、独裁。用逻辑和权威来压制他人，或做出不公正的判决。'
  },

  // ===== 星币 (Pentacles) 14张 =====
  {
    id: 64, name: 'Ace of Pentacles', nameZH: '星币王牌', type: 'minor', suit: 'pentacles',
    upright: '财富机遇、新事业、繁荣、稳固。一份新的财富或事业机遇正向你走来，抓住它，打下坚实的基础。',
    reversed: '错失良机、财务问题、不稳定的开始。错过了赚钱的良机，或新项目从一开始就根基不稳。'
  },
  {
    id: 65, name: 'Two of Pentacles', nameZH: '星币二', type: 'minor', suit: 'pentacles',
    upright: '平衡、适应、兼顾、灵活性。同时在处理多项事务，需要在各种责任之间找到平衡和节奏。',
    reversed: '失衡、力不从心、混乱。无法同时兼顾多个任务，感到应接不暇，需要做出取舍。'
  },
  {
    id: 66, name: 'Three of Pentacles', nameZH: '星币三', type: 'minor', suit: 'pentacles',
    upright: '团队合作、技艺、学习、建设、精益求精。在团队中发挥所长，以专业精神打造优质成果，获得认可。',
    reversed: '合作不畅、缺乏技能、质量下降。团队协作出现问题，或工作质量达不到预期标准。'
  },
  {
    id: 67, name: 'Four of Pentacles', nameZH: '星币四', type: 'minor', suit: 'pentacles',
    upright: '守财、控制、稳定、安全感、保守。紧紧抓住已有的资源不放，追求财务上的安全感，但也限制了流动。',
    reversed: '过度消费、放手、慷慨、财务损失。可能花费过多或被迫失去金钱，但也可能是在学习放手和分享。'
  },
  {
    id: 68, name: 'Five of Pentacles', nameZH: '星币五', type: 'minor', suit: 'pentacles',
    upright: '贫困、孤立、困难时期、物质匮乏。财务或精神上感到困窘和孤独，但要知道——帮助就在身边，不要羞于寻求。',
    reversed: '恢复、找到援助、转机。经济状况开始好转，或终于找到了可以依靠的帮助和支持。'
  },
  {
    id: 69, name: 'Six of Pentacles', nameZH: '星币六', type: 'minor', suit: 'pentacles',
    upright: '给予与接受、慷慨、慈善、平衡的交换。施与受的平衡——你可能在接受或提供帮助，保持感恩之心。',
    reversed: '不平等、施舍、贪婪、被利用。给予变成了施舍，或接受帮助时失去了自尊，需要注意平衡。'
  },
  {
    id: 70, name: 'Seven of Pentacles', nameZH: '星币七', type: 'minor', suit: 'pentacles',
    upright: '耐心、评估、投资回报、反思。播下的种子正在生长，耐心等待收获的季节，同时评估自己的投入是否值得。',
    reversed: '急躁、投资失败、缺乏耐心。对生长缓慢的果实感到焦虑，或之前的投入没有带来预期的回报。'
  },
  {
    id: 71, name: 'Eight of Pentacles', nameZH: '星币八', type: 'minor', suit: 'pentacles',
    upright: '勤奋、技艺、专注、重复、精进。专心致志地打磨技能，通过日复一日的努力成为行家里手。',
    reversed: '厌倦、缺乏动力、粗制滥造。对重复性工作感到无聊，产品质量下降，需要重新找回热情。'
  },
  {
    id: 72, name: 'Nine of Pentacles', nameZH: '星币九', type: 'minor', suit: 'pentacles',
    upright: '独立、富足、优雅、自给自足。享受自己努力换来的安逸和富足，在物质和精神的独立中找到满足。',
    reversed: '依赖、财务不稳定、表面风光。过度依赖他人的经济支持，或表面的奢华下隐藏着不安全感。'
  },
  {
    id: 73, name: 'Ten of Pentacles', nameZH: '星币十', type: 'minor', suit: 'pentacles',
    upright: '财富传承、家族、长期成功、稳定。长久的努力换来了丰厚的物质积累和家族的繁荣，享受天伦之乐。',
    reversed: '家族纷争、财务纠纷、失去遗产。家庭内部的财务矛盾，或长期积累的财富面临损失的风险。'
  },
  {
    id: 74, name: 'Page of Pentacles', nameZH: '星币侍从', type: 'minor', suit: 'pentacles',
    upright: '学习、务实、新机会、踏实、进步。对实用技能有强烈的学习欲望，一个新的经济或学习机会即将到来。',
    reversed: '学习障碍、浪费、不切实际。对学习或新机会缺乏坚持，拖延或浪费时间和资源。'
  },
  {
    id: 75, name: 'Knight of Pentacles', nameZH: '星币骑士', type: 'minor', suit: 'pentacles',
    upright: '勤奋、可靠、耐心、有条不紊。一步一个脚印地稳步前进，虽然缓慢但极其可靠，品质值得信赖。',
    reversed: '停滞、懒惰、死板、缺乏进步。过于墨守成规导致进展停滞，或陷入了舒适区的安逸中。'
  },
  {
    id: 76, name: 'Queen of Pentacles', nameZH: '星币皇后', type: 'minor', suit: 'pentacles',
    upright: '务实、滋养、慷慨、财富管理。既能创造财富也能享受生活，以务实的态度照顾家庭和周围的人。',
    reversed: '过度物质、疏于关怀、财务混乱。过度追求物质享受，或忽略了生活中非物质层面的滋养。'
  },
  {
    id: 77, name: 'King of Pentacles', nameZH: '星币国王', type: 'minor', suit: 'pentacles',
    upright: '财富、成就、稳定、商业头脑。通过多年的努力和商业智慧，积累了丰厚的财富和稳固的地位。',
    reversed: '贪婪、腐败、守财奴、破产。对财富的过度执着导致了道德缺失，或面临严重的财务危机。'
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = TAROT_CARDS;
}

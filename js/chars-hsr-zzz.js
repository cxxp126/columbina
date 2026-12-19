(function () {
  window.HoyoShowcase = window.HoyoShowcase || {};
  window.HoyoShowcase.CHARACTERS = window.HoyoShowcase.CHARACTERS || [];

  var FIREFLY = {
    id: 'firefly',
    game: '崩坏：星穹铁道',
    gameEn: 'Honkai: Star Rail',
    artPath: 'assets/firefly-official.webp',
    artAlt: '崩坏：星穹铁道 流萤 官方立绘',
    artLayout: 'square',
    thumbPos: '50% 42%',
    loreBackdrop: '',
    brandTitle: '流萤',
    brandSub: 'FIREFLY · SAM',
    accentDot: '#85d1c0',
    audioScale: 'firefly',

    themes: {
      primary: {
        name: '萤火梦境',
        mode: 'firefly',
        vars: {
          '--bg-deep': '#08151b',
          '--bg-mid': '#102630',
          '--bg-elevated': 'rgba(15, 36, 44, 0.64)',
          '--bg-elevated-strong': 'rgba(12, 29, 36, 0.86)',
          '--text-primary': '#f2fbf7',
          '--text-secondary': 'rgba(216, 240, 234, 0.82)',
          '--text-muted': 'rgba(164, 202, 196, 0.64)',
          '--accent': '#7ccbb9',
          '--accent-bright': '#d8f5d6',
          '--accent-soft': 'rgba(125, 209, 192, 0.20)',
          '--accent-border': 'rgba(164, 226, 204, 0.30)',
          '--accent-secondary': '#f2923d',
          '--accent-violet': '#52828f',
          '--accent-gold': '#f3e5a6',
          '--orb-top': 'rgba(133, 209, 192, 0.26)',
          '--orb-bottom': 'rgba(242, 146, 61, 0.20)',
          '--hairline': 'rgba(190, 230, 218, 0.17)',
          '--btn-text': '#08181e',
          '--header-bg': 'rgba(8, 21, 27, 0.80)',
          '--scrim-rgb': '8, 21, 27',
          '--shadow-glow': '0 24px 64px rgba(4, 12, 16, 0.66), 0 0 46px rgba(133, 209, 192, 0.14)'
        },
        canvas: {
          mote: 'rgba(207, 231, 193, ',
          accent: 'rgba(242, 146, 61, ',
          feather: 'rgba(133, 209, 192, ',
          ripple: 'rgba(133, 209, 192, '
        }
      },
      alt: {
        name: '焦土燃星',
        mode: 'firefly',
        vars: {
          '--bg-deep': '#140a08',
          '--bg-mid': '#24120e',
          '--bg-elevated': 'rgba(34, 17, 14, 0.68)',
          '--bg-elevated-strong': 'rgba(28, 14, 11, 0.88)',
          '--text-primary': '#fff4ea',
          '--text-secondary': 'rgba(245, 222, 206, 0.82)',
          '--text-muted': 'rgba(206, 172, 152, 0.64)',
          '--accent': '#f38c40',
          '--accent-bright': '#ffdf9e',
          '--accent-soft': 'rgba(243, 140, 64, 0.22)',
          '--accent-border': 'rgba(255, 186, 120, 0.34)',
          '--accent-secondary': '#75d6c2',
          '--accent-violet': '#a64d3b',
          '--accent-gold': '#ffe399',
          '--orb-top': 'rgba(243, 140, 64, 0.26)',
          '--orb-bottom': 'rgba(117, 214, 194, 0.16)',
          '--hairline': 'rgba(255, 198, 156, 0.18)',
          '--btn-text': '#1c0c06',
          '--header-bg': 'rgba(20, 10, 8, 0.82)',
          '--scrim-rgb': '20, 10, 8',
          '--shadow-glow': '0 24px 64px rgba(10, 4, 2, 0.70), 0 0 46px rgba(243, 140, 64, 0.15)'
        },
        canvas: {
          mote: 'rgba(255, 214, 136, ',
          accent: 'rgba(243, 116, 48, ',
          feather: 'rgba(255, 148, 72, ',
          ripple: 'rgba(243, 140, 64, '
        }
      }
    },

    meta: {
      cnName: '流萤',
      fullName: '流萤（装甲「萨姆」· AR-26710）',
      enName: 'FIREFLY · SAM',
      eyebrow: '崩坏：星穹铁道 · 星核猎手 · 格拉默铁骑',
      title: '飞萤入梦',
      badges: [
        { text: '★★★★★', type: 'rarity' },
        { text: '火属性 · Fire', type: 'element' },
        { text: '毁灭 · Destruction', type: 'normal' },
        { text: '星核猎手', type: 'normal' }
      ],
      tagline: '“我将……点燃星海！”',
      intro:
        '以兵器之名诞生的格拉默铁骑，身负「失熵症」的残酷宿命，却始终向往作为「流萤」度过短暂而炽热的一生。披上银色装甲「萨姆」，化作夜色中最耀眼的飞萤，在梦境与星海间寻找属于自己的明天。',
      primaryCta: '追寻萤火之梦',
      rippleCta: '点燃星海余烬',
      captionLeft: { label: 'UNIT', value: 'AR-26710 · SAM' },
      captionRight: { label: 'FIRE', value: '毁灭 · 超击破核心' },
      quickMeta: [
        { k: '所属阵营', v: '星核猎手' },
        { k: '核心定位', v: '超击破 · 植入火弱点' },
        { k: '专属光锥', v: '梦应归于何处' }
      ],
      stats: [
        { label: '代号 / 装甲', value: '流萤 · 萨姆', sub: '格拉默铁骑 · AR-26710' },
        { label: '稀有度 / 命途', value: '5★ · 毁灭', sub: '火属性超击破主C' },
        { label: '所属阵营', value: '星核猎手', sub: 'Stellaron Hunters' },
        { label: '病症宿命', value: '失熵症', sub: '在梦境中得以短暂自由' },
        { label: '核心状态', value: '火萤Ⅳ型 · 完全燃烧', sub: '高速行动 · 弱点植入' },
        { label: '个性签名', value: '“会找到的，属于我的梦……”', sub: '短暂却比星辰更耀眼' }
      ],
      designTags: ['海蓝萤裙', '银色萨姆甲', '失熵症', '完全燃烧', '橡木蛋糕卷', '点燃星海']
    },

    cvList: [
      { lang: 'zh', label: '汉语 CV', actor: '宋媛媛 / 淦子齐', title: '流萤（少女）& 萨姆（机甲）', sample: '“火萤这种生物很神奇吧？但在那之前的每一个夜晚，它们的光芒会比星星更耀眼。”', notes: '宋媛媛赋予流萤柔软清澈却藏着倔强的少女温度；淦子齐则以冷峻轰鸣的战甲声线诠释「萨姆」的压迫感。' },
      { lang: 'ja', label: '日语 CV', actor: '楠木灯 / 笠间淳', title: 'ホタル & サム', sample: '「燃え尽きるまで、この夜を照らし続ける……！海を、燃やしてみせる！」', notes: '楠木灯细腻的颤音与呼吸感极具共情力，与笠间淳沉稳爆发的机械音形成震撼反差。' },
      { lang: 'en', label: '英语 CV', actor: 'Analesa Fisher / Adin Rudd', title: 'Firefly & SAM', sample: '“I will set the seas ablaze!”', notes: '纯真愿望与决绝战意在双声线间无缝切换，成就了星铁最具辨识度的变身台词。' },
      { lang: 'ko', label: '韩语 CV', actor: '유혜지 / 장서화', title: '반디 & 샘', sample: '“비록 짧을지라도… 별보다 눈부시게 빛나고 싶어요.”', notes: '温柔细腻又不失英气，完美还原了流萤在脆弱与坚毅之间的平衡。' }
    ],

    peerQuotes: [
      { speaker: '卡芙卡', role: '星核猎手 · 成员', badge: '温柔注视', quote: '她只是想作为「流萤」活下去，而不是作为一件叫「萨姆」的兵器。如果艾利欧的剧本里有她想要的答案，她会比谁都拼命奔跑。', tag: '理解她的执念' },
      { speaker: '银狼', role: '星核猎手 · 骇客', badge: '日常评价', quote: '战场上执行焦土作战比谁都猛，结果到了匹诺康尼的街上却会认真盯着橡木蛋糕卷纠结半天……算了，也挺好的。', tag: '反差感拉满的队友' },
      { speaker: '开拓者', role: '星穹列车 · 无名客', badge: '流萤的秘密基地', quote: '在天台吹着晚风、俯瞰整座黄金的时刻的那一晚，她笑着说想留下哪怕一刻只属于自己的记忆。', tag: '比星辰更耀眼的夜晚' }
    ],

    loreSection: {
      kicker: 'II · CHRONICLE',
      title: '火萤的三个夜晚',
      subtitle: '从灰烬翻飞的格拉默苍穹，到匹诺康尼的秘密基地，一枚短暂的火光燃烧着违抗命运的全部勇气。',
      phases: [
        {
          id: 'glamoth',
          phase: '焦土',
          subtitle: '格拉默铁骑 · 兵器的诞生',
          era: '往昔之章 · 战火之茧',
          moonSvgPhase: 'crescent',
          heading: '自赤染之茧中苏醒的骑士',
          paragraphs: [
            '为了抵御遮天蔽日的虫潮，格拉默共和国制造出无数基因改造的铁骑。「AR-26710」便是其中之一——她生来只知执行命令，身穿装甲「萨姆」坠入焚毁的星海。',
            '伴随战斗而来的是无法逆转的「失熵症」。身体在一点点缓慢消散，她却在废墟与灰烬之间，第一次问出了那个问题：为什么活着？'
          ],
          details: [
            { label: '编号', value: 'AR-26710' },
            { label: '装甲', value: '萨姆（SAM）' },
            { label: '代价', value: '基因缺陷 · 失熵症' }
          ],
          motto: '“我的梦总是一片焦土……就连一株新蕊，也不曾绽放。”'
        },
        {
          id: 'penacony',
          phase: '微光',
          subtitle: '星核猎手 · 匹诺康尼的少女',
          era: '梦境之章 · 黄金的时刻',
          moonSvgPhase: 'new',
          heading: '在梦里奔跑的「流萤」',
          paragraphs: [
            '接受艾利欧的邀约加入星核猎手后，流萤追寻着违抗命运的可能。在美梦之星匹诺康尼，失熵症第一次不再束缚她的脚步——她可以吹风、吃蛋糕卷、在秘密基地与友人许下合照。',
            '即便明知梦终究会醒，她也愿意将这一夜的每一秒牢牢珍藏在心底。'
          ],
          details: [
            { label: '梦想舞台', value: '匹诺康尼 · 筑梦边境' },
            { label: '珍藏回忆', value: '流萤的秘密基地' },
            { label: '心愿', value: '以普通少女之身活着' }
          ],
          motto: '“它们或许会扑向火烛……但在那之前，光芒会比星星更耀眼。”'
        },
        {
          id: 'blaze',
          phase: '燃星',
          subtitle: '完全燃烧 · 浴火新生',
          era: '终局之章 · 绽放在明天',
          moonSvgPhase: 'full',
          heading: '点燃星海，飞向终竟的明天',
          paragraphs: [
            '面对既定的死寂与沉睡，流萤选择以最炽热的姿态迎来「第三次死亡」的考验——在浩瀚星空中展开「火萤Ⅳ型」双翼，用燃烧到极致的光焰撕裂束缚梦境的阴霾。',
            '灰烬之后，仍有新蕊悄然绽放。这一次，她终于不再是为了谁的命令而战，而是为了「流萤」自己的明天。'
          ],
          details: [
            { label: '终极形态', value: '火萤Ⅳ型 · 完全燃烧' },
            { label: '核心宣言', value: '我将，点燃星海！' },
            { label: '归宿', value: '绽放在终竟的明天' }
          ],
          motto: '“但我仍会燃烧，不断燃烧……直至灰烬，浴火新生。”'
        }
      ]
    },

    combatSection: {
      kicker: 'III · AUTHORITIES',
      title: '完全燃烧与超击破',
      subtitle: '以「完全燃烧」驱动高速再动与火弱点植入，在击破窗口内倾泻毁天灭地的超击破火力。',
      defaultTalent: 2,
      labTitle: '作战形态与输出模拟',
      labEn: 'COMBUSTION & BREAK LAB',
      coreLabel: '火',
      coreSub: '毁灭核心',
      talents: [
        {
          id: 'na',
          key: 'A',
          type: '普通攻击',
          name: '指令—闪燃推进',
          enName: 'Order: Flare Propulsion',
          icon: 'droplet',
          summary: '单体火属性伤害；进入「完全燃烧」后强化为「火萤Ⅳ型—底火斩击」，兼具回复自身生命值与削韧功能。',
          mechanics: [
            { label: '常规普攻', text: '发动闪燃推进，对指定敌方单体造成火属性伤害。' },
            { label: '强化普攻 · 底火斩击', text: '完全燃烧状态下恢复一定比例生命值，并打出高效削韧斩击。' },
            { label: '生存衔接', text: '在低压回合可借强化普攻稳住血线并调整战技点节奏。' }
          ],
          tags: ['火属性', '生命回复', '强化变身']
        },
        {
          id: 'skill',
          key: 'E',
          type: '战技',
          name: '指令—天火轰击',
          enName: 'Order: Skyfire Bomber',
          icon: 'ripple',
          summary: '消耗生命快速回复巨额能量；在「完全燃烧」状态下强化为「火萤Ⅳ型—死星过载」，为目标植入火属性弱点并造成扩散高额削韧。',
          mechanics: [
            { label: '常规战技', text: '消耗一定比例自身生命值，立刻回复大量固定能量，加速开启终结技。' },
            { label: '强化战技 · 死星过载', text: '立即为敌方单体附加火属性弱点，并对目标与相邻敌人造成恐怖扩散火伤及超高削韧。' },
            { label: '星魂质变', text: '第 1 星魂使强化战技无视 15% 防御且完全不消耗战技点！' }
          ],
          tags: ['植入火弱点', '极速充能', '扩散削韧']
        },
        {
          id: 'burst',
          key: 'Q',
          type: '终结技',
          name: '火萤Ⅳ型—完全燃烧',
          enName: 'Complete Combustion',
          icon: 'moon',
          summary: '核心变身技。立即使自身行动提前 100%，大幅提升速度与弱点击破效率，全面解放强化普攻与强化战技。',
          mechanics: [
            { label: '立即再动', text: '施放瞬间拉条 100%，毫不拖泥带水直接切入高能爆发回合。' },
            { label: '极速与破韧', text: '大幅强化速度与弱点击破效率，让敌人的白色韧性条瞬间融化。' },
            { label: '倒计时机制', text: '行动序列上出现独立燃烧倒计时，结束前可连续打出多轮死星过载。' }
          ],
          tags: ['行动提前100%', '击破效率', '双形态']
        },
        {
          id: 'passive',
          key: 'P',
          type: '天赋',
          name: '茧式源火中枢',
          enName: 'Chrysalis Core',
          icon: 'stars',
          summary: '血量越低减伤越高；低于阈值时自动回血保命，并将攻击力高效转化为击破特攻。',
          mechanics: [
            { label: '逆境减伤', text: '生命值降低时按比例提升自身减伤，面对高难强敌依旧极其顽强。' },
            { label: '紧急回生', text: '常规状态下受到致命打击或血量过低时可耗能急救（完全燃烧期间不触发）。' },
            { label: '攻击转击破', text: '高额攻击力面板会持续转化为击破特攻，让配装方向清晰纯粹。' }
          ],
          tags: ['高额减伤', '攻击转击破', '生存兜底']
        }
      ],
      reactions: [
        {
          id: 'charge',
          partner: '茧',
          name: '常规蓄势',
          enName: 'Ignition Setup',
          elements: '充能 · 控血',
          color: '#7ccbb9',
          glow: 'rgba(124, 203, 185, 0.34)',
          block1Label: '启动方式',
          block1Text: '施放常规战技「指令—天火轰击」，主动耗血换取巨额固定能量，极速填满终结技条。',
          block2Label: '天赋护航',
          block2Text: '茧式源火中枢提供高额减伤，避免控血阶段意外暴毙。',
          block3Label: '目标节奏',
          block3Text: '开局仅需一动即可完成点火，丝滑切入完全燃烧。',
          metrics: [
            { label: '启动速度', value: '★★★★★' },
            { label: '战技收益', value: '巨量充能' },
            { label: '容错率', value: '减伤保护' }
          ]
        },
        {
          id: 'combust',
          partner: '燃',
          name: '死星过载',
          enName: 'Deathstar Overload',
          elements: '火 · 弱点植入',
          color: '#f2923d',
          glow: 'rgba(242, 146, 61, 0.34)',
          block1Label: '完全燃烧核心',
          block1Text: '行动提前 100% 且速度飙升，强化战技稳定植入火弱点，无视原本属性克制。',
          block2Label: '星魂跃升',
          block2Text: '1 魂零豆消耗 + 无视 15% 防御；2 魂击杀或击破直接再获额外回合！',
          block3Label: '视觉冲击',
          block3Text: '萨姆跃迁俯冲轰击星海，海蓝萤火与熔金烈焰交织绽放。',
          metrics: [
            { label: '削韧效率', value: '★★★★★' },
            { label: '环境适配', value: '跨属性通解' },
            { label: '爆发手感', value: '极爽连动' }
          ]
        },
        {
          id: 'superbreak',
          partner: '破',
          name: '超击破',
          enName: 'Super Break',
          elements: '击破 · 扩散',
          color: '#f3e5a6',
          glow: 'rgba(243, 229, 166, 0.30)',
          block1Label: '伤害原理',
          block1Text: '敌人陷入弱点击破后，每一次强化战技都会结合削韧值与高额击破特攻打出巨量超击破真伤。',
          block2Label: '专武联动',
          block2Text: '专属光锥「梦应归于何处」提供 60% 击破特攻、24% 击破易伤与 12% 减速延长输出窗。',
          block3Label: '核心队友',
          block3Text: '搭配超击破辅助（如同谐开拓者 / 忘归人）与击破效率拐（阮·梅），伤害指数跃迁。',
          metrics: [
            { label: '对单/扩散', value: '★★★★★' },
            { label: '养成成本', value: '亲民稳定' },
            { label: '体系地位', value: '超击破标杆' }
          ]
        }
      ]
    },

    constellationSection: {
      kicker: 'IV · EIDOLONS',
      title: '星魂 · 飞萤之火',
      subtitle: '六重命途星魂记录着流萤从赤染之茧破壳而出的旅程，点击星点查看完全蜕变。',
      unitPrefix: 'E',
      levelWord: 'EIDOLON',
      shape: 'firefly',
      keyLegend: '核心质变星魂 (1 / 2 / 6)',
      stdLegend: '常规强化星魂 (3 / 4 / 5)',
      nodes: [
        { level: 1, name: '我曾安眠，赤染之茧', enName: 'In Reddened Chrysalis, I Once Rest', key: true, tag: '免豆破防', desc: '施放强化战技时无视目标 15% 防御力，且该强化战技不消耗战技点，彻底解放全队战技点循环。', x: 112, y: 148 },
        { level: 2, name: '自破碎的天空坠落', enName: 'From Shattered Sky, I Free Fall', key: true, tag: '额外回合', desc: '在「完全燃烧」状态下，使用强化普攻或强化战技消灭敌方目标或使其陷入弱点击破时，流萤立即获得 1 个额外回合！', x: 196, y: 88 },
        { level: 3, name: '沉睡在静默的星河', enName: 'Amidst Silenced Stars, I Deep Sleep', key: false, tag: '战技 +2', desc: '战技等级 +2（至多 15 级），普通攻击等级 +1（至多 10 级）。', x: 300, y: 114 },
        { level: 4, name: '我会看见，飞萤之火', enName: 'Upon Lighted Fyrefly, I Soon Gaze', key: false, tag: '效果抵抗', desc: '在「完全燃烧」状态下，流萤的效果抵抗提高 50%，大幅降低被控制打断节奏的风险。', x: 348, y: 204 },
        { level: 5, name: '自无梦的长夜亮起', enName: 'From Undreamt Night, I Thence Shine', key: false, tag: '终结技 +2', desc: '终结技等级 +2（至多 15 级），天赋等级 +2（至多 15 级）。', x: 256, y: 274 },
        { level: 6, name: '绽放在终竟的明天', enName: 'In Finalized Morrow, I Full Bloom', key: true, tag: '抗性穿透', desc: '在「完全燃烧」状态下，流萤的火属性抗性穿透提高 20%，将弱点击破效率与终极输出推向星海之巅。', x: 142, y: 256 }
      ],
      links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 4], [0, 3]]
    },

    arsenalSection: {
      kicker: 'V · LIGHT CONE & BUILD',
      title: '光锥与配装指南',
      subtitle: '专属 5★ 毁灭光锥「梦应归于何处」兼具高额击破特攻、稀有击破易伤与减速延窗。',
      weapon: {
        name: '梦应归于何处',
        enName: 'Whereabouts Should Dreams Rest',
        rarityLabel: '★★★★★',
        type: '毁灭光锥 · 专属',
        substat: '击破特攻 +60%（叠影1）',
        passiveName: '蜕变',
        passiveDesc: '使装备者的击破特攻提高 60%。当装备者对敌方目标造成击破伤害时，使目标陷入「溃决」状态：受到装备者的击破伤害提高 24%，且速度降低 12%，持续 2 回合。',
        lore: '女孩合上双眼坐在银月般的玻璃窗前，窗外萤火点点漂浮如星河。纵然梦境终将醒来，她也终于知道自己想归去的地方。',
        imagePath: 'assets/weapon-firefly.webp',
        imageAlt: '崩坏：星穹铁道 流萤 专属光锥 梦应归于何处',
        svgStyle: 'firefly',
        highlights: [
          { label: '击破特攻', value: '+60%（S1）' },
          { label: '溃决易伤', value: '击破伤 +24%' },
          { label: '行动压制', value: '目标减速 12%' }
        ]
      },
      buildGuides: [
        {
          id: 'artifacts',
          label: '遗器与词条',
          title: '速度 · 击破特攻 · 攻击力三核',
          items: [
            { slot: '隧洞遗器', value: '荡除蠹灾的铁骑（4件套）', note: '击破特攻达标后无视防御，与超击破机制天衣无缝。' },
            { slot: '位面饰品', value: '劫火莲灯铸炼宫（2件套）', note: '提供常驻速度加成，并在击中火弱点时大幅提升击破特攻。' },
            { slot: '主词条推荐', value: '攻击衣 / 速度鞋 / 攻击球 / 击破绳', note: '不吃双暴乘区！专心堆高速度与击破特攻，多余词条给攻击力%即可转化。' },
            { slot: '副词条优先级', value: '速度（卡阈值）＝ 击破特攻 ＞ 攻击力%', note: '推荐实战完全燃烧态达到高速阈值以抢占更多行动轮次。' }
          ]
        },
        {
          id: 'rotation',
          label: '配队与循环',
          title: '超击破体系黄金铁三角',
          items: [
            { slot: '超击破核心', value: '流萤 + 同谐开拓者 / 忘归人', note: '将流萤恐怖的削韧值直接转化为核弹级超击破伤害。' },
            { slot: '效率拐位', value: '阮·梅', note: '弱点击破效率 +50%、残梅绽延长敌方击破时间、抗性穿透全额契合。' },
            { slot: '生存位优选', value: '灵砂 / 加拉赫', note: '高频火属性削韧协助快速破盾，同时提供稳健治疗与产点。' },
            { slot: '输出轴节奏', value: '秘技进场 → E 充能 → Q 变身连发死星过载', note: '0 魂需合理分配全队战技点；1 魂后彻底实现丝滑自由循环。' }
          ]
        },
        {
          id: 'ascension',
          label: '抽取与养成',
          title: '星魂与光锥优先级',
          items: [
            { slot: '行迹加点', value: '终结技 ＝ 战技 ＞ 天赋 ＞ 普攻', note: '优先拉满终结技速度与破韧转化倍率，以及天赋减伤效果。' },
            { slot: '补强顺序', value: '0+0 → 1+0 → 2+0 → 2+1', note: '1 魂免豆手感质变、2 魂额外回合输出质变，对绝大多数玩家而言 2+0/2+1 已是完全体巅峰。' },
            { slot: '平替光锥', value: '记一位星神的陨落（叠影5）', note: '黑塔商店可免费兑换，提供高额攻击力叠加，是极其亲民的强力替代。' },
            { slot: '关键面板', value: '高速度 + 高击破特攻 + 适度效果抵抗', note: '4 魂可额外获 50% 抵抗，搭配灵砂/加拉赫稳如磐石。' }
          ]
        }
      ]
    },

    quotesSection: {
      kicker: 'VI · WHISPERS',
      title: '萤火寄语',
      subtitle: '在夜晚结束之前，点击任意一段心声，唤醒漂浮于星海的碧绿萤光。',
      categories: ['全部', '梦境', '星海', '日常'],
      closingLine: '“会找到的，属于我的梦……”',
      ctaText: '再次点燃萤火',
      quotes: [
        { category: '星海', title: '燃烧誓言', text: '我将……点燃星海！', sub: '终结技 · 火萤Ⅳ型' },
        { category: '梦境', title: '短暂的光芒', text: '火萤这种生物很神奇吧？它们或许会扑向火烛，或许会突然老化。但在那之前的每一个夜晚，它们的光芒会比星星更耀眼。', sub: '角色档案 · 经典自白' },
        { category: '星海', title: '浴火新生', text: '我的梦总是一片焦土……就连一株新蕊，也不曾绽放。但我仍会燃烧，不断燃烧……直至灰烬，浴火新生。', sub: '格拉默余响 · 信念宣言' },
        { category: '梦境', title: '属于我的梦', text: '你觉得萤火虫很美吗？我也许就是这样的存在吧——短暂，但想要努力发光。', sub: '黄金的时刻 · 秘密基地' },
        { category: '日常', title: '入战指令', text: '战略目标已锁定，执行焦土作战。', sub: '萨姆 · 战甲启动' },
        { category: '日常', title: '个性签名', text: '会找到的，属于我的梦……', sub: '星际短信 · 流萤' }
      ]
    }
  };

  var REMIELLE = {
    id: 'remielle',
    game: '绝区零',
    gameEn: 'Zenless Zone Zero',
    artPath: 'assets/remielle-official.webp',
    artAlt: '绝区零 蕾米埃尔 官方代理人立绘',
    artLayout: 'medium',
    thumbPos: '50% 14%',
    loreBackdrop: '',
    brandTitle: '蕾米埃尔',
    brandSub: 'REMIELLE DAN',
    accentDot: '#e691b8',
    audioScale: 'remielle',

    themes: {
      primary: {
        name: '曙色流明',
        mode: 'lumiflux',
        vars: {
          '--bg-deep': '#130e1c',
          '--bg-mid': '#211832',
          '--bg-elevated': 'rgba(32, 24, 48, 0.66)',
          '--bg-elevated-strong': 'rgba(26, 19, 40, 0.86)',
          '--text-primary': '#f7f4fa',
          '--text-secondary': 'rgba(234, 224, 242, 0.82)',
          '--text-muted': 'rgba(192, 178, 206, 0.64)',
          '--accent': '#cf9ec6',
          '--accent-bright': '#f5e8f3',
          '--accent-soft': 'rgba(207, 158, 198, 0.20)',
          '--accent-border': 'rgba(230, 178, 214, 0.34)',
          '--accent-secondary': '#e888b0',
          '--accent-violet': '#a4a0bc',
          '--accent-gold': '#edd7bc',
          '--orb-top': 'rgba(232, 136, 176, 0.24)',
          '--orb-bottom': 'rgba(164, 160, 188, 0.22)',
          '--hairline': 'rgba(226, 214, 236, 0.18)',
          '--btn-text': '#1b1024',
          '--header-bg': 'rgba(19, 14, 28, 0.80)',
          '--scrim-rgb': '19, 14, 28',
          '--shadow-glow': '0 24px 64px rgba(10, 6, 16, 0.66), 0 0 46px rgba(232, 136, 176, 0.14)'
        },
        canvas: {
          mote: 'rgba(245, 232, 243, ',
          accent: 'rgba(232, 136, 176, ',
          feather: 'rgba(237, 215, 188, ',
          ripple: 'rgba(207, 158, 198, '
        }
      },
      alt: {
        name: '虚狩极夜',
        mode: 'lumiflux',
        vars: {
          '--bg-deep': '#0a0c19',
          '--bg-mid': '#141932',
          '--bg-elevated': 'rgba(18, 24, 48, 0.68)',
          '--bg-elevated-strong': 'rgba(15, 20, 40, 0.88)',
          '--text-primary': '#f0f8fc',
          '--text-secondary': 'rgba(218, 236, 246, 0.82)',
          '--text-muted': 'rgba(166, 190, 214, 0.62)',
          '--accent': '#85d2ec',
          '--accent-bright': '#e2f7ff',
          '--accent-soft': 'rgba(133, 210, 236, 0.20)',
          '--accent-border': 'rgba(160, 224, 246, 0.34)',
          '--accent-secondary': '#e07bb0',
          '--accent-violet': '#8a82cf',
          '--accent-gold': '#f2dfc2',
          '--orb-top': 'rgba(133, 210, 236, 0.24)',
          '--orb-bottom': 'rgba(224, 123, 176, 0.20)',
          '--hairline': 'rgba(196, 228, 244, 0.17)',
          '--btn-text': '#091420',
          '--header-bg': 'rgba(10, 12, 25, 0.82)',
          '--scrim-rgb': '10, 12, 25',
          '--shadow-glow': '0 24px 64px rgba(4, 6, 16, 0.68), 0 0 46px rgba(133, 210, 236, 0.14)'
        },
        canvas: {
          mote: 'rgba(226, 247, 255, ',
          accent: 'rgba(224, 123, 176, ',
          feather: 'rgba(133, 210, 236, ',
          ripple: 'rgba(133, 210, 236, '
        }
      }
    },

    meta: {
      cnName: '蕾米埃尔',
      fullName: '蕾米埃尔·丹（Remielle Dan）',
      enName: 'REMIELLE DAN',
      eyebrow: '绝区零 · 达识结社 · 初代虚狩 · S级 流明',
      title: '空羽复归',
      badges: [
        { text: 'S 级', type: 'rarity' },
        { text: '流明 · Lumiflux', type: 'element' },
        { text: '异常 · Anomaly', type: 'normal' },
        { text: '达识结社', type: 'normal' }
      ],
      tagline: '“这么说来，我们是……『共犯』？”',
      intro:
        '隶属「达识结社」、曾任节杖军中校的羽希人初代虚狩。蕾米埃尔展开洁白的机械与羽织六翼，凭独有的「流明流变」同步二号位属性，于后台织就异化与「耀变」爆发的华丽终幕。',
      primaryCta: '启阅虚狩档案',
      rippleCta: '展开曙色羽翼',
      captionLeft: { label: 'VOID HUNTER', value: '初代虚狩 · 羽希人' },
      captionRight: { label: 'LUMIFLUX', value: '异常 · 达识结社' },
      quickMeta: [
        { k: '旧日军衔', v: '前「节杖军」中校' },
        { k: '编队法则', v: '1号位 · 属性同步2号位' },
        { k: '专属音擎', v: '空羽复归之诗' }
      ],
      stats: [
        { label: '本名', value: '蕾米埃尔·丹', sub: 'Remielle Dan' },
        { label: '稀有度 / 特性', value: 'S级 · 异常', sub: '速切爆发 / 后台协同核心' },
        { label: '属性', value: '流明（Lumiflux）', sub: '自动流变同步二号位属性' },
        { label: '阵营 / 身份', value: '达识结社 · 初代虚狩', sub: '前「节杖军」中校' },
        { label: '种族特征', value: '羽希人', sub: '粉发精灵耳 · 机械六翼' },
        { label: '专属音擎', value: '空羽复归之诗', sub: '743基础攻 · 异常增伤' }
      ],
      designTags: ['粉发精灵耳', '机械羽织六翼', '白瓷礼裙', '流明流变', '共犯调侃', '初代虚狩']
    },

    cvList: [
      { lang: 'zh', label: '汉语 CV', actor: '醋醋', title: '空羽复归 · 蕾米埃尔', sample: '“保持神秘感，是为了给下一场重逢预留余地——你难道不为此感到高兴吗？”', notes: '俏皮灵动中带有一丝旧时代传奇的优雅神秘，把调侃「共犯」时的狡黠与终结技吟唱时的庄重衔接得极妙。' },
      { lang: 'ja', label: '日语 CV', actor: '大西沙织', title: 'レミエル・ダン', sample: '「これって……『共犯』ってやつかしら？踊り相手よりずっとドキドキするわね。」', notes: '华丽而富有距离感的御姐气韵，尾音微挑间满是从容不迫的从容与危险魅力。' },
      { lang: 'en', label: '英语 CV', actor: 'Amber Lee Connors', title: 'Remielle Dan', sample: '“Pity, today’s little game of questions ends here~”', notes: '兼具戏剧张力与贵族优雅，凸显前节杖军中校与初代虚狩的强大气场。' },
      { lang: 'ko', label: '韩语 CV', actor: '蔡琳 (채림)', title: '레미엘 단', sample: '“신비로움을 간직해야 다음 재회에 여운이 남지 않겠어?”', notes: '清脆而富有层次感，将神秘微笑背后的坚定使命刻画得十分动人。' }
    ],

    peerQuotes: [
      { speaker: '旧日军事档案（残卷）', role: '新艾利都 · 遗失档案库', badge: '残缺记录', quote: '节杖军中校蕾米埃尔·丹，曾参与百年前高危空洞征讨。此后相关卷宗多有空白，唯余「初代虚狩」之名在传说中闪耀。', tag: '被迷雾遮蔽的百年前' },
      { speaker: '达识结社成员', role: '新艾利都 · 神秘结社', badge: '内部印象', quote: '她总是带着令人心跳漏拍的笑容把问题轻轻抛回来，可真当六翼张开、利刃斩落时，你才会想起她究竟是哪个时代的怪物。', tag: '优雅外表下的初代战力' },
      { speaker: '异常队战术评估', role: '绳网 · 代理人情报', badge: '实战评语', quote: '把她放进一号位简直像给整支异常队装上了万能流明插座——不管二号位是什么属性，她都能让异化与耀变无缝连发。', tag: '重塑异常体系的革新者' }
    ],

    loreSection: {
      kicker: 'II · ARCHIVE',
      title: '空羽三幕诗',
      subtitle: '自百年前的硝烟档案中走来，携失落的羽翼与真理之誓，在新艾利都的黎明下重启「缭乱终幕」。',
      phases: [
        {
          id: 'past',
          phase: '旧羽',
          subtitle: '节杖军中校 · 遗失档案',
          era: '第一幕 · 百年前的誓言',
          moonSvgPhase: 'crescent',
          heading: '空洞迷雾中的初代虚狩',
          paragraphs: [
            '作为羽希人出身的初代虚狩之一，蕾米埃尔·丹曾任「节杖军」中校，在百年前的高危空洞讨伐中写下传奇。',
            '然而随岁月流转，关于她的大量官方档案却神秘遗失，只留下零星只言片语与「斩断罪恶、劈开天空」的铮铮誓词。'
          ],
          details: [
            { label: '昔日身份', value: '节杖军中校' },
            { label: '传奇头衔', value: '初代虚狩' },
            { label: '血统', value: '羽希人' }
          ],
          motto: '“我们能斩断罪恶，我们能劈开天空。”'
        },
        {
          id: 'veil',
          phase: '迷雾',
          subtitle: '达识结社 · 优雅的共犯',
          era: '第二幕 · 重逢之前',
          moonSvgPhase: 'new',
          heading: '保留神秘感的幕后棋手',
          paragraphs: [
            '如今现身于「达识结社」的蕾米埃尔，总是笑着将自己与绳匠称作「共犯」，在三言两语间留白无限悬念。',
            '白瓷礼裙与身后精密的机械羽翼仿佛暗示着旧时代技术与优雅美学的奇妙融合——她从未停止在迷雾中寻找迈向真理的轨迹。'
          ],
          details: [
            { label: '现属组织', value: '达识结社' },
            { label: '标志外观', value: '机械六翼 · 粉发精灵耳' },
            { label: '互动风格', value: '俏皮留白 · 优雅从容' }
          ],
          motto: '“保持神秘感，是为了给下一场重逢预留余地。”'
        },
        {
          id: 'dawn',
          phase: '曙色',
          subtitle: '空羽复归 · 缭乱终幕',
          era: '第三幕 · 相变时流',
          moonSvgPhase: 'full',
          heading: '流明绽放，迈向真理',
          paragraphs: [
            '当蕾米埃尔展开流明六翼、唱响《曙色颂》，她能随搭档切换自身属性，令每一次异化反应化作璀璨的「虚耀」星辉，再以瞬间爆发的「耀变」为战场画下华美句点。',
            '昔日失落的羽翼，终究在新艾利都的黎明中再度归来。'
          ],
          details: [
            { label: '核心属性', value: '流明（Lumiflux）' },
            { label: '代表技能', value: '曙色颂 / 缭乱终幕' },
            { label: '专属音擎', value: '空羽复归之诗' }
          ],
          motto: '“我们能走出迷雾，我们能迈向真理……”'
        }
      ]
    },

    combatSection: {
      kicker: 'III · AUTHORITIES',
      title: '流明流变与耀变爆发',
      subtitle: '只需放置于队伍 1 号位即可自动同步 2 号位属性，开创「后台攒虚耀 → 速切耀变爆发」的全新异常玩法。',
      defaultTalent: 1,
      labTitle: '流明流变与异化模拟',
      labEn: 'LUMIFLUX & ANOMALY LAB',
      coreLabel: '光',
      coreSub: '流明属性',
      talents: [
        {
          id: 'na',
          key: 'A',
          type: '普通攻击',
          name: '羽刃连斩 · 耀变触发',
          enName: 'Featherblade & Flare',
          icon: 'droplet',
          summary: '轻盈迅捷的多段刺击；持有「虚曜」点数时长按普攻即可消耗点数引爆高倍率「耀变」爆发伤害。',
          mechanics: [
            { label: '优雅连段', text: '手持细刃翩然起舞，动作干脆且兼顾闪避衔接。' },
            { label: '虚曜消耗', text: '队友打满异化积累虚曜后，切回蕾米埃尔长按普攻即可瞬时倾泻爆发。' },
            { label: '精通转化', text: '耀变伤害直接享受自身高额异常精通系数放大。' }
          ],
          tags: ['细刃突刺', '耀变引爆', '速切爆发']
        },
        {
          id: 'skill',
          key: 'E',
          type: '强化特殊技',
          name: '曙色颂',
          enName: 'Ode to Dawn',
          icon: 'ripple',
          summary: '蕾米埃尔核心启动技能。释放后进入 [相变时流] 状态，提供后台协同攻击并为全队注入高额常规与异常增伤。',
          mechanics: [
            { label: '相变时流', text: '启动后即可安心切至后台，让主战异常队友持续享受后台协战火力。' },
            { label: '全队增伤', text: '显著放大队伍常规伤害与属性异常伤害乘区，兼具主C与顶级拐力。' },
            { label: '丝滑轮转', text: '极短前台占用时间，彻底盘活双异常/多异常配队节奏。' }
          ],
          tags: ['核心启动', '后台协同', '全队异常拐']
        },
        {
          id: 'burst',
          key: 'Q',
          type: '终结技',
          name: '缭乱终幕',
          enName: 'Dazzling Finale',
          icon: 'moon',
          summary: '展开流明机械六翼倾泻大范围绚烂光刃，瞬间引爆高额异化与耀变伤害，堪称华丽演出的最高潮。',
          mechanics: [
            { label: '大范围爆发', text: '覆蓋广域敌阵的华丽终幕斩击，清场与打桩效率兼具。' },
            { label: '机制联动', text: '施放时可协同消费或触发虚曜爆发，打出成吨结算数字。' },
            { label: '演出美学', text: '白羽漫天、粉金流光与机械翼喷射交织，视觉辨识度极高。' }
          ],
          tags: ['高爆发演出', '广域打击', '耀变结算']
        },
        {
          id: 'passive',
          key: 'P',
          type: '核心技',
          name: '流明流变 · 异化与虚曜',
          enName: 'Lumiflux Shifting',
          icon: 'stars',
          summary: '独一无二的队伍 1 号位同步机制：属性自动追随 2 号位，成为几乎所有异常体系的万能核心拼图。',
          mechanics: [
            { label: '1号位同步法则', text: '编队将蕾米埃尔置于 1 号位时，其「流明」属性自动同步为 2 号位队友属性。' },
            { label: '异化反应', text: '精准配合 2/3 号位队友触发独特「异化」反应，迅速积攒「虚曜」点数。' },
            { label: '攻击力门槛', text: '局外易叠满 4000 攻击力门槛（专武加持下更为轻松），最大化异常转换收益。' }
          ],
          tags: ['属性同步', '万能异常核', '虚曜体系']
        }
      ],
      reactions: [
        {
          id: 'shift',
          partner: '变',
          name: '流明流变',
          enName: 'Attribute Shift',
          elements: '1号位 → 同步2号位',
          color: '#cf9ec6',
          glow: 'rgba(207, 158, 198, 0.34)',
          block1Label: '编队法则',
          block1Text: '只要把蕾米埃尔放在队伍 1 号位，她就会自动切换为 2 号位代理人的属性，省去繁琐属性受限。',
          block2Label: '战术价值',
          block2Text: '物理、火、电、冰、以太异常队皆可轻松接入，堪称真正意义的「万能插座」。',
          block3Label: '配队建议',
          block3Text: '根据关卡弱点自由更换 2 号位主异常搭档，即可一键完成针对性构筑。',
          metrics: [
            { label: '泛用程度', value: '★★★★★' },
            { label: '编队位置', value: '锁定1号位' },
            { label: '适配属性', value: '全属性通用' }
          ]
        },
        {
          id: 'astral',
          partner: '异',
          name: '虚耀异化',
          enName: 'Anomaly Resonance',
          elements: '后台攒豆 · 精通',
          color: '#e888b0',
          glow: 'rgba(232, 136, 176, 0.34)',
          block1Label: '资源积累',
          block1Text: '处于后台协同期间，每当队友触发流明「异化」反应，便会为蕾米埃尔积攒珍贵的「虚曜」点数。',
          block2Label: '1影提速',
          block2Text: '影画 1 开局即赠 3 枚虚曜，省略前期启动步骤，直接把队伍输出轴拉满。',
          block3Label: '词条核心',
          block3Text: '异常精通直接放大异化系数，攻击力% 则同步稳步拉升基础伤害。',
          metrics: [
            { label: '启动效率', value: '1影开局爆发' },
            { label: '后台表现', value: '省心高效' },
            { label: '收益主轴', value: '精通 + 攻击' }
          ]
        },
        {
          id: 'flare',
          partner: '耀',
          name: '耀变爆发',
          enName: 'Radiant Flare',
          elements: '相变时流 · 结算',
          color: '#edd7bc',
          glow: 'rgba(237, 215, 188, 0.30)',
          block1Label: '爆发循环',
          block1Text: '攒满虚曜后切回蕾米埃尔长按普攻或开启终结技「缭乱终幕」，瞬息倾泻成吨异常爆发。',
          block2Label: '专武增益',
          block2Text: '搭配「空羽复归之诗」后，触发异化可进一步为全队提供属性异常与常规双增伤。',
          block3Label: '节奏爽感',
          block3Text: '前台短促爆发 + 后台优雅协战，宛如羽翼开合般赏心悦目。',
          metrics: [
            { label: '爆发峰值', value: '★★★★★' },
            { label: '站场占用', value: '极短速切' },
            { label: '团队增幅', value: '双乘区拐力' }
          ]
        }
      ]
    },

    constellationSection: {
      kicker: 'IV · MINDSCAPE CINEMA',
      title: '意象影画 · 空羽诗章',
      subtitle: '围绕「虚曜启动、全抗穿透与相变增幅」递进强化的六重影画（依官方已公布机制整理）。',
      unitPrefix: 'M',
      levelWord: 'MINDSCAPE',
      shape: 'seraph',
      keyLegend: '核心质变影画 (1 / 2 / 6)',
      stdLegend: '常规强化影画 (3 / 4 / 5)',
      nodes: [
        { level: 1, name: '影画 01 · 初晓虚曜', enName: 'Instant Opening Flare', key: true, tag: '开局爆发', desc: '进场直接获得 3 枚「虚曜」点数，省去前期攒豆启动步骤，开局即可直接打出耀变爆发并快速进入后台协战；同时耀变伤害附带全属性抗性穿透。', x: 108, y: 124 },
        { level: 2, name: '影画 02 · 异化共振', enName: 'Anomaly Cascade', key: true, tag: '核心质变', desc: '大幅放大「异化系数」、后台协同攻击威力与全队异常体系结算上限，「2+1」即为极具统治力的毕业配置。', x: 230, y: 78 },
        { level: 3, name: '影画 03 · 羽翼精进', enName: 'Skill Mastery I', key: false, tag: '技能等级 +2', desc: '常规强化影画：提升核心输出与特殊技等级，进一步夯实耀变基础倍率。', x: 352, y: 124 },
        { level: 4, name: '影画 04 · 时流循环', enName: 'Phase-Flow Rhythm', key: false, tag: '循环优化', desc: '优化 [相变时流] 状态下的能量与虚曜流转效率，使双异常切人爆发更加丝滑紧凑。', x: 332, y: 244 },
        { level: 5, name: '影画 05 · 终幕精进', enName: 'Skill Mastery II', key: false, tag: '技能等级 +2', desc: '常规强化影画：提升终结技「缭乱终幕」与连携技等技能等级。', x: 230, y: 274 },
        { level: 6, name: '影画 06 · 虚狩完全体', enName: 'Apex Void Hunter', key: true, tag: '巅峰爆发', desc: '彻底释放初代虚狩的完整权能，令后台协战与耀变结算爆发产生质的飞跃，成就顶级异常体系终极形态。', x: 128, y: 244 }
      ],
      links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 4], [0, 3], [2, 5]]
    },

    arsenalSection: {
      kicker: 'V · W-ENGINE & BUILD',
      title: '音擎与配装指南',
      subtitle: '专属 S 级异常音擎「空羽复归之诗」提供虚狩级 743 基础攻击力，兼顾自身爆发与全队异常增幅。',
      weapon: {
        name: '空羽复归之诗',
        enName: 'Poem of the Returning Plume',
        rarityLabel: 'S 级',
        type: '异常音擎 · 专属',
        substat: '高额攻击力%',
        passiveName: '虚狩级协同共鸣',
        passiveDesc: '拥有顶级 743 基础攻击力与百分比攻击副属性，大幅减轻驱动盘叠满局外 4000 攻击力的压力；同时提供异常精通加成以抬高异化系数与耀变倍率，并在触发异化后为全队提供属性异常增伤与常规增伤。',
        lore: '白瓷羽翼环抱着粉金流明核心，记录着那段被迷雾封存的旧日歌谣。当六翼再度张开，昔日遗落的诗章便在战场上重新响起。',
        imagePath: '',
        svgStyle: 'seraph',
        highlights: [
          { label: '基础攻击', value: '743（顶级）' },
          { label: '属性收益', value: '攻击% + 精通' },
          { label: '全队增益', value: '异常/常规双拐' }
        ]
      },
      buildGuides: [
        {
          id: 'drive',
          label: '驱动盘与词条',
          title: '攻击力 4000 门槛与异常精通双修',
          items: [
            { slot: '核心目标', value: '局外攻击力达 4000 点门槛', note: '专武「空羽复归之诗」可大幅降低攻击力词条压力，腾出空间堆高异常精通。' },
            { slot: '主词条思路', value: '精通 / 攻击力% 优先配置', note: '依据自身音擎副词条灵活配平 4、5、6 号位主属性，保证攻击达标后全力强化精通。' },
            { slot: '副词条优先级', value: '异常精通 ＞ 攻击力% ＞ 穿透/能量', note: '精通直接放大独特的「异化系数」与耀变伤害倍率。' },
            { slot: '属性适配', value: '不必强绑单一属性盘', note: '因「流明流变」会同步 2 号位属性，泛用异常/攻击组合最为省心。' }
          ]
        },
        {
          id: 'rotation',
          label: '编队与手法',
          title: '1号位锁定 · 速切协战循环',
          items: [
            { slot: '铁律站位', value: '蕾米埃尔务必放在队伍 1 号位', note: '唯有处于 1 号位才能自动同步 2 号位队友属性，激活完整流明流变体系。' },
            { slot: '启动步骤', value: '释放《曙色颂》进入 [相变时流]', note: '随后切出 2/3 号位队友触发异化反应，在后台自动累积「虚曜」点数。' },
            { slot: '爆发窗口', value: '攒满虚曜 → 切回长按普攻 / 终结技', note: '瞬间结算耀变伤害后再迅速切回后台，保持整支队伍火力无缝衔接。' },
            { slot: '适配范围', value: '几乎全系异常队伍核心组件', note: '无论是双异常爆发还是单异常辅拐，都能带来显著跃升。' }
          ]
        },
        {
          id: 'ascension',
          label: '培养建议',
          title: '影画与音擎投入参考',
          items: [
            { slot: '抽取推荐', value: '0+0 完全体 · 0+1 舒适 · 1+1 提速 · 2+1 质变', note: '0 影已完整解锁流变/异化/耀变机制；1 影开局 3 虚曜极大优化实战启动速度。' },
            { slot: '核心技能', value: '优先强化特殊技《曙色颂》与终结技', note: '保证全队增伤幅度、协同频次与终幕结算伤害。' },
            { slot: '操作体验', value: '高颜值低操作门槛', note: '无需长时间在前台硬抗伤害，适合绝大多数玩家轻松打出上限。' },
            { slot: '小提示', value: '换搭档前别忘了检查 2 号位顺序', note: '只要调整 2 号位即可瞬时切换蕾米埃尔的属性颜色！' }
          ]
        }
      ]
    },

    quotesSection: {
      kicker: 'VI · WHISPERS',
      title: '共犯低语',
      subtitle: '在迷雾与曙光之间，点击任意一张档案卡片，荡开流明六翼的粉金光涟。',
      categories: ['全部', '共犯', '誓言', '神秘'],
      closingLine: '“我们能走出迷雾，我们能迈向真理……”',
      ctaText: '再次展开六翼',
      quotes: [
        { category: '共犯', title: '心跳加速', text: '这么说来，我们是……『共犯』？这听起来要比『舞伴』更让人心跳加速呢~', sub: '档案互动 · 蕾米埃尔' },
        { category: '神秘', title: '问答游戏', text: '很可惜，今天的问答游戏就到此为止了~', sub: '角色台词 · 优雅留白' },
        { category: '神秘', title: '下一场重逢', text: '保持神秘感，是为了给下一场重逢预留余地——你难道不为此感到高兴吗？', sub: '档案互动 · 轻笑' },
        { category: '誓言', title: '劈开天空', text: '我们能斩断罪恶，我们能劈开天空。我们能走出迷雾，我们能迈向真理……', sub: '战斗信念 · 虚狩誓词' },
        { category: '共犯', title: '黎明颂歌', text: '把背后交给我，把属性交给你——这场《曙色颂》，我们来合奏吧。', sub: '流明流变 · 印象台词' },
        { category: '誓言', title: '空羽归来', text: '遗失在档案里的名字不重要，重要的是现在站在你面前的这双羽翼。', sub: '达识结社 · 初代虚狩' }
      ]
    }
  };

  window.HoyoShowcase.CHARACTERS.push(FIREFLY, REMIELLE);
})();

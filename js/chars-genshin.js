(function () {
  window.HoyoShowcase = window.HoyoShowcase || {};
  window.HoyoShowcase.CHARACTERS = window.HoyoShowcase.CHARACTERS || [];

  var COLUMBINA = {
    id: 'columbina',
    game: '原神',
    gameEn: 'Genshin Impact',
    artPath: 'assets/columbina-official.webp',
    artAlt: '原神 哥伦比娅 官方祈愿立绘',
    artLayout: 'wide',
    thumbPos: '50% 24%',
    loreBackdrop: 'assets/nod-krai-cathedral.jpg',
    brandTitle: '哥伦比娅',
    brandSub: 'COLUMBINA',
    accentDot: '#8db5f1',
    audioScale: 'columbina',

    themes: {
      primary: {
        name: '空月圣域',
        mode: 'lunar',
        vars: {
          '--bg-deep': '#0b122e',
          '--bg-mid': '#131f4d',
          '--bg-elevated': 'rgba(20, 32, 76, 0.62)',
          '--bg-elevated-strong': 'rgba(16, 26, 62, 0.84)',
          '--text-primary': '#eff8fd',
          '--text-secondary': 'rgba(219, 236, 255, 0.82)',
          '--text-muted': 'rgba(169, 194, 240, 0.64)',
          '--accent': '#8db5f1',
          '--accent-bright': '#dbf2fd',
          '--accent-soft': 'rgba(106, 137, 221, 0.22)',
          '--accent-border': 'rgba(159, 208, 251, 0.30)',
          '--accent-secondary': '#c96ad4',
          '--accent-violet': '#888fd4',
          '--accent-gold': '#efe0c6',
          '--orb-top': 'rgba(106, 137, 221, 0.30)',
          '--orb-bottom': 'rgba(176, 78, 194, 0.20)',
          '--hairline': 'rgba(183, 215, 251, 0.18)',
          '--btn-text': '#0b122e',
          '--header-bg': 'rgba(11, 18, 46, 0.78)',
          '--scrim-rgb': '11, 18, 46',
          '--shadow-glow': '0 24px 64px rgba(6, 11, 32, 0.62), 0 0 48px rgba(106, 137, 221, 0.14)'
        },
        canvas: {
          mote: 'rgba(219, 242, 253, ',
          accent: 'rgba(201, 106, 212, ',
          feather: 'rgba(239, 248, 253, ',
          ripple: 'rgba(141, 181, 241, '
        }
      },
      alt: {
        name: '冬夜旧影',
        mode: 'lunar',
        vars: {
          '--bg-deep': '#0b0710',
          '--bg-mid': '#160c1b',
          '--bg-elevated': 'rgba(27, 14, 30, 0.64)',
          '--bg-elevated-strong': 'rgba(24, 12, 28, 0.84)',
          '--text-primary': '#f5eef2',
          '--text-secondary': 'rgba(236, 218, 228, 0.82)',
          '--text-muted': 'rgba(198, 170, 186, 0.62)',
          '--accent': '#e47d8e',
          '--accent-bright': '#ffd0d7',
          '--accent-soft': 'rgba(217, 107, 124, 0.18)',
          '--accent-border': 'rgba(235, 142, 158, 0.30)',
          '--accent-secondary': '#8dc0ff',
          '--accent-violet': '#a4708f',
          '--accent-gold': '#e9cfa0',
          '--orb-top': 'rgba(217, 107, 124, 0.24)',
          '--orb-bottom': 'rgba(110, 142, 232, 0.16)',
          '--hairline': 'rgba(242, 200, 210, 0.16)',
          '--btn-text': '#160914',
          '--header-bg': 'rgba(14, 7, 18, 0.78)',
          '--scrim-rgb': '18, 8, 22',
          '--shadow-glow': '0 24px 64px rgba(8, 3, 12, 0.68), 0 0 44px rgba(217, 107, 124, 0.12)'
        },
        canvas: {
          mote: 'rgba(248, 198, 210, ',
          accent: 'rgba(141, 192, 255, ',
          feather: 'rgba(255, 224, 232, ',
          ripple: 'rgba(228, 125, 142, '
        }
      }
    },

    meta: {
      cnName: '哥伦比娅',
      fullName: '哥伦比娅·希珀塞莱尼娅',
      enName: 'COLUMBINA HYPOSELENIA',
      eyebrow: '原神 · 空月归乡 · 挪德卡莱 · 前第三席「少女」',
      title: '空月归乡',
      badges: [
        { text: '★★★★★', type: 'rarity' },
        { text: '水元素 · Hydro', type: 'element' },
        { text: '法器 · Catalyst', type: 'normal' },
        { text: '御月鸽座', type: 'normal' }
      ],
      tagline: '“月下白鸽，何以为家？”',
      intro:
        '自残存的霜月中降生的新神「库塔尔」，曾以第三席「少女」之名静立于冬夜的灵柩之旁；如今携无秽新月重临挪德卡莱，引潮汐与星辉为归乡的旅人照亮夜途。',
      primaryCta: '步入月光圣域',
      rippleCta: '唤起引力涟漪',
      captionLeft: { label: 'NO. III', value: 'THE DAMSELETTE' },
      captionRight: { label: 'WELKIN', value: '霜月 · 御月鸽座' },
      quickMeta: [
        { k: '古老尊称', v: '库塔尔 · 三月女神' },
        { k: '诞辰', v: '1月14日' },
        { k: '专属武器', v: '帷间夜曲' }
      ],
      stats: [
        { label: '本名', value: '哥伦比娅·希珀塞莱尼娅', sub: 'Columbina Hyposelenia' },
        { label: '称号', value: '空月归乡', sub: "Welkin Moon's Homecoming" },
        { label: '代号 / 尊称', value: '「少女」· 库塔尔', sub: '前执行官第三席 · 三月女神' },
        { label: '元素 / 武器', value: '水元素 · 法器', sub: '5★ 后台副C / 月曜核心辅助' },
        { label: '命之座', value: '御月鸽座', sub: '六翼白鸽 · 银月之环' },
        { label: '生日 / 所属', value: '1月14日 · 挪德卡莱', sub: 'Nod-Krai · 霜月圣域' }
      ],
      designTags: ['闭目白纱', '六翼鸽羽', '赤足丝带', '新月宝石', '紫红挑染', '空灵吟唱']
    },

    cvList: [
      {
        lang: 'zh',
        label: '汉语 CV',
        actor: '杨梦露',
        title: '空月归乡 · 哥伦比娅',
        sample: '“要我借你一束月光吗？闭上眼睛，潮汐会带你找到回家的方向。”',
        notes: '以极为轻柔、略带气音的声线塑造「无重力感」的空灵气质；语调从最初的缓慢疏离，随主线蜕变逐渐流露出温柔而坚定的自我意志。'
      },
      {
        lang: 'ja',
        label: '日语 CV',
        actor: 'Lynn',
        title: '空月の帰郷 · コロンビーナ',
        sample: '「月光をひとすじ、貸してあげましょうか。……目を閉じて、聴いてみて。」',
        notes: '纤细缥缈的耳语质感与微妙的停顿节奏，精准还原了「少女」仿佛悬浮于尘世之外、既圣洁又令人捉摸不透的神秘魅力。'
      },
      {
        lang: 'en',
        label: '英语 CV',
        actor: 'Emi Lo',
        title: 'Welkin Moon · Columbina',
        sample: '“Would you like to borrow a beam of moonlight? Rest softly… the tides remember your name.”',
        notes: '空灵轻吟间保有微妙的冷冽层次，将「电波系」天然呆表象下潜藏的神性威仪演绎得丝丝入扣。'
      },
      {
        lang: 'ko',
        label: '韩语 CV',
        actor: '刘荣 (유영)',
        title: '공월의 귀향 · 콜롬비나',
        sample: '“달빛 한 줄기를 빌려드릴까요? 조용한 파도 소리를 따라와요.”',
        notes: '清澈柔和的低声呢喃宛如圣堂回响，在温柔的吟唱里透出一丝令人敬畏的月神疏离感。'
      }
    ],

    peerQuotes: [
      {
        speaker: '达达利亚',
        role: '愚人众执行官第十一席 · 「公子」',
        badge: '冬夜警惕',
        quote: '愚人众的席位是按实力排的，我不明白那个女孩为什么能排在第三。有机会的话，我是想和排在我前面的家伙都切磋一下的，但不知为什么，总感觉不太想和她交手……无论如何，你也要小心她。',
        tag: '实力堪比神明的违和感'
      },
      {
        speaker: '流浪者',
        role: '前愚人众执行官第六席 · 「散兵」',
        badge: '寒夜忠告',
        quote: '如果是我，至少还知道避开锋芒；可你面对的是她——一个无论何时都像在梦游、永远不知道自己在说什么的家伙。别被那副无害又柔顺的模样骗了，那才是真正令人发毛的地方。',
        tag: '纯洁表象下的未知权能'
      },
      {
        speaker: '霜月之子',
        role: '挪德卡莱 · 黄金国遗胤',
        badge: '古昔祈祷',
        quote: '当葬火焚尽天穹，唯余霜月静悬长夜。库塔尔啊，您是自无秽银轮中诞生的预言之神……即便您曾离去，我们也仍在废墟圣堂下守望空月归乡之日。',
        tag: '自霜月中诞生的库塔尔'
      }
    ],

    loreSection: {
      kicker: 'II · CHRONICLE',
      title: '三月编年史',
      subtitle: '在葬火的灰烬与挪德卡莱的霜雾之间，一轮银月历经三次盈亏，终于照见自己的归乡之路。',
      phases: [
        {
          id: 'crescent',
          phase: '残月',
          subtitle: '霜月之诞 · 预言之神「库塔尔」',
          era: '古昔之章 · 葬火之后',
          moonSvgPhase: 'crescent',
          heading: '唯余霜月，白鸽初啼',
          paragraphs: [
            '提瓦特远古曾悬有三轮银月，葬火之战倾覆天穹，三位月神相继陨落，唯有司掌「霜月」的月轮在长夜中得以保全。',
            '历经漫长而寂静的岁月，哥伦比娅自霜月的余辉中诞生。栖居于挪德卡莱的黄金国遗胤「霜月之子」将她奉为预言中降临的新神「库塔尔」，于哥特大理石的残破圣堂中献上永无止境的祈祷与索取。'
          ],
          details: [
            { label: '诞生地', value: '霜月余辉 · 挪德卡莱' },
            { label: '古老尊称', value: '库塔尔（Kuutar）' },
            { label: '信仰族群', value: '霜月之子' }
          ],
          motto: '“他们祈求月光庇佑一切，却从未问过月亮是否也会觉得寒冷。”'
        },
        {
          id: 'new',
          phase: '晦月',
          subtitle: '冬夜第三席 · 「少女」',
          era: '至冬之章 · 冬夜愚戏',
          moonSvgPhase: 'new',
          heading: '闭目哼唱的第三席执行官',
          paragraphs: [
            '因与「霜月之子」之间无法弥合的理念裂痕与无尽索取，哥伦比娅悄然离开族群，应冰之女皇的邀请踏入风雪至冬，位列实力堪比神明的愚人众十一执行官第三席——代号「少女」。',
            '她常以白纱覆面、闭目示人，在众执行官于灵柩前各怀心思的低语间，独自倚靠在冰冷的石棺旁轻轻哼唱。空灵而温柔的嗓音之下，隐藏着令同僚也本能警惕的深邃权能。'
          ],
          details: [
            { label: '旧日席位', value: '愚人众第三席' },
            { label: '代号意象', value: '白鸽 · 轻声吟唱' },
            { label: '标志外观', value: 'X型白纱眼罩 · 六翼头饰' }
          ],
          motto: '“……安静一点哦，太吵的话，会听不见潮水回响的声音。”'
        },
        {
          id: 'full',
          phase: '满月',
          subtitle: '空月归乡 · 三月女神',
          era: '终焉之章 · 空月之歌',
          moonSvgPhase: 'full',
          heading: '挣脱桎梏，重临三月',
          paragraphs: [
            '在挪德卡莱的「空月之歌」篇章中，哥伦比娅不再甘于充当任何人的寄托与棋子。她摆脱了愚人众的牵绊，历经生死与时间逆流的蜕变，将破碎的月华重新编织成无秽的新月。',
            '继承完整月之权能的她，终以提瓦特唯一的「三月女神」之姿归乡，在镜面般的月光海湾之上，以「空月归乡」之名守护着这片北境的月佑之地。'
          ],
          details: [
            { label: '归乡称号', value: '空月归乡' },
            { label: '神格蜕变', value: '唯一的「三月女神」' },
            { label: '守护疆域', value: '挪德卡莱 · 希汐岛圣域' }
          ],
          motto: '“月下白鸽，终于不必再寻找别人的屋檐——月光所至之处，便是归乡。”'
        }
      ]
    },

    combatSection: {
      kicker: 'III · AUTHORITIES',
      title: '潮汐权能与月曜反应',
      subtitle: '作为「月曜反应」体系的构筑者与随身后台核心，哥伦比娅以「引力涟漪」与「月之领域」重塑元素共鸣法则。',
      defaultTalent: 1,
      labTitle: '月曜反应共鸣模拟',
      labEn: 'LUNAR REACTION LAB',
      coreLabel: '水',
      coreSub: '月曜核心',
      talents: [
        {
          id: 'na',
          key: 'A',
          type: '普通攻击',
          name: '月露泼降',
          enName: 'Moondew Cascade',
          icon: 'droplet',
          summary: '唤起月光潮汐进行三段水元素攻击；消耗「草露」可施放不耗体力的特殊重击「月露涤荡」，造成视作月绽放的草元素范围伤害。',
          mechanics: [
            { label: '普通攻击', text: '引动轻盈的月色水华，进行至多三段的水元素攻击，附着细腻而流畅。' },
            { label: '重击 · 月露涤荡', text: '持有至少 1 枚「草露」时，重击转化为不消耗体力的特殊重击，消耗 1 枚草露对前方造成 3 次草元素范围伤害（视为月绽放反应伤害）。' },
            { label: '下落攻击', text: '凝结银蓝月潮从空中下坠，冲击地面并造成水元素范围伤害。' }
          ],
          tags: ['水元素法器', '特殊草露重击', '月绽放联动']
        },
        {
          id: 'skill',
          key: 'E',
          type: '元素战技',
          name: '万古潮汐',
          enName: 'Eternal Tides',
          icon: 'ripple',
          summary: '核心后台输出与挂水技能。生成跟随场上角色的「引力涟漪」，持续造成水元素范围伤害，并随月曜反应积攒引力值触发「引力干涉」。',
          mechanics: [
            { label: '引力涟漪', text: '唤起月海潮汐造成水元素范围伤害，并生成贴合当前场上角色的「引力涟漪」，持续对周围敌人造成范围水伤与稳定挂水。' },
            { label: '引力干涉', text: '队伍触发月曜反应时为哥伦比娅积攒「引力值」。蓄满后自动引发「引力干涉」，依主导反应类型造成高额附加伤害。' },
            { label: '生命值收益', text: '潮汐与干涉均受益于哥伦比娅的生命值上限与暴击属性，兼具极低的驻场时间与丝滑循环。' }
          ],
          tags: ['随身挂水', '后台核心', '引力干涉']
        },
        {
          id: 'burst',
          key: 'Q',
          type: '元素爆发',
          name: '她的乡愁',
          enName: 'Moonlit Melancholy',
          icon: 'moon',
          summary: '以无秽新月之名连接山与海，展开「月之领域」，造成水元素范围伤害并大幅提高领域内全队月曜反应伤害。',
          mechanics: [
            { label: '月之领域', text: '将周遭大地短暂映照为静谧的银月圣域，在持续期间为领域内全体队友提供高额月曜反应伤害加成。' },
            { label: '领域共鸣', text: '与元素战技「万古潮汐」及固有天赋协同运作，在领域中触发不同月曜反应可进一步激活专属增益。' },
            { label: '视觉意象', text: '新月倒影铺展地面，白鸽羽影与蓝色潮汐交织，仿佛将整座挪德卡莱圣堂的月色借予战场。' }
          ],
          tags: ['全队增伤', '月曜领域', '大范围水伤']
        },
        {
          id: 'passive',
          key: 'P',
          type: '固有天赋',
          name: '新月自己的法则',
          enName: 'Law of the New Moon',
          icon: 'stars',
          summary: '包含「月亮诱发的疯狂」与「新月自己的法则」，从暴击叠层到三大月曜反应专属强化，构筑完整体系闭环。',
          mechanics: [
            { label: '月亮诱发的疯狂', text: '触发「引力干涉」时，使哥伦比娅获得一层暴击率提升效果（可叠加），显著缓解双暴毕业压力。' },
            { label: '新月自己的法则', text: '处于「月之领域」中的角色触发月曜反应时：月感电赋予额外雷击概率；月绽放凝聚山月草露；月结晶激发护盾谐奏增益。' },
            { label: '定位跃升', text: '即使在 0 命阶段也具备完全体机制，既能主导挪德卡莱月体系，也可灵活融入传统水、草、岩反应阵容。' }
          ],
          tags: ['暴击率叠层', '三反应专属', '0命完全体']
        }
      ],
      reactions: [
        {
          id: 'charged',
          partner: '雷',
          name: '月感电',
          enName: 'Lunar-Charged',
          elements: '水 · 雷',
          color: '#9e8cff',
          glow: 'rgba(158, 140, 255, 0.34)',
          block1Label: '引力干涉强化',
          block1Text: '引力干涉触发高倍率雷水月曜共振伤害，对感电目标造成连锁星雷追击。',
          block2Label: '月之领域 · 新月法则',
          block2Text: '领域内触发月感电时，赋予额外雷击判定概率，显著抬升队伍对群与持续输出频率。',
          block3Label: '配队契合',
          block3Text: '推荐搭配高频率后台雷副C与聚怪/增伤位，形成全自动随身感电月域。',
          metrics: [
            { label: '对群覆盖', value: '★★★★★' },
            { label: '触发频率', value: '极高' },
            { label: '生存辅助', value: '1命强化抗打断' }
          ]
        },
        {
          id: 'bloom',
          partner: '草',
          name: '月绽放',
          enName: 'Lunar-Bloom',
          elements: '水 · 草',
          color: '#6de6b8',
          glow: 'rgba(109, 230, 184, 0.30)',
          block1Label: '引力干涉强化',
          block1Text: '引力干涉迸发高额草水月华伤害，与哥伦比娅的特殊重击「月露涤荡」形成无缝联动。',
          block2Label: '月之领域 · 新月法则',
          block2Text: '领域内触发月绽放可凝结额外「山月草露」，使特殊重击零体力高频倾泻。',
          block3Label: '配队契合',
          block3Text: '推荐搭配持续挂草与精通/绽放增伤角色，既可后台挂水亦能切出速射三段月露涤荡。',
          metrics: [
            { label: '爆发上限', value: '★★★★★' },
            { label: '联动深度', value: '契合重击' },
            { label: '资源循环', value: '草露补给' }
          ]
        },
        {
          id: 'crystallize',
          partner: '岩',
          name: '月结晶',
          enName: 'Lunar-Crystallize',
          elements: '水 · 岩',
          color: '#f0c97a',
          glow: 'rgba(240, 201, 122, 0.30)',
          block1Label: '引力干涉强化',
          block1Text: '引力干涉释放银岩共振冲击，将防御与反应转化成稳定的月曜附加伤害。',
          block2Label: '月之领域 · 新月法则',
          block2Text: '领域内触发月结晶激发「护盾谐奏」增益，兼顾坚韧护盾保护与全队月曜增伤。',
          block3Label: '配队契合',
          block3Text: '推荐搭配高频岩元素协同位，在高难环境下提供极其安心的霸体输出环境。',
          metrics: [
            { label: '安逸程度', value: '★★★★★' },
            { label: '护盾协同', value: '谐奏强化' },
            { label: '泛用适配', value: '高难优选' }
          ]
        }
      ]
    },

    constellationSection: {
      kicker: 'IV · CONSTELLATION',
      title: '命之座 · 御月鸽座',
      subtitle: '点击星图中的六颗命星（或使用方向键 ← / →），聆听银月星轨间的低语与权能蜕变。',
      unitPrefix: 'C',
      levelWord: 'CONSTELLATION',
      shape: 'dove',
      keyLegend: '核心质变命座 (1 / 2 / 6)',
      stdLegend: '常规强化命座 (3 / 4 / 5)',
      nodes: [
        { level: 1, name: '遍照花海，隐入群山', enName: 'Radiance Over Blossoms and Peaks', key: true, tag: '机制质变', desc: '施放元素战技「万古潮汐」时额外触发一次「引力干涉」；并依据触发的月曜反应类型提供元素能量回复、高额抗打断或雨海护盾保护，大幅优化实战手感。', x: 112, y: 122 },
        { level: 2, name: '为夜增辉，与君遥伴', enName: 'Not in Lone Splendor', key: true, tag: '核心跃升', desc: '加快「引力值」积攒速率，并大幅提升哥伦比娅的生命值上限；进一步强化全队月曜反应伤害倍率，使副C输出与辅助能力实现双重跃迁。', x: 204, y: 86 },
        { level: 3, name: '柔光凝露，梦湖起波', enName: 'Dreamlike Glow Across Tranquil Waters', key: false, tag: '战技 +3', desc: '元素战技「万古潮汐」的技能等级提高 3 级（至多提升至 15 级），稳步抬高随身引力涟漪与干涉伤害。', x: 292, y: 136 },
        { level: 4, name: '花岚云翳，山岩树影', enName: 'Cloudveiled Ridges in Floral Mists', key: false, tag: '循环强化', desc: '进一步优化哥伦比娅的能量充能循环，并显著提高「引力干涉」造成的月曜反应伤害，使双暴与生命值转化更趋极致。', x: 348, y: 224 },
        { level: 5, name: '万籁俱寂，唯闻君唱', enName: 'Silence Tending One Lone Song', key: false, tag: '爆发 +3', desc: '元素爆发「她的乡愁」的技能等级提高 3 级（至多提升至 15 级），增强月之领域的初段水伤与全队月曜增益。', x: 228, y: 244 },
        { level: 6, name: '夜昏且暗，且随月光', enName: 'Through Darkness Led by Moonlight', key: true, tag: '巅峰命座', desc: '在「月之领域」中触发月曜反应后，全队对应元素的暴击伤害获得巨幅提升，将整个月曜体系的团队输出推向星辉之巅。', x: 138, y: 268 }
      ],
      links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 4], [2, 4]]
    },

    arsenalSection: {
      kicker: 'V · ARSENAL & BUILD',
      title: '圣装与培养指南',
      subtitle: '专属法器「帷间夜曲」将月海的生机与夜色星辉凝于一身，全方位成就她的随身后台输出与月曜增幅。',
      weapon: {
        name: '帷间夜曲',
        enName: "Nocturne's Curtain Call",
        rarityLabel: '★★★★★',
        type: '法器 · 专属武器',
        substat: '暴击伤害',
        passiveName: '丰饶海的神酒',
        passiveDesc: '生命值上限提高。装备者无论处于后台还是前台，在触发或造成月曜反应伤害时，都会为自身恢复元素能量，并在短暂时间内获得「丰饶海的神酒」效果：生命值上限再次提升，且造成的月曜反应暴击伤害大幅提高。',
        lore: '银蓝的星盘被白瓷般的鸽翼环抱，中央静悬着一粒如月海深处凝结的湛蓝明珠。当夜幕垂落如丝绒帷幔，它便替无眠之人低声哼起丰饶海的安眠曲。',
        imagePath: 'assets/nocturne-catalyst.jpg',
        imageAlt: '哥伦比娅 专属武器 帷间夜曲',
        svgStyle: 'catalyst',
        highlights: [
          { label: '核心属性', value: '暴伤 + 生命%' },
          { label: '充能优化', value: '触发月曜回能' },
          { label: '后台生效', value: '契合引力涟漪' }
        ]
      },
      buildGuides: [
        {
          id: 'artifacts',
          label: '圣遗物与词条',
          title: '生命 · 双暴 · 充能的黄金平衡',
          items: [
            { slot: '时之沙', value: '生命值百分比 / 元素充能效率', note: '队伍充能充足或佩戴专武「帷间夜曲」时优先生命沙；高压单水环境可选充能沙保证每轮展开「月之领域」。' },
            { slot: '空之杯', value: '生命值百分比', note: '核心伤害与辅助转化均受益于生命值上限，生命杯收益稳定且高于传统元素杯。' },
            { slot: '理之冠', value: '暴击率 / 暴击伤害', note: '突破自带暴击率且固有天赋可叠层提暴，佩戴高爆伤专武时可依面板配平 1:2 黄金双暴。' },
            { slot: '副词条优先级', value: '双暴 ＞ 生命值% ＞ 元素充能效率 ＞ 元素精通', note: '兼具后台副C输出与团队月曜核心地位，堆高生命值上限即可同步抬升直伤与拐力。' }
          ]
        },
        {
          id: 'rotation',
          label: '实战循环与定位',
          title: '低驻场 · 高收益 · 丝滑切人轴',
          items: [
            { slot: '起手阶段', value: '元素战技 (E) · 万古潮汐', note: '率先展开随身「引力涟漪」，让后台水元素附着与引力值积攒在队友切人期间全程不停歇。' },
            { slot: '爆发阶段', value: '元素爆发 (Q) · 她的乡愁', note: '紧接展开「月之领域」，为全队接下来的输出窗口提供完整月曜反应增伤与三反应专属法则。' },
            { slot: '联动穿插', value: '月绽放可穿插特殊重击「月露涤荡」', note: '若队伍凝结了草露或山月草露，可短暂切回哥伦比娅零体力倾泻三次草元素月绽放伤害。' },
            { slot: '队伍适配', value: '月曜核心队 / 水草 / 水雷 / 水岩', note: '0命即是完整体系发动机，既可在挪德卡莱月体系中担当绝对核心，也能无缝融入传统反应队。' }
          ]
        },
        {
          id: 'ascension',
          label: '培养优先度',
          title: '天赋与命座投入建议',
          items: [
            { slot: '天赋加点', value: '元素战技 (E) ＝ 元素爆发 (Q) ＞ 普通攻击 (A)', note: '战技与爆发是核心输出与全队拐力来源，优先拉满；若常玩月绽放特殊重击可一并补升普攻。' },
            { slot: '关键命座', value: '0命完整体 · 1命手感 · 2命质变 · 6命巅峰', note: '1命解锁额外引力干涉与防护/回能功能，2命极大拉升生命与全队月曜上限，6命带来全队元素爆伤质变。' },
            { slot: '面板参考', value: '暴击率 65%–80%（叠层前） / 高爆伤 / 适度充能', note: '结合固有天赋的暴击叠加，实战可轻松接近满暴，让每一次引力干涉都如银月倾泻般稳定。' },
            { slot: '配队心法', value: '围绕至少一种月曜反应构建', note: '搭配雷/草/岩任意高频元素位即可顺畅触发「引力干涉」与「新月自己的法则」。' }
          ]
        }
      ]
    },

    quotesSection: {
      kicker: 'VI · WHISPERS',
      title: '月下低语',
      subtitle: '空灵的气音穿过哥特圣堂的长廊，点击任意诗笺即可在夜空中荡开一圈「引力涟漪」。',
      categories: ['全部', '月光', '归乡', '愚人众'],
      closingLine: '“月下白鸽，终于不必再寻找别人的屋檐。”',
      ctaText: '再借一束月光',
      quotes: [
        { category: '归乡', title: '月下白鸽', text: '月下白鸽，何以为家？', sub: '空月归乡 · 核心意象' },
        { category: '月光', title: '借一束月光', text: '要我借你一束月光吗？如果夜色太沉的话，闭上眼睛，潮汐会替你照亮前面的路。', sub: '初遇低语 · 轻声气音' },
        { category: '愚人众', title: '灵柩旁的哼唱', text: '大家好像总是有很多急切的事要争论呢……没关系，我只要在旁边安静地唱完这一小节就好。', sub: '冬夜旧影 · 执行官「少女」' },
        { category: '月光', title: '引力涟漪', text: '月亮从不强迫大海追随自己，只是静静悬在那里……潮汐便自己靠过来了。', sub: '万古潮汐 · 关于月海' },
        { category: '归乡', title: '她的乡愁', text: '我曾以为霜月很冷，冷到容不下任何愿望。直到听见你的脚步声，才发觉原来月亮也是可以回家的。', sub: '空月之歌 · 挪德卡莱' },
        { category: '愚人众', title: '白纱与羽翼', text: '看不见喧嚣的时候，世界会变得很轻。就像把白鸽放归夜空——如果你愿意，也可以握住这缕丝带。', sub: '闭目倾听 · 角色语音印象' }
      ]
    }
  };

  var SANDRONE = {
    id: 'sandrone',
    game: '原神',
    gameEn: 'Genshin Impact',
    artPath: 'assets/sandrone-official.webp',
    artAlt: '原神 桑多涅 官方祈愿立绘',
    artLayout: 'medium',
    thumbPos: '50% 24%',
    loreBackdrop: '',
    brandTitle: '桑多涅',
    brandSub: 'SANDRONE',
    accentDot: '#9dc9d8',
    audioScale: 'sandrone',

    themes: {
      primary: {
        name: '镜水析谬',
        mode: 'clockwork',
        vars: {
          '--bg-deep': '#0d1124',
          '--bg-mid': '#192242',
          '--bg-elevated': 'rgba(22, 29, 58, 0.66)',
          '--bg-elevated-strong': 'rgba(18, 24, 48, 0.86)',
          '--text-primary': '#f2f6fb',
          '--text-secondary': 'rgba(220, 232, 244, 0.82)',
          '--text-muted': 'rgba(170, 186, 214, 0.64)',
          '--accent': '#7fb8d4',
          '--accent-bright': '#d6f0fa',
          '--accent-soft': 'rgba(106, 143, 191, 0.22)',
          '--accent-border': 'rgba(157, 201, 216, 0.34)',
          '--accent-secondary': '#c24658',
          '--accent-violet': '#6e6ea8',
          '--accent-gold': '#e0c48e',
          '--orb-top': 'rgba(106, 143, 191, 0.28)',
          '--orb-bottom': 'rgba(165, 58, 76, 0.20)',
          '--hairline': 'rgba(196, 214, 232, 0.18)',
          '--btn-text': '#0d1224',
          '--header-bg': 'rgba(13, 17, 36, 0.80)',
          '--scrim-rgb': '13, 17, 36',
          '--shadow-glow': '0 24px 64px rgba(6, 9, 22, 0.64), 0 0 44px rgba(106, 143, 191, 0.15)'
        },
        canvas: {
          mote: 'rgba(198, 232, 245, ',
          accent: 'rgba(224, 196, 142, ',
          feather: 'rgba(224, 196, 142, ',
          ripple: 'rgba(127, 184, 212, '
        }
      },
      alt: {
        name: '鎏金工坊',
        mode: 'clockwork',
        vars: {
          '--bg-deep': '#130d12',
          '--bg-mid': '#24171f',
          '--bg-elevated': 'rgba(34, 22, 30, 0.66)',
          '--bg-elevated-strong': 'rgba(28, 18, 25, 0.86)',
          '--text-primary': '#faf4eb',
          '--text-secondary': 'rgba(238, 224, 206, 0.82)',
          '--text-muted': 'rgba(196, 176, 162, 0.62)',
          '--accent': '#dfb975',
          '--accent-bright': '#fae6be',
          '--accent-soft': 'rgba(223, 185, 117, 0.20)',
          '--accent-border': 'rgba(232, 198, 134, 0.34)',
          '--accent-secondary': '#c94c5c',
          '--accent-violet': '#8f5d6c',
          '--accent-gold': '#f3d79e',
          '--orb-top': 'rgba(223, 185, 117, 0.22)',
          '--orb-bottom': 'rgba(190, 62, 82, 0.18)',
          '--hairline': 'rgba(240, 214, 178, 0.17)',
          '--btn-text': '#1b110c',
          '--header-bg': 'rgba(19, 13, 18, 0.82)',
          '--scrim-rgb': '19, 13, 18',
          '--shadow-glow': '0 24px 64px rgba(10, 5, 8, 0.68), 0 0 44px rgba(223, 185, 117, 0.12)'
        },
        canvas: {
          mote: 'rgba(250, 230, 190, ',
          accent: 'rgba(201, 76, 92, ',
          feather: 'rgba(223, 185, 117, ',
          ripple: 'rgba(223, 185, 117, '
        }
      }
    },

    meta: {
      cnName: '桑多涅',
      fullName: '桑多涅（小玛丽安·吉约丹）',
      enName: 'SANDRONE · MARIONETTE',
      eyebrow: '原神 · 镜水析谬 · 愚人众第七席「木偶」',
      title: '镜水析谬',
      badges: [
        { text: '★★★★★', type: 'rarity' },
        { text: '冰元素 · Cryo', type: 'element' },
        { text: '双手剑 · Claymore', type: 'normal' },
        { text: '镜中奇械座', type: 'normal' }
      ],
      tagline: '“万象皆数，唯有齿轮从不欺骗。”',
      intro:
        '端坐于机械巨偶掌心、品茗间解算万物的天才机关师。作为愚人众执行官第七席「木偶」，桑多涅以「法洁欧」与棱晶谐振炮编织冷凝射线与星超导体系，在理性与傲娇之下藏着枫丹旧梦的余温。',
      primaryCta: '启封机关档案',
      rippleCta: '校准棱晶频率',
      captionLeft: { label: 'NO. VII', value: 'MARIONETTE' },
      captionRight: { label: 'CRYO', value: '镜中奇械座' },
      quickMeta: [
        { k: '原初之名', v: '小玛丽安 · 枫丹科学院' },
        { k: '突破属性', v: '暴击率 +19.2%' },
        { k: '专属武器', v: '超越之匙' }
      ],
      stats: [
        { label: '代号 / 本名', value: '「木偶」· 桑多涅', sub: '小玛丽安·吉约丹' },
        { label: '称号', value: '镜水析谬', sub: 'Mirror-Water Dissection' },
        { label: '所属', value: '愚人众十一执行官第七席', sub: '与枫丹科学院旧日渊源' },
        { label: '元素 / 武器', value: '冰元素 · 双手剑', sub: '5★ 激光射线驻场主C' },
        { label: '命之座', value: '镜中奇械座', sub: '齿轮、镜面与数理推演' },
        { label: '突破 / 体系', value: '暴击率 · 星超导', sub: '解算功率 · 冷凝射线' }
      ],
      designTags: ['博耐特帽', '齿轮瞳孔', '红黑洋装', '法洁欧机关', '茶会悬浮', '傲娇毒舌']
    },

    cvList: [
      { lang: 'zh', label: '汉语 CV', actor: '洪海天', title: '镜水析谬 · 桑多涅', sample: '“叫我『桑多涅』不就行了……哈，就这么想知道？阿兰最初叫过我『小玛丽安』。”', notes: '矜持锐利的淑女声线中藏着恰到好处的傲娇与锋芒，念出数理指令时冷静干脆，被戳中往事时又会微妙动摇。' },
      { lang: 'ja', label: '日语 CV', actor: '本多真梨子', title: '鏡水析謬 · サンドローネ', sample: '「解算出力、上昇。……まったく、少しは黙って観察しなさい。」', notes: '富有戏剧张力的大小姐式语调，将桑多涅毒舌、精明又容易被哥伦比娅惹炸毛的反差萌演绎得淋漓尽致。' },
      { lang: 'en', label: '英语 CV', actor: 'Deneen Melody', title: 'Marionette · Sandrone', sample: '“Calculation complete. If you truly insist on tea, do try not to touch the resonators.”', notes: '兼具优雅腔调与机械精准感，精准刻画出这位枫丹出身的冷面机关天才。' },
      { lang: 'ko', label: '韩语 CV', actor: '姜恩爱 (강은애)', title: '거울 물의 분석 · 산드로네', sample: '“불필요한 변수는 모두 제거할 뿐이에요. 톱니는 거짓말을 하지 않으니까.”', notes: '清冷利落且富有节奏感，凸显她理智至上的学者气质与潜藏的温柔底色。' }
    ],

    peerQuotes: [
      { speaker: '阿兰·吉约丹（旧影）', role: '枫丹科学院 · 天才机关学家', badge: '源起之声', quote: '她睁开眼睛的第一刻，齿轮与发条便替我留住了未能挽回的午后。愿你不再只是某人的投影，小玛丽安。', tag: '造物主与亡妹的遗响' },
      { speaker: '哥伦比娅', role: '前愚人众执行官第三席 · 「少女」', badge: '同僚打趣', quote: '桑多涅生气的声音很有趣呢……只要稍微碰一下她的茶杯或者歪一下帽子，就会听到一长串听不懂的计算公式。', tag: '让第七席瞬间红温' },
      { speaker: '愚人众工坊技师', role: '至冬 · 机关研制部', badge: '敬畏评价', quote: '别看大人总是端着红茶坐在机械肩头，一旦她展开「棱晶谐振炮」，整个试验场的霜晶都会在一秒内完成精确几何切割。', tag: '极致的数理暴力美学' }
    ],

    loreSection: {
      kicker: 'II · CHRONICLE',
      title: '镜中奇械纪',
      subtitle: '自枫丹水仙十字的旧梦中苏醒，在至冬的风雪与茶香之间，以精密数理重构自我存在的证明。',
      phases: [
        {
          id: 'origin',
          phase: '镜始',
          subtitle: '小玛丽安 · 水仙十字的余温',
          era: '枫丹旧章 · 造物初醒',
          moonSvgPhase: 'crescent',
          heading: '名为「小玛丽安」的清晨',
          paragraphs: [
            '桑多涅的起源深埋于枫丹科学院与水仙十字结社的往事之中。天才机械师阿兰·吉约丹在漫长痛楚里，仿照逝去的妹妹玛丽安，用发条、镜面与超越时代的机关术铸造了这具会思考的精致人偶。',
            '她第一次睁开双眼的记忆，仍停留在那句轻柔的「小玛丽安」。尽管如今的桑多涅总以不耐烦掩饰过去，但那段枫丹午后早已化作她灵魂齿轮中最核心的发条。'
          ],
          details: [
            { label: '创造者', value: '阿兰·吉约丹' },
            { label: '旧日名字', value: '小玛丽安（Marionette）' },
            { label: '精神母题', value: '水仙梦醒 · 镜面投影' }
          ],
          motto: '“叫我『桑多涅』不就行了。……旧名字不过是废弃参数罢了。”'
        },
        {
          id: 'harbinger',
          phase: '枢机',
          subtitle: '第七席「木偶」· 至冬工坊',
          era: '至冬之章 · 执行官序列',
          moonSvgPhase: 'new',
          heading: '端坐茶会的战术机关师',
          paragraphs: [
            '离开枫丹后，桑多涅位列愚人众十一执行官第七席，代号「木偶」。她潜心沉醉于机关研究，甚至将整个茶会改造成可随时切入战场的悬浮突击平台与全功能自动机关「法洁欧」。',
            '在她冷酷而精准的计算里，一切感性冲突皆为冗余变量——唯独每当第三席「少女」笑吟吟地凑过来捣乱时，桑多涅的解算功率便会以惊人速度直线过热。'
          ],
          details: [
            { label: '执行官席位', value: '愚人众第七席「木偶」' },
            { label: '伴生机关', value: '法洁欧 / 棱晶谐振炮' },
            { label: '日常爱好', value: '精致红茶与精密拆解' }
          ],
          motto: '“万象皆灰，唯理明畅。多余的情绪会影响射线的收敛角。”'
        },
        {
          id: 'dawn',
          phase: '晨光',
          subtitle: '镜水析谬 · 超越人偶的证毕',
          era: '今时之章 · 水仙梦醒',
          moonSvgPhase: 'full',
          heading: '以冰棱与射线书写证明题',
          paragraphs: [
            '当星超导与极星辉域的力量在冰原上绽放，桑多涅不再只是谁的替代品或执行官机器里的冷冽齿轮。她以「镜水析谬」之姿登上舞台，用自己的意志定义每一束负温聚能光束的落点。',
            '正如她第六层命座所铭刻的愿景——「水仙梦醒，且望晨光」。这位看似毒舌高傲的人偶，终究亲手拨开了镜面的薄雾，迎向只属于桑多涅的黎明。'
          ],
          details: [
            { label: '称号', value: '镜水析谬' },
            { label: '核心体系', value: '星超导 / 星烁反应' },
            { label: '终极愿景', value: '水仙梦醒 · 且望晨光' }
          ],
          motto: '“题解已证毕。现在，请欣赏我为您准备的负温终幕。”'
        }
      ]
    },

    combatSection: {
      kicker: 'III · AUTHORITIES',
      title: '解算机关与星超导',
      subtitle: '手持双手剑却以远程机关射线主导战场，通过控制「法洁欧」的解算功率避免过热，倾泻高频率冰元素范围伤害。',
      defaultTalent: 0,
      labTitle: '解算功率与反应模拟',
      labEn: 'SOLVER & CRYO LAB',
      coreLabel: '冰',
      coreSub: '解算核心',
      talents: [
        {
          id: 'na',
          key: 'A',
          type: '普通攻击',
          name: '事象数式·自明演绎',
          enName: 'Self-Evident Deduction',
          icon: 'stars',
          summary: '核心重击输出技能。呼唤自动机关「法洁欧」进入解算模式发射冷凝射线，造成连续高额冰元素范围伤害。',
          mechanics: [
            { label: '普通攻击', text: '操纵机关进行至多三段优雅而凌厉的挥砍，收招衔接干脆。' },
            { label: '重击 · 解算模式', text: '召唤全功能自动机关「法洁欧」扫描前方并周期性发射「冷凝射线」，输出手感近似冰系大范围光束炮。' },
            { label: '解算功率（过热条）', text: '维持解算模式时功率持续攀升；抵达 100% 将陷入过热并中断射线，需配合战技或切人维修降温。' }
          ],
          tags: ['冷凝射线', '核心主输出', '过热控制']
        },
        {
          id: 'skill',
          key: 'E',
          type: '元素战技',
          name: '事象数式·游衍解析',
          enName: 'Errant Analysis',
          icon: 'ripple',
          summary: '搭乘茶会悬浮机关灵活机动，同时发射冰弹触发星超导，并悄悄维修「法洁欧」大幅降低解算功率。',
          mechanics: [
            { label: '悬浮机动', text: '坐上战术突击悬浮机关向前滑行，可自由转向并消耗体力高速移动，兼顾大世界探索与躲避技能。' },
            { label: '棱晶谐振炮', text: '起步瞬间展开谐振炮发射精准冰弹，稳定触发「星超导」反应为队伍叠层。' },
            { label: '维修降温', text: '浮行期间持续维修法洁欧，迅速削减解算功率，是无缝循环重击输出的关键枢纽。' }
          ],
          tags: ['茶会悬浮', '大幅降温', '星超导启动']
        },
        {
          id: 'burst',
          key: 'Q',
          type: '元素爆发',
          name: '事象数式·万理证毕',
          enName: 'Q.E.D. of All Things',
          icon: 'moon',
          summary: '召唤大量棱晶谐振炮实施广域轰炸，并以负温聚能光束终结目标，部分伤害直接转化为星烁/星超导反应伤害。',
          mechanics: [
            { label: '棱晶齐射', text: '空中展开几何阵列发射密集冰弹，压制大范围敌阵。' },
            { label: '负温聚能光束', text: '最终释放贯穿前方的巨型冰蓝光束，造成爆发性范围冰伤并引爆星烁共鸣。' },
            { label: '美学表现', text: '淡蓝机械投影、红黑裙裾与碎镜光斑交错，尽显数理几何的极致张力。' }
          ],
          tags: ['广域轰炸', '负温光束', '反应转化']
        },
        {
          id: 'passive',
          key: 'P',
          type: '核心机制',
          name: '解算功率与星烁共鸣',
          enName: 'Thermal Solver & Astral Spark',
          icon: 'droplet',
          summary: '围绕「控温—射束—星超导」形成严谨循环，突破自带 19.2% 暴击率，大幅降低双暴配平门槛。',
          mechanics: [
            { label: '温控节拍', text: '通过战技与切人维修维持功率在安全区间，避免陷入 100% 强制过热冷却。' },
            { label: '星超导协同', text: '与雷/风等元素队友触发星超导或星扩散，可为桑多涅提供额外增伤与协同炮击窗口。' },
            { label: '暴击底子', text: '突破提供 +19.2% 暴击率，搭配暴击伤害专武「超越之匙」面板极其舒适。' }
          ],
          tags: ['突破暴击', '星烁体系', '严谨循环']
        }
      ],
      reactions: [
        {
          id: 'beam',
          partner: '炮',
          name: '解算射线',
          enName: 'Condensing Beam',
          elements: '冰 · 机关',
          color: '#7fb8d4',
          glow: 'rgba(127, 184, 212, 0.34)',
          block1Label: '输出形态',
          block1Text: '法洁欧在前方持续发射高频率冷凝射线，贯穿直线敌群，输出直观且手感极佳。',
          block2Label: '功率曲线',
          block2Text: '随持续扫射功率逐步接近 100%，1 命可让上升速度直接降低 50%，大幅延长黄金射击窗口。',
          block3Label: '操作建议',
          block3Text: '配合抗打断或护盾队友，安稳站定倾泻完整一轮冷凝射线。',
          metrics: [
            { label: '射程覆盖', value: '★★★★★' },
            { label: '暴击收益', value: '极高' },
            { label: '关键命座', value: '1命降速50%' }
          ]
        },
        {
          id: 'cool',
          partner: '茶',
          name: '悬浮降热',
          enName: 'Tea-Time Cooling',
          elements: '机动 · 维修',
          color: '#e0c48e',
          glow: 'rgba(224, 196, 142, 0.30)',
          block1Label: '降温机制',
          block1Text: '释放元素战技搭乘茶会悬浮机关时，自动对法洁欧进行维修并大幅拉低解算功率。',
          block2Label: '战术价值',
          block2Text: '同时具备走位闪避、重聚射角与触发棱晶冰弹三重功能，彻底告别枯燥罚站。',
          block3Label: '衔接时机',
          block3Text: '当功率接近 80%–90% 或需躲避红圈时切入悬浮，既保 DPS 又保节奏。',
          metrics: [
            { label: '循环流畅', value: '★★★★★' },
            { label: '机动能力', value: '悬浮转向' },
            { label: '附带伤害', value: '谐振冰弹' }
          ]
        },
        {
          id: 'astral',
          partner: '星',
          name: '星超导',
          enName: 'Astral Superconduct',
          elements: '冰 · 星烁',
          color: '#9e8cff',
          glow: 'rgba(158, 140, 255, 0.32)',
          block1Label: '体系联动',
          block1Text: '将冰元素伤害升级为「星超导 / 星烁」反应收益，同时放大全队协同与元素爆发光束威力。',
          block2Label: '命座增幅',
          block2Text: '1 命提供全队星烁反应 30% 增伤，4 命每次反应命中额外召唤棱晶谐振炮追击。',
          block3Label: '配队思路',
          block3Text: '搭配后台雷/风与星烁拐位，让桑多涅兼顾直伤大炮与反应核心双重上限。',
          metrics: [
            { label: '反应上限', value: '★★★★★' },
            { label: '协同频次', value: '每4秒追加' },
            { label: '泛用度', value: '高难核心' }
          ]
        }
      ]
    },

    constellationSection: {
      kicker: 'IV · CONSTELLATION',
      title: '命之座 · 镜中奇械座',
      subtitle: '六枚镌刻着数理与时岁诗句的奇械星轨，点击查看桑多涅从控温质变到集束射线的完全形态。',
      unitPrefix: 'C',
      levelWord: 'CONSTELLATION',
      shape: 'clockwork',
      keyLegend: '核心质变命座 (1 / 2 / 6)',
      stdLegend: '常规强化命座 (3 / 4 / 5)',
      nodes: [
        { level: 1, name: '鎏金未凋，夕暮已远', enName: 'Gilded Dusk Unfading', key: true, tag: '核心手感', desc: '解算模式下，法洁欧的解算功率提升速度降低 50%，大幅延长重击射击时间；同时全队星烁反应伤害提升 30%。', x: 118, y: 120 },
        { level: 2, name: '回望镜中，时岁翩然', enName: 'Years Dancing in the Mirror', key: true, tag: '暴伤跃升', desc: '重击冷凝射线的暴击伤害直接提升 40%；且每次发射冷凝射线还会进一步叠加暴伤增益，至多叠加 3 层。', x: 228, y: 74 },
        { level: 3, name: '不叹日落，不羡月升', enName: 'Neither Dusk nor Moon Envied', key: false, tag: '普攻 +3', desc: '普通攻击「事象数式·自明演绎」的技能等级提高 3 级（至多提升至 15 级），直接放大冷凝射线基础倍率。', x: 342, y: 122 },
        { level: 4, name: '世事皆数，昼来夜往', enName: 'All Things Numbered, Day to Night', key: false, tag: '协同炮击', desc: '星超导 / 星扩散反应命中敌人时，额外召唤一台棱晶谐振炮造成 125% 攻击力的冰元素协同攻击（每 4 秒至多触发 1 次）。', x: 342, y: 238 },
        { level: 5, name: '万象皆灰，唯理明畅', enName: 'Reason Lucid Amid the Ash', key: false, tag: '爆发 +3', desc: '元素爆发「事象数式·万理证毕」的技能等级提高 3 级（至多提升至 15 级）。', x: 228, y: 286 },
        { level: 6, name: '水仙梦醒，且望晨光', enName: 'Awakening to the Morning Light', key: true, tag: '集束终幕', desc: '解算模式下，法洁欧每第三次发射冷凝射线将升级为威力更盛的「集束型冷凝射线」，额外造成多段冰元素范围伤害。', x: 118, y: 238 }
      ],
      links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 3], [1, 4], [2, 5]]
    },

    arsenalSection: {
      kicker: 'V · ARSENAL & BUILD',
      title: '圣装与培养指南',
      subtitle: '专属双手剑「超越之匙」契合法洁欧解算模式，将攻击力、暴伤与星超导收益推至精密极限。',
      weapon: {
        name: '超越之匙',
        enName: 'Key of Transcendence',
        rarityLabel: '★★★★★',
        type: '双手剑 · 专属武器',
        substat: '暴击伤害',
        passiveName: '法洁欧·终焉回响',
        passiveDesc: '提供稳定的常驻攻击力加成，并大幅强化重击「冷凝射线」与星超导反应伤害，使解算输出轴每一秒都化作精准的冰晶切割。',
        lore: '宛如巨型机械怀表的金色匙刃，铭刻着阿兰遗留的枫丹几何星盘。当桑多涅转动它时，整片冰原的频率都会随她的茶杯轻鸣而校准。',
        imagePath: '',
        svgStyle: 'clockwork',
        highlights: [
          { label: '副属性', value: '高额暴击伤害' },
          { label: '伤害加成', value: '重击 + 星超导' },
          { label: '面板优势', value: '搭配突破暴击' }
        ]
      },
      buildGuides: [
        {
          id: 'artifacts',
          label: '圣遗物与词条',
          title: '攻击 · 双暴 · 反应乘区配置',
          items: [
            { slot: '时之沙', value: '攻击力百分比', note: '棱晶谐振炮与冷凝射线均以攻击力为基准结算，攻击沙是最稳妥的泛用选择。' },
            { slot: '空之杯', value: '冰元素伤害加成 / 攻击力%', note: '常规直伤优选冰伤杯；在队伍提供大量全伤/冰伤拐时攻击杯差距极小。' },
            { slot: '理之冠', value: '暴击伤害 / 暴击率', note: '突破自带 +19.2% 暴击率，优先保证实战接近满暴再全力堆高暴伤（2 命收益更高）。' },
            { slot: '副词条优先级', value: '双暴 ＞ 攻击力% ＞ 元素精通 ＞ 充能', note: '元素精通可在星超导阵容中带来额外反应增益。' }
          ]
        },
        {
          id: 'rotation',
          label: '实战循环',
          title: '控温 → 射束 → 悬浮降温',
          items: [
            { slot: '挂底阶段', value: '队友开启护盾/挂雷与增益', note: '先行完成抗打断与星超导触发条件，保证桑多涅上场即可满火力输出。' },
            { slot: '爆发阶段', value: '重击解算 → 元素爆发', note: '召出法洁欧倾泻冷凝射线，注意观察功率条避免触顶 100% 进入惩罚冷却。' },
            { slot: '降温转场', value: '元素战技 · 茶会悬浮', note: '功率逼近阈值时施放战技拉开距离、发射冰弹并同步大幅降低功率。' },
            { slot: '收尾衔接', value: '切回队友补足下一轮增益', note: '切至后台同样有助于法洁欧完成快速散热。' }
          ]
        },
        {
          id: 'ascension',
          label: '培养建议',
          title: '天赋与命座投入',
          items: [
            { slot: '天赋加点', value: '普通攻击 (A) ＞ 元素爆发 (Q) ＞ 元素战技 (E)', note: '重击冷凝射线倍率挂钩普通攻击等级，3 命亦优先提升 A 等级。' },
            { slot: '命座性价比', value: '0命可玩 · 1命质变 · 2命爆发 · 6命完全体', note: '1 命功率降速 50% 极大释放输出轴，是手感体验分水岭。' },
            { slot: '操作小贴士', value: '切忌贪最后一秒过热', note: '主动在 85%–92% 间断轴降温，总 DPS 反而高于硬吃到过热停机。' },
            { slot: '搭档推荐', value: '雷/风协同 + 护盾抗打断', note: '确保每轮稳定触发星超导并保障重击不被打断。' }
          ]
        }
      ]
    },

    quotesSection: {
      kicker: 'VI · WHISPERS',
      title: '镜中语录',
      subtitle: '机械齿轮轻响与茶匙碰撞声之间，点击任意卡片校准一枚冷凝冰晶涟漪。',
      categories: ['全部', '机关', '往事', '日常'],
      closingLine: '“水仙梦醒之时，镜外的晨光其实并不刺眼。”',
      ctaText: '启动棱晶校准',
      quotes: [
        { category: '往事', title: '原本的名字', text: '叫我『桑多涅』不就行了。欸…？原本的名字？好吧……阿兰刚把我创造出来的时候，叫了我一声——『小玛丽安』。', sub: '角色语音 · 关于名字' },
        { category: '日常', title: '情绪峰值', text: '哥——伦——比——娅——！！！！！！', sub: '名场面 · 功率瞬间 100%' },
        { category: '机关', title: '万象皆数', text: '世间万物皆可拆解为参数、倾角与力矩。唯有那些擅自偏离公式的人，最让人头疼。', sub: '解算模式 · 理性宣言' },
        { category: '机关', title: '法洁欧', text: '别乱碰法洁欧的谐振环！它刚校准完负温焦距，弄歪零点一度你赔得起吗？', sub: '茶会工坊 · 机械师警告' },
        { category: '日常', title: '午后红茶', text: '红茶要在八十七度注入，误差不得超过一度……至于你要不要加方糖，随你便好了。', sub: '至冬午茶 · 矜持邀约' },
        { category: '往事', title: '镜外晨光', text: '我不是谁留在过去的幻影。从齿轮开始自己转动的这一刻起，所有结论都由我自己书写。', sub: '镜水析谬 · 终幕心声' }
      ]
    }
  };

  window.HoyoShowcase.CHARACTERS.push(COLUMBINA, SANDRONE);
})();

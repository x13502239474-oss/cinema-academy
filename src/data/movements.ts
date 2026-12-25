import type { MovementEntry } from '../types/cinema';

export const MOVEMENTS: MovementEntry[] = [
  {
    id: 'german-expressionism',
    nameZh: '德国表现主义',
    nameOriginal: 'Deutscher Expressionismus',
    nameEn: 'German Expressionism',
    era: '1919–1927',
    yearStart: 1919,
    yearEnd: 1927,
    countryIds: ['germany'],
    regionLabel: '德国（魏玛共和国）',
    socialBackground:
      '一战战败、恶性通货膨胀与社会撕裂笼罩魏玛共和国，艺术家对理性秩序幻灭，转而透过扭曲诡谲的造型表达集体焦虑、疯癫与对权威的恐惧。',
    corePhilosophy:
      '拒绝机械复制外在现实，主张将人物的主观心理、梦魇与内在撕裂直接投射到布景、阴影、化妆与表演之中。',
    directorIds: ['dir-murnau', 'dir-lang'],
    artisticTechniques: [
      '扭曲非对称的手绘布景与尖锐斜线构图',
      '极高反差的明暗对照（Chiaroscuro）与拉长畸变的人影',
      '风格化肢体动作与浓重眼影化妆',
      '双重人格、催眠操控与宿命悲剧母题',
    ],
    workIds: ['work-caligari', 'work-nosferatu', 'work-metropolis', 'work-m-1931'],
    historicalImpact:
      '直接奠定了恐怖片、科幻反乌托邦视觉美学，并随1930年代流亡好莱坞的德语影人直接孕育了美国黑色电影。',
    relations: [
      { targetId: 'french-impressionism', type: 'parallel', note: '同期在欧洲探索主观心理的影像化，但德国侧重造型扭曲，法国侧重光学柔焦与韵律。' },
      { targetId: 'new-german-cinema', type: 'influenced', note: '赫尔佐格《诺斯费拉图》等作品直接向魏玛表现主义致敬并重构其遗产。' },
    ],
    graphPos: { x: 110, y: 90 },
    references: [
      { title: 'From Caligari to Hitler', authorOrOrg: 'Siegfried Kracauer' },
      { title: 'The Haunted Screen', authorOrOrg: 'Lotte H. Eisner' },
    ],
  },
  {
    id: 'soviet-montage',
    nameZh: '苏联蒙太奇学派',
    nameOriginal: 'Советская школа монтажа',
    nameEn: 'Soviet Montage Movement',
    era: '1924–1933',
    yearStart: 1924,
    yearEnd: 1933,
    countryIds: ['ussr-russia'],
    regionLabel: '苏联',
    socialBackground:
      '1917年十月革命后，年轻的苏维埃国家急需向高文盲率民众传播革命理念，同时因战后胶片极度匮乏，莫斯科国立电影学院（VGIK）师生只能通过反复拆剪现有胶片实验剪辑规律。',
    corePhilosophy:
      '剪辑（蒙太奇）不是被动的镜头拼接，而是电影最根本的创造力量：镜头 A 与镜头 B 碰撞会产生二者原本都不具备的全新思想 C（理性蒙太奇与库里肖夫效应）。',
    directorIds: ['dir-eisenstein', 'dir-vertov'],
    artisticTechniques: [
      '快速短镜头冲撞、节奏加速与时间延展（如敖德萨阶梯）',
      '隐喻剪辑与理性蒙太奇（如工人遭屠杀切接屠宰场）',
      '非职业“类型演员（Typage）”，淡化个人英雄、突出群像力量',
      '“电影眼睛（Kino-Eye）”纪实实验与叠印变速',
    ],
    workIds: ['work-potemkin', 'work-man-with-movie-camera'],
    historicalImpact:
      '彻底改写了现代电影剪辑理论，深刻影响了新闻纪录片、悬疑高潮剪辑、现代音乐录影带以及后世众多政治先锋电影。',
    relations: [
      { targetId: 'french-new-wave', type: 'influenced', note: '戈达尔后期政治电影与反连续性剪辑深受维尔托夫与爱森斯坦启发。' },
      { targetId: 'cinema-novo', type: 'influenced', note: '拉美革命影像吸收了苏联蒙太奇的群像动员与视觉隐喻力量。' },
    ],
    graphPos: { x: 110, y: 230 },
    references: [
      { title: 'Film Form / The Film Sense', authorOrOrg: 'Sergei Eisenstein' },
      { title: 'Kino-Eye: The Writings of Dziga Vertov', authorOrOrg: 'Dziga Vertov' },
    ],
  },
  {
    id: 'french-impressionism',
    nameZh: '法国印象主义',
    nameOriginal: 'Impressionnisme cinématographique',
    nameEn: 'French Impressionism',
    era: '1918–1929',
    yearStart: 1918,
    yearEnd: 1929,
    countryIds: ['france'],
    regionLabel: '法国',
    socialBackground:
      '一战后法国电影市场遭好莱坞商业片挤压，阿贝尔·冈斯、让·爱泼斯坦、路易·德吕克等本土影人与理论家试图以高度诗意和“上镜头性（Photogénie）”打造区别于美国通俗剧的艺术电影。',
    corePhilosophy:
      '电影是一门类似音乐与抒情诗的纯粹视觉艺术，应着力捕捉人物转瞬即逝的主观情绪、记忆涟漪与光影韵律。',
    directorIds: ['dir-renoir'],
    artisticTechniques: [
      '柔焦、滤镜、叠印、慢动作与光学变形表现角色醉酒、回忆或悲痛',
      '极快频率的韵律剪辑模拟情绪高潮（如《车轮》火车疾驰段落）',
      '多银幕三联宽幅投影实验（《拿破仑》）',
      '细腻的主观视点镜头与自然风景抒情',
    ],
    workIds: ['work-grand-illusion', 'work-rules-of-the-game'],
    historicalImpact:
      '孕育了法国独特的电影俱乐部与影评文化，为1930年代诗意现实主义与1950年代新浪潮的作者美学埋下深厚土壤。',
    relations: [
      { targetId: 'surrealism', type: 'parallel', note: '同属1920年代巴黎先锋艺术氛围，但印象主义仍维系叙事情感，超现实主义则彻底打破理性逻辑。' },
      { targetId: 'french-new-wave', type: 'influenced', note: '确立了法国把电影视为独立诗歌与作者艺术的文化传统。' },
    ],
    graphPos: { x: 110, y: 370 },
    references: [
      { title: 'French Impressionist Cinema: Film Culture, Film Theory, and Film Style', authorOrOrg: 'David Bordwell' },
    ],
  },
  {
    id: 'surrealism',
    nameZh: '超现实主义电影',
    nameOriginal: 'Cinéma surréaliste',
    nameEn: 'Surrealist Cinema',
    era: '1924–1932',
    yearStart: 1924,
    yearEnd: 1932,
    countryIds: ['france', 'spain'],
    regionLabel: '法国 / 西班牙',
    socialBackground:
      '源于巴黎达达主义与安德烈·布勒东《超现实主义宣言》，受弗洛伊德精神分析学说深刻影响，艺术家渴望冲破资产阶级理性、宗教束缚与道德伪善。',
    corePhilosophy:
      '让潜意识、梦境、荒诞欲望与自由联想直接主宰银幕，拒绝一切可被理性轻易“解释通”的传统剧情因果。',
    directorIds: ['dir-bunuel'],
    artisticTechniques: [
      '反逻辑并置（如剃刀划眼接云切满月）制造强烈心理震颤',
      '打破常规时间与空间连续性，人物身份与场景随时突变',
      '以荒诞讽刺矛头直指教会、中产礼教与压抑欲望',
    ],
    workIds: ['work-un-chien-andalou', 'work-discreet-charm'],
    historicalImpact:
      '成为实验电影、大卫·林奇式梦魇悬疑、费里尼幻想世界以及阿莫多瓦与查理·考夫曼超现实叙事的源头活水。',
    relations: [
      { targetId: 'new-hollywood', type: 'influenced', note: '大卫·林奇《橡皮头》《穆赫兰道》及诸多现代心理电影继承其潜意识梦境语法。' },
    ],
    graphPos: { x: 110, y: 500 },
    references: [
      { title: 'Surrealism and Cinema', authorOrOrg: 'Michael Richardson' },
      { title: 'My Last Sigh (我的最后一口气)', authorOrOrg: 'Luis Buñuel' },
    ],
  },
  {
    id: 'italian-neorealism',
    nameZh: '意大利新现实主义',
    nameOriginal: 'Neorealismo italiano',
    nameEn: 'Italian Neorealism',
    era: '1943–1952',
    yearStart: 1943,
    yearEnd: 1952,
    countryIds: ['italy'],
    regionLabel: '意大利',
    socialBackground:
      '二战废墟中的意大利百废待兴，影棚损毁、失业遍地。反法西斯知识分子影人毅然走出奢华棚景，直面战后平民最紧迫的生存挣扎。',
    corePhilosophy:
      '电影的首要使命是道德诚实与人道关切——如实凝视普通人在日常困境中的尊严，而非用虚幻大团圆麻痹观众。',
    directorIds: ['dir-rossellini', 'dir-desica', 'dir-visconti', 'dir-fellini', 'dir-antonioni'],
    artisticTechniques: [
      '实景街头拍摄与自然光线',
      '大量起用非职业演员与地方方言',
      '去戏剧化的散文式日常结构与开放结局',
      '长镜头与景深构图保持环境与人物的真实联结',
    ],
    workIds: ['work-rome-open-city', 'work-bicycle-thieves', 'work-umberto-d'],
    historicalImpact:
      '战后全球影史最具扩散力的伦理美学震源，直接催化了世界多国写实新电影运动，改变了人类拍摄穷人与日常的方式。',
    relations: [
      { targetId: 'french-new-wave', type: 'influenced', note: '安德烈·巴赞借新现实主义确立长镜头理论，启发了《电影手册》一代的实景低成本革命。' },
      { targetId: 'iranian-new-wave', type: 'influenced', note: '阿巴斯、帕纳西对儿童视角、非职业演员和真实乡村的执着与新现实主义一脉相承。' },
      { targetId: 'cinema-novo', type: 'influenced', note: '巴西新电影直接从意大利低成本街头拍摄经验中探索“一架摄影机与一个想法”。' },
      { targetId: 'taiwan-new-cinema', type: 'influenced', note: '侯孝贤、杨德昌以平民日常、非职业演员与生活流长镜头呼应新现实主义精神。' },
    ],
    graphPos: { x: 295, y: 170 },
    references: [
      { title: 'What Is Cinema? Vol. II', authorOrOrg: 'André Bazin' },
    ],
  },
  {
    id: 'british-free-cinema',
    nameZh: '英国自由电影',
    nameOriginal: 'Free Cinema & British New Wave',
    nameEn: 'British Free Cinema / Kitchen Sink Realism',
    era: '1956–1963',
    yearStart: 1956,
    yearEnd: 1963,
    countryIds: ['uk'],
    regionLabel: '英国',
    socialBackground:
      '战后大英帝国衰落，阶级固化严重，“愤怒的青年（Angry Young Men）”文学与戏剧浪潮席卷伦敦；林赛·安德森、卡雷尔·赖兹与托尼·理查德森从纪录短片起步，转向聚焦工业北部的剧情长片。',
    corePhilosophy:
      '撕下英国上流社会优雅喜剧的滤镜，用真实冷峻的黑白镜头记录工人阶级青年的烦闷、阶级压抑与渴望突围。',
    directorIds: ['dir-richardson', 'dir-loach', 'dir-mike-leigh'],
    artisticTechniques: [
      '北方工业城镇实景外拍与阴沉黑白摄影',
      '地道地方口音与日常厨房/酒吧/工厂空间（“厨房水槽现实主义”）',
      '纪录片式抓拍质感与直白社会批判',
    ],
    workIds: ['work-loneliness-runner', 'work-kes'],
    historicalImpact:
      '确立了英国绵延至今的社会现实主义传统，直接造就了肯·洛奇、迈克·李、丹尼·博伊尔等几代英国现实主义导演。',
    relations: [
      { targetId: 'italian-neorealism', type: 'influenced_by', note: '吸收了走出影棚、凝视底层劳动者的人道主义纪录精神。' },
      { targetId: 'french-new-wave', type: 'parallel', note: '几乎同时起步，两派青年导演互相声援并同样反抗本国保守影坛。' },
    ],
    graphPos: { x: 295, y: 360 },
    references: [
      { title: 'British New Wave & Free Cinema', authorOrOrg: 'BFI Screenonline' },
    ],
  },
  {
    id: 'french-new-wave',
    nameZh: '法国新浪潮',
    nameOriginal: 'La Nouvelle Vague',
    nameEn: 'French New Wave',
    era: '1958–1964',
    yearStart: 1958,
    yearEnd: 1964,
    countryIds: ['france'],
    regionLabel: '法国',
    socialBackground:
      '《电影手册》年轻影评人与左岸派艺术家崛起，叠加战后法国青年文化勃兴与政府处女作资助政策，使一代新人得以绕过资深学徒晋升制度直接执筒。',
    corePhilosophy:
      '“作者论（Politique des auteurs）”——导演应像小说家挥毫一样将个人生命经验与独特美学签名刻进每一帧胶片，反对陈腐僵化的棚拍“优质电影”。',
    directorIds: ['dir-truffaut', 'dir-godard', 'dir-varda', 'dir-rohmer', 'dir-chabrol'],
    artisticTechniques: [
      '跳切（Jump Cut）、手持跟拍与真实街景自然光',
      '打破第四面墙、即兴表演与自反性影迷互文',
      '开放式定格结尾与轻盈流动性叙事',
    ],
    workIds: ['work-400-blows', 'work-breathless', 'work-cleo-from-5-to-7', 'work-jules-and-jim'],
    historicalImpact:
      '现代电影史最具分水岭意义的运动，深刻改写了全世界的电影教育、独立拍片模式与导演作者意识。',
    relations: [
      { targetId: 'italian-neorealism', type: 'influenced_by', note: '尊奉罗西里尼等意大利大师，将实景拍摄转化为轻盈自由的青年语法。' },
      { targetId: 'new-hollywood', type: 'influenced', note: '斯科塞斯、科波拉、阿瑟·佩恩直接借鉴《精疲力尽》《四百击》的剪辑与反英雄态度。' },
      { targetId: 'new-german-cinema', type: 'influenced', note: '激发德国青年于1962年发表《奥伯豪森宣言》，喊出“爸爸的电影已死”。' },
      { targetId: 'japanese-new-wave', type: 'influenced', note: '与松竹大船青年导演群形成东西方遥相呼应的反叛浪潮。' },
      { targetId: 'hong-kong-new-wave', type: 'influenced', note: '留学欧美的香港青年导演将新浪潮作者意识与实景都市感带回香港。' },
    ],
    graphPos: { x: 470, y: 170 },
    references: [
      { title: 'A History of the French New Wave Cinema', authorOrOrg: 'Richard Neupert' },
    ],
  },
  {
    id: 'japanese-new-wave',
    nameZh: '日本新浪潮',
    nameOriginal: '日本ヌーヴェルヴァーグ',
    nameEn: 'Japanese New Wave',
    era: '1959–1972',
    yearStart: 1959,
    yearEnd: 1972,
    countryIds: ['japan'],
    regionLabel: '日本',
    socialBackground:
      '日美安保条约抗争（安保斗争）震荡日本社会，传统大片厂（如松竹）遭遇电视冲击急需拉拢年轻观众，大岛渚、筱田正浩、吉田喜重、今村昌平等年轻助导顺势突破温情家庭剧传统。',
    corePhilosophy:
      '撕破战后日本温和压抑的家庭秩序与民族神话，用激进的政治思考、性禁忌探讨与形式实验直击社会暴力与历史创伤。',
    directorIds: ['dir-oshima'],
    artisticTechniques: [
      '极具压迫感的宽银幕构图与跳接冲击',
      '打破传统“物哀”温情，转向粗粝手持与冷冽黑色幽默',
      '后期成立独立制片社，摆脱大制片厂审查与束缚',
    ],
    workIds: ['work-cruel-story-of-youth', 'work-merry-christmas-mr-lawrence'],
    historicalImpact:
      '开启日本战后独立作者电影传统，深刻影响了北野武、黑泽清、园子温乃至当代亚洲反叛独立影人。',
    relations: [
      { targetId: 'french-new-wave', type: 'parallel', note: '因与法国同期爆发而被媒体冠以“松竹新浪潮”之名，实则扎根于日本本土安保政治与制片厂危机。' },
    ],
    graphPos: { x: 470, y: 340 },
    references: [
      { title: 'Eros Plus Massacre: An Introduction to the Japanese New Wave Cinema', authorOrOrg: 'David Desser' },
    ],
  },
  {
    id: 'cinema-novo',
    nameZh: '巴西新电影',
    nameOriginal: 'Cinema Novo',
    nameEn: 'Brazilian Cinema Novo',
    era: '1960–1972',
    yearStart: 1960,
    yearEnd: 1972,
    countryIds: ['brazil'],
    regionLabel: '巴西',
    socialBackground:
      '拉丁美洲饱受贫困、土地不公与1964年军事政变冲击，巴西年轻影人拒绝模仿好莱坞奢华消费主义，主张打造扎根拉美现实的去殖民化电影。',
    corePhilosophy:
      '格劳贝尔·罗沙提出著名的“饥饿美学（Aesthetics of Hunger）”与口号“手里一架摄影机，脑中一个想法”，用粗粝原始的影像揭示第三世界贫困背后的暴力结构。',
    directorIds: ['dir-rocha', 'dir-meirelles'],
    artisticTechniques: [
      '强烈烈日下的过曝黑白质感与东北荒原实景',
      '民间歌谣、神秘主义寓言与政治史诗交融',
      '低成本手持跟拍与充满激情张力的非线形剪辑',
    ],
    workIds: ['work-black-god-white-devil', 'work-city-of-god'],
    historicalImpact:
      '成为拉丁美洲“第三电影”的旗帜，并孕育出后来《上帝之城》《中央车站》等享誉全球的新世纪巴西电影。',
    relations: [
      { targetId: 'italian-neorealism', type: 'influenced_by', note: '从意大利新现实主义习得低成本实景拍摄，但转向更具政治激进性与热带神话色彩的表达。' },
      { targetId: 'french-new-wave', type: 'parallel', note: '与法国新浪潮共享低成本作者观念，但聚焦反殖民与饥饿政治。' },
    ],
    graphPos: { x: 470, y: 495 },
    references: [
      { title: 'Brazilian Cinema', authorOrOrg: 'Randal Johnson & Robert Stam' },
    ],
  },
  {
    id: 'new-hollywood',
    nameZh: '新好莱坞',
    nameOriginal: 'New Hollywood',
    nameEn: 'New Hollywood / American New Wave',
    era: '1967–1980',
    yearStart: 1967,
    yearEnd: 1980,
    countryIds: ['usa'],
    regionLabel: '美国',
    socialBackground:
      '老制片厂大片连亏、《海斯法典》被分级制取代、越战与反文化思潮激荡，电影学院出身的一代新导演接手商业片场，将欧洲艺术电影精神注入美国类型片。',
    corePhilosophy:
      '导演享有近乎绝对的剪辑权与个人视角，借助黑帮、西部、惊悚与科幻外壳解剖美国梦的裂痕与孤独灵魂。',
    directorIds: ['dir-coppola', 'dir-scorsese', 'dir-spielberg', 'dir-altman', 'dir-depalma', 'dir-malick', 'dir-lucas'],
    artisticTechniques: [
      '反英雄人物塑造与模糊道德结局',
      '实景粗粝都市摄影、斯坦尼康长镜头与摇滚/流行原声配乐',
      '类型片颠覆与解构',
    ],
    workIds: ['work-godfather', 'work-taxi-driver', 'work-chinatown', 'work-apocalypse-now', 'work-jaws'],
    historicalImpact:
      '塑造了当代美国影迷心中的艺术巅峰标准，深刻影响了昆汀、大卫·芬奇、保罗·托马斯·安德森与克里斯托弗·诺兰等后世名导。',
    relations: [
      { targetId: 'french-new-wave', type: 'influenced_by', note: '从法国与意大利现代电影吸收了作者论与自由剪辑语言。' },
      { targetId: 'korean-new-cinema', type: 'influenced', note: '奉俊昊、朴赞郁、金知云高度吸收新好莱坞将社会批判融于强类型片的功力。' },
    ],
    graphPos: { x: 645, y: 115 },
    references: [
      { title: 'Easy Riders, Raging Bulls', authorOrOrg: 'Peter Biskind' },
    ],
  },
  {
    id: 'new-german-cinema',
    nameZh: '新德国电影',
    nameOriginal: 'Neuer Deutscher Film',
    nameEn: 'New German Cinema',
    era: '1962–1982',
    yearStart: 1962,
    yearEnd: 1982,
    countryIds: ['germany'],
    regionLabel: '西德',
    socialBackground:
      '1962年26位青年影人签署《奥伯豪森宣言》向庸俗战后乡土片宣战；随着公共电影补贴与电视台合拍制度落地，战后新生代影人得以系统反思德国纳粹遗产、消费异化与东西德分裂。',
    corePhilosophy:
      '直面被父辈掩埋的历史罪责与美国流行文化殖民，通过高度风格化的个人影像重新寻找德国电影的精神根脉。',
    directorIds: ['dir-fassbinder', 'dir-herzog', 'dir-wenders'],
    artisticTechniques: [
      '法斯宾德借鉴瑟克通俗剧色彩与冷峻框中框构图',
      '赫尔佐格奔赴亚马逊雨林等极端自然环境的实拍“狂喜真实”',
      '文德斯流浪公路叙事、舒缓长镜头与摇滚诗意',
    ],
    workIds: ['work-ali-fear-eats-soul', 'work-aguirre', 'work-paris-texas', 'work-wings-of-desire'],
    historicalImpact:
      '让战后德国电影重返国际艺术一线，文德斯的公路美学与法斯宾德的阶级/情感剖析至今启发着无数独立电影人。',
    relations: [
      { targetId: 'french-new-wave', type: 'influenced_by', note: '深受法国作者论和低成本独立制作启示。' },
      { targetId: 'german-expressionism', type: 'influenced_by', note: '在跨越纳粹断层后重新接续魏玛时期的造型与精神传统。' },
    ],
    graphPos: { x: 645, y: 265 },
    references: [
      { title: 'New German Cinema: A History', authorOrOrg: 'Thomas Elsaesser' },
    ],
  },
  {
    id: 'hong-kong-new-wave',
    nameZh: '香港新浪潮',
    nameOriginal: '香港新浪潮',
    nameEn: 'Hong Kong New Wave',
    era: '1979–1984',
    yearStart: 1979,
    yearEnd: 1984,
    countryIds: ['hong-kong'],
    regionLabel: '中国香港',
    socialBackground:
      '1970年代末一批留学英美电影院校、并在香港无线电视（TVB）等机构接受高强度菲林剧集磨炼的青年导演步入影坛，正值香港经济腾飞与本土都市身份觉醒。',
    corePhilosophy:
      '走出老旧邵氏棚拍格局，把西方现代视听技术与本地都市现实、武侠奇想、警匪悬疑和本土人文关切结合起来。',
    directorIds: ['dir-tsuihark', 'dir-annhui', 'dir-wongkarwai', 'dir-johnnieto'],
    artisticTechniques: [
      '密集凌厉的剪辑节奏、现场实景夜拍与潮湿霓虹质感',
      '将悬疑惊悚、武侠奇幻与香港社会议题融于一体',
      '高能量动作调度与细腻市井女性视角并行',
    ],
    workIds: ['work-a-better-tomorrow', 'work-chungking-express', 'work-in-the-mood-for-love'],
    historicalImpact:
      '直接引爆1980至1990年代香港商业与艺术双辉煌，孕育了徐克、许鞍华及紧随其后的“香港电影第二浪潮”王家卫、关锦鹏等世界级作者。',
    relations: [
      { targetId: 'french-new-wave', type: 'influenced_by', note: '吸收现代作者美学与实景剪辑自由度，但深度嫁接香港高密度商业工业。' },
      { targetId: 'taiwan-new-cinema', type: 'parallel', note: '港台两地影人频繁交流合作，共同掀起1980年代华语电影革新大潮。' },
    ],
    graphPos: { x: 645, y: 415 },
    references: [
      { title: '香港电影新浪潮（The Hong Kong New Wave）', authorOrOrg: '卓伯棠 / 香港电影资料馆' },
    ],
  },
  {
    id: 'taiwan-new-cinema',
    nameZh: '台湾新电影',
    nameOriginal: '臺灣新電影',
    nameEn: 'Taiwan New Cinema',
    era: '1982–1987（及后续第二波）',
    yearStart: 1982,
    yearEnd: 1995,
    countryIds: ['taiwan'],
    regionLabel: '中国台湾',
    socialBackground:
      '1980年代初台湾琼瑶式逃避主义文艺片陷入票房低谷，社会正处于威权松动、解严前夕与快速都市化阵痛期，中影公司起用侯孝贤、杨德昌、吴念真、小野等本土创作者。',
    corePhilosophy:
      '告别虚假造作的戏剧冲突，诚实回望台湾本土乡土成长记忆、近代历史创伤与现代台北的疏离与秩序崩解。',
    directorIds: ['dir-houhsiaohsien', 'dir-edwardyang', 'dir-tsaimingliang', 'dir-anglee'],
    artisticTechniques: [
      '侯孝贤标志性的固定远景长镜头、空镜留白与自然方言',
      '杨德昌冷峻精密的几何空间构图与多线城市群像',
      '大量非职业演员与含蓄克制的情绪节制',
    ],
    workIds: ['work-city-of-sadness', 'work-brighter-summer-day', 'work-yi-yi', 'work-eat-drink-man-woman'],
    historicalImpact:
      '将华语艺术电影推至世界影史殿堂高度，深刻影响了贾樟柯、是枝裕和、奥利维耶·阿萨亚斯与全球众多当代慢电影作者。',
    relations: [
      { targetId: 'italian-neorealism', type: 'influenced_by', note: '共享非职业演员、生活流与历史平民史诗精神。' },
      { targetId: 'china-sixth-gen', type: 'influenced', note: '贾樟柯公开强调侯孝贤、杨德昌对其凝视县城记忆与长镜头美学的深远启迪。' },
    ],
    graphPos: { x: 820, y: 120 },
    references: [
      { title: '台湾新电影三十年纪念文献', authorOrOrg: '国家电影及视听文化中心（TFAI）' },
    ],
  },
  {
    id: 'china-fifth-gen',
    nameZh: '中国第五代导演',
    nameOriginal: '中国第五代导演',
    nameEn: 'Fifth Generation Chinese Cinema',
    era: '1983–1995',
    yearStart: 1983,
    yearEnd: 1995,
    countryIds: ['china-mainland'],
    regionLabel: '中国大陆',
    socialBackground:
      '1978年恢复高考后进入北京电影学院的第一届本科毕业生（1982年毕业），亲历历史沧桑与改革开放思想解放，被分配至广西、西安等边远制片厂后获得难得的艺术实验空间。',
    corePhilosophy:
      '以强烈造型视觉取代传统“影戏”说教传统，通过黄土地、大红灯笼、梨园命运等文化寓言反思中国传统伦理与近代历史命运。',
    directorIds: ['dir-zhangyimou', 'dir-chenkaige', 'dir-tianzhuangzhuang'],
    artisticTechniques: [
      '极其讲究的大远景非对称构图（如《黄土地》高地平线）',
      '浓烈象征性色彩美学（高饱和红、黄、蓝）与仪式化场面调度',
      '史诗跨度与个体命运悲剧的深刻对照',
    ],
    workIds: ['work-yellow-earth', 'work-red-sorghum', 'work-farewell-my-concubine', 'work-to-live', 'work-raise-the-red-lantern'],
    historicalImpact:
      '首次让当代中国内地电影横扫柏林金熊、戛纳金棕榈与威尼斯金狮，成为世界电影史认识中国文化影像的重要坐标。',
    relations: [
      { targetId: 'china-sixth-gen', type: 'influenced', note: '第六代在反叛第五代宏大历史寓言的过程中，转向了当代个人化的纪实街头美学。' },
    ],
    graphPos: { x: 820, y: 245 },
    references: [
      { title: '中国电影史研究：第五代影像美学', authorOrOrg: '倪震《北京电影学院故事》' },
    ],
  },
  {
    id: 'iranian-new-wave',
    nameZh: '伊朗新电影',
    nameOriginal: 'موج نوی سینمای ایران',
    nameEn: 'Iranian New Wave / Post-Revolution Art Cinema',
    era: '1969–2010s',
    yearStart: 1969,
    yearEnd: 2015,
    countryIds: ['iran'],
    regionLabel: '伊朗',
    socialBackground:
      '始于1969年《奶牛》等现实主义佳作；1979年革命后伊朗建立严格宗教审查与进口限制，反倒促使一批大师在极简限制下锤炼出举世惊叹的诗意隐喻与道德叙事。',
    corePhilosophy:
      '以最小的故事（还一本作文本、找一双跑鞋、一次车内对话）折射最深邃的生命尊严、虚实边界与伦理两难。',
    directorIds: ['dir-kiarostami', 'dir-farhadi', 'dir-panahi', 'dir-majidi'],
    artisticTechniques: [
      '模糊纪录片与剧情片的“元电影（Meta-cinema）”结构',
      '儿童视角、汽车内固定长镜头对话与开放诗意留白',
      '法哈蒂式紧凑日常伦理悬疑与全员视角反转',
    ],
    workIds: ['work-where-is-friends-house', 'work-close-up', 'work-taste-of-cherry', 'work-children-of-heaven', 'work-a-separation'],
    historicalImpact:
      '向世界证明严格限制与微薄预算无法阻挡伟大电影艺术的诞生，阿巴斯更被戈达尔誉为当代电影最重要的诗意革新者之一。',
    relations: [
      { targetId: 'italian-neorealism', type: 'influenced_by', note: '被广泛视为20世纪末最具生命力的“新现实主义精神继承者”。' },
    ],
    graphPos: { x: 820, y: 375 },
    references: [
      { title: 'Close Up: Iranian Cinema, Past, Present and Future', authorOrOrg: 'Hamid Dabashi' },
    ],
  },
  {
    id: 'china-sixth-gen',
    nameZh: '中国第六代导演',
    nameOriginal: '中国第六代导演',
    nameEn: 'Sixth Generation / Urban Generation Chinese Cinema',
    era: '1993–2010s',
    yearStart: 1993,
    yearEnd: 2015,
    countryIds: ['china-mainland'],
    regionLabel: '中国大陆',
    socialBackground:
      '成长于1980年代末至1990年代市场经济剧变、城市拆迁与人口迁徙的浪潮中，贾樟柯、娄烨、王小帅、张元等青年影人摆脱传统制片厂体制，采用独立低成本方式记录急速变迁的当下中国。',
    corePhilosophy:
      '告别宏大古典史诗，用平视、粗粝、带呼吸感的镜头抢救普通人、边缘青年和小城变迁的时代档案。',
    directorIds: ['dir-jiazhangke', 'dir-louye'],
    artisticTechniques: [
      '手持摄影、自然环境同期声、方言对白与流行金曲时空锚点',
      '非职业演员与纪实长镜头捕捉拆迁废墟和转型期街头',
      '在纪实基底上悄然置入超现实瞬间（如《三峡好人》飞碟与起飞的高塔）',
    ],
    workIds: ['work-xiao-wu', 'work-platform', 'work-still-life', 'work-suzhou-river'],
    historicalImpact:
      '为当代中国社会转型留下了无可替代的影像编年史，并培育了中国独立电影节与新锐青年作者群落。',
    relations: [
      { targetId: 'taiwan-new-cinema', type: 'influenced_by', note: '高度吸取侯孝贤对地方记忆与长镜头凝视的美学。' },
      { targetId: 'italian-neorealism', type: 'influenced_by', note: '同样坚持街头实景与普通人主体立场。' },
    ],
    graphPos: { x: 990, y: 170 },
    references: [
      { title: '贾想：贾樟柯电影手记', authorOrOrg: '贾樟柯' },
    ],
  },
  {
    id: 'dogme-95',
    nameZh: '道格玛95',
    nameOriginal: 'Dogme 95',
    nameEn: 'Dogme 95 Movement',
    era: '1995–2005',
    yearStart: 1995,
    yearEnd: 2005,
    countryIds: ['nordic'],
    regionLabel: '丹麦（北欧）',
    socialBackground:
      '1995年电影诞生百年之际，丹麦导演拉斯·冯·提尔与托马斯·温特伯格不满好莱坞高预算特效与矫饰技巧对电影真实情感的淹没，在巴黎发表充满挑衅意味的《道格玛95宣言》与“纯洁誓言”十诫。',
    corePhilosophy:
      '主动剥除人工打光、后期配乐、道具假景、枪战特效甚至导演署名，迫使创作者回归故事核心与演员最赤裸的情感爆发。',
    directorIds: ['dir-vontrier', 'dir-vinterberg'],
    artisticTechniques: [
      '必须实景拍摄，严禁自带布景道具与人工补光',
      '强制手持小型数字/胶片摄影机贴身跟拍',
      '严禁脱离画面来源的画外配乐（仅限现场同期声）',
      '严禁表面动作类型片套路与虚构历史时空',
    ],
    workIds: ['work-celebration', 'work-dancer-in-the-dark'],
    historicalImpact:
      '极大解放了数字小型摄影机的戏剧表现力，把北欧电影推向21世纪国际影坛核心，并证明“自我设限”能激发出惊人的剧作能量。',
    relations: [
      { targetId: 'french-new-wave', type: 'influenced_by', note: '在宣言中公开回应法国新浪潮，声称要以集体戒律克服个人化过度修饰。' },
    ],
    graphPos: { x: 990, y: 315 },
    references: [
      { title: 'The Dogme 95 Manifesto & Vow of Chastity', authorOrOrg: 'Lars von Trier & Thomas Vinterberg (1995)' },
    ],
  },
  {
    id: 'korean-new-cinema',
    nameZh: '韩国新电影',
    nameOriginal: '한국 뉴 시네마',
    nameEn: 'New Korean Cinema',
    era: '1996–2010s',
    yearStart: 1996,
    yearEnd: 2020,
    countryIds: ['south-korea'],
    regionLabel: '韩国',
    socialBackground:
      '韩国民主化转型后，1996年宪法法院裁定废除电影事前审查制度，同时本土企业资本与新一代电影学院派/影迷导演（奉俊昊、朴赞郁、李沧东、洪常秀、金知云）交汇，辅以国产银幕配额制度，造就亚洲罕见的电影工业奇迹。',
    corePhilosophy:
      '打破“艺术片高冷”与“商业片肤浅”的二元对立，用凌厉精准的类型外壳包裹尖锐的历史创伤、阶级裂痕与人性暗面。',
    directorIds: ['dir-bongjoonho', 'dir-parkchanwook', 'dir-leechangdong', 'dir-hongsangsoo', 'dir-kimjeewoon', 'dir-imkwontaek'],
    artisticTechniques: [
      '极具创造力的类型混搭（如荒诞黑色喜剧 + 惊悚犯罪 + 社会悲剧）',
      '极高完成度的镜头调度、剪辑节奏与美术声景工业水准',
      '毫不回避威权历史记忆、贫富差距与结构性暴力',
    ],
    workIds: ['work-memories-of-murder', 'work-oldboy', 'work-parasite', 'work-burning', 'work-the-handmaiden', 'work-train-to-busan'],
    historicalImpact:
      '推动韩国电影从本土突围成长为全球主流文化重镇，最终在《寄生虫》实现戛纳金棕榈与奥斯卡最佳影片双料里程碑，并带动韩剧工业全面升级。',
    relations: [
      { targetId: 'new-hollywood', type: 'influenced_by', note: '深度吸收了美国类型片工业结构与新好莱坞的作者批评锋芒。' },
      { targetId: 'hong-kong-new-wave', type: 'influenced_by', note: '1980–90年代香港警匪与动作片深度滋养了韩国新电影一代的观影青春。' },
    ],
    graphPos: { x: 990, y: 465 },
    references: [
      { title: 'New Korean Cinema: Breaking the Waves', authorOrOrg: 'Darcy Paquet' },
      { title: 'Korean Film Archive (KOFA) Historical Essays', authorOrOrg: 'Korean Film Archive' },
    ],
  },
];

import type { HistoryChapter } from '../types/cinema';

export const HISTORY_CHAPTERS: HistoryChapter[] = [
  {
    id: 'chapter-01',
    order: 1,
    era: '史前光学与摄影术',
    yearStart: 1650,
    yearEnd: 1894,
    title: '电影诞生之前的视觉技术',
    englishTitle: 'Pre-Cinema & Optical Technologies',
    summary:
      '电影并非某一位发明家一夜之间的灵光乍现，而是数百年来光学投影、人类视觉暂留研究、化学摄影术与机械间歇传动共同汇聚的产物。理解电影史，首先要看清“让静态画面动起来”的技术阶梯。',
    historicalBackground:
      '17至19世纪，欧洲启蒙科学运动与工业革命催生了大众对科学奇观与视觉娱乐的强烈兴趣。资产阶级城市人口增长，幻灯演出、全景画馆和科学玩具逐渐从贵族沙龙走向城市街头。',
    keyEvents: [
      { year: '17世纪', title: '暗箱与幻灯机（Magic Lantern）普及', detail: '利用透镜与光源将玻璃绘片投射到墙面，确立了“暗室放映”的雏形。' },
      { year: '1826–1839', title: '摄影术诞生', detail: '尼埃普斯与达盖尔相继实现化学定影，人类首次能自动记录真实世界的影像。' },
      { year: '1832–1834', title: '费纳奇镜与走马盘（Zoetrope）', detail: '利用视觉暂留与似动现象，通过旋转狭缝让连续手绘图画呈现流畅动作。' },
      { year: '1878', title: '迈布里奇《奔跑的马》', detail: '爱德华·迈布里奇用多台连拍相机捕捉马匹腾空瞬间，实现高速动态分解摄影。' },
      { year: '1888–1891', title: '赛璐珞胶片与爱迪生视镜', detail: '伊斯曼公司推出柔韧赛璐珞胶卷；爱迪生实验室迪克森研发出单人窥视式“活动电影视镜（Kinetoscope）”。' },
    ],
    techInnovations: [
      '间歇抓片机构（Intermittent Mechanism）：让胶片在片门前短暂停顿曝光或投影，避免画面糊成一条光带。',
      '柔韧透明的赛璐珞软片（Celluloid Film）与边缘齿孔（Perforation）：实现连续长镜头拍摄与稳定输片。',
      '高速快门曝光：将曝光时间从几十分钟缩短到几百分之一秒，使捕捉真实动作成为可能。',
    ],
    artisticFeatures: [
      '以科学观察与视觉奇观为主要动机，尚未形成讲故事的意识。',
      '画面多为循环动作（如奔跑、跳跃、杂耍），强调“会动本身就是魔术”。',
      '光学剧场（如埃米尔·雷诺的光学戏院）已展现出早期手绘动画的诗意雏形。',
    ],
    directorIds: ['dir-lumiere', 'dir-melies'],
    workIds: ['work-workers-leaving', 'work-trip-to-the-moon'],
    historicalImpact:
      '为1895年电影放映奠定了完整的光学、化学与机械基础，同时确立了电影的两重基因：科学纪实（记录真实运动）与视觉魔术（制造幻觉奇观）。',
    beginnerGuide:
      '可以把电影想象成一本每秒快速翻动 24 页的“超级手翻书”：19世纪的发明家们依次解决了“怎么画得像照片（摄影术）”“怎么连成一长卷（赛璐珞胶片）”和“怎么打到墙上让大家一起看（投影机）”这三个难题。',
    furtherReading: [
      '大卫·波德维尔、克里斯汀·汤普森《世界电影史》（Film History: An Introduction）第1章',
      '乔治·萨杜尔《世界电影史》上卷：电影的发明',
    ],
    references: [
      { title: 'Film History: An Introduction', authorOrOrg: 'Kristin Thompson & David Bordwell' },
      { title: 'Pre-Cinema Optical Toys Archive', authorOrOrg: 'Cinémathèque française / George Eastman Museum' },
    ],
  },
  {
    id: 'chapter-02',
    order: 2,
    era: '1895–1905',
    yearStart: 1895,
    yearEnd: 1905,
    title: '电影的诞生',
    englishTitle: 'The Birth of Cinema (1895–1905)',
    summary:
      '1895年12月28日，卢米埃尔兄弟在巴黎大咖啡馆地下室举行首次面向购票公众的电影放映，这一天被电影史公认为电影诞生日。同一时期，魔术师梅里爱把电影变成了造梦机器。',
    historicalBackground:
      '19世纪末欧洲“美好年代（Belle Époque）”城市休闲文化兴盛，游乐场、杂耍剧场与咖啡馆成为新奇发明的展示场。跨国博览会与铁路网络让影像迅速传播到全球主要港口城市。',
    keyEvents: [
      { year: '1895年12月28日', title: '巴黎卡普辛大道大咖啡馆放映', detail: '卢米埃尔兄弟用“活动电影机（Cinématographe）”放映《工厂大门》《水浇园丁》等十部短片。' },
      { year: '1896', title: '《火车进站》与全球巡回摄制', detail: '卢米埃尔派遣摄影师赴世界多地拍摄城市风景，同年电影传入中国上海（徐园“又一村”放映“西洋影戏”）。' },
      { year: '1896–1902', title: '乔治·梅里爱与停机再拍', detail: '梅里爱建立世界最早的玻璃棚摄影室，发现“停机再拍”特效，并于1902年完成科幻奇观短片《月球旅行记》。' },
      { year: '1903', title: '埃德温·波特《火车大劫案》', detail: '尝试在多个场景间切换，展现美国早期叙事短片的雏形。' },
    ],
    techInnovations: [
      '卢米埃尔轻便型“活动电影机”集摄影、洗印、放映三机一体，手摇驱动无需电力。',
      '梅里爱开发停机再拍（Substitution Splice）、多重曝光、叠化与人工逐帧手绘上色。',
      '英国布莱顿学派（Brighton School）最早试验特写镜头与镜头衔接。',
    ],
    artisticFeatures: [
      '“吸引力电影（Cinema of Attractions）”美学：以直接震撼观众眼球为目的，而非连贯剧情。',
      '单镜头固定机位为主，犹如在剧场最佳席位观看一幅会动的风景画或舞台魔术。',
      '写实传统（卢米埃尔）与幻想戏剧传统（梅里爱）在这一时期同时确立。',
    ],
    directorIds: ['dir-lumiere', 'dir-melies'],
    workIds: ['work-workers-leaving', 'work-arrival-of-a-train', 'work-trip-to-the-moon', 'work-great-train-robbery'],
    historicalImpact:
      '确立了集体在暗室观看银幕影像的现代观影模式，并开启电影艺术最根本的两条脉络——纪实摄影美学与虚构特效美学。',
    beginnerGuide:
      '刚诞生的电影每部只有几十秒到几分钟，没有台词也没有复杂故事。你可以记住两位“祖师爷”：卢米埃尔兄弟像最早的 Vlog 纪实博主，拍真实街头；梅里爱像最早的特效奇幻大师，把人送上月球。',
    furtherReading: [
      '汤姆·冈宁《吸引力电影：早期电影、观众与先锋派》',
      '罗伯特·艾伦、道格拉斯·戈梅里《电影史：理论与实践》',
    ],
    references: [
      { title: 'Institut Lumière Historical Archives', authorOrOrg: 'Institut Lumière, Lyon' },
      { title: 'The Cinema of Attractions', authorOrOrg: 'Tom Gunning (1986)' },
    ],
  },
  {
    id: 'chapter-03',
    order: 3,
    era: '1905–1915',
    yearStart: 1905,
    yearEnd: 1915,
    title: '早期默片时代',
    englishTitle: 'Early Silent Cinema & Nickelodeon Era',
    summary:
      '短短十年间，电影从游乐场的猎奇杂耍蜕变为面向大众的叙事娱乐工业。五分钱影院（Nickelodeon）在北美遍地开花，欧洲百代（Pathé）与高蒙（Gaumont）主导全球发行，长片开始取代单卷短片。',
    historicalBackground:
      '大批欧洲移民涌入美国工业城市，语言不通的工人阶层迫切需要廉价、不依赖英语听力的娱乐方式；默片恰恰成为跨越语言障碍的大众媒介。同时，法国与意大利率先推动电影向“文学名著与历史巨制”升级。',
    keyEvents: [
      { year: '1905', title: '五分钱影院（Nickelodeon）兴起', detail: '只需 5 美分即可观看连续短片，催生稳定且庞大的电影消费市场。' },
      { year: '1905', title: '中国第一部电影《定军山》', detail: '北京丰泰照相馆任庆泰拍摄京剧名家谭鑫培表演片段，标志着中国电影的开端。' },
      { year: '1908', title: '法国“艺术电影公司（Film d’Art）”成立', detail: '邀请戏剧名角拍摄文学名著，提升电影在中产阶级心中的文化地位。' },
      { year: '1910–1914', title: '好莱坞片场西迁与意大利史诗长片', detail: '独立制片人为躲避爱迪生专利托拉斯并追逐充足日照，陆续迁往加州洛杉矶郊区好莱坞；意大利《卡比利亚》（1914）展示宏大布景与移动摄影。' },
    ],
    techInnovations: [
      '多卷长片（Feature Film）取代 10–15 分钟单卷短片成为放映主流。',
      '字幕卡（Intertitles）标准化，用于交代时间、地点与人物对话。',
      '轨道移动车（Dolly）在《卡比利亚》等片中率先得到成熟运用。',
    ],
    artisticFeatures: [
      '从“摄影机不动、演员在远处演戏”转向“通过机位变化与插入特写引导观众注意”。',
      '现场伴奏音乐（钢琴、风琴乃至小型管弦乐队）成为默片观影体验不可分割的部分。',
      '明星制度（Star System）萌芽，观众开始记住查理·卓别林、玛丽·毕克馥等银幕面孔。',
    ],
    directorIds: ['dir-melies', 'dir-griffith', 'dir-chaplin'],
    workIds: ['work-great-train-robbery', 'work-intolerance', 'work-the-kid'],
    historicalImpact:
      '奠定了现代电影院、长片片长、明星宣传与独立制片厂的商业基础，第一次世界大战爆发后欧美电影产业格局的剧变也由此埋下伏笔。',
    beginnerGuide:
      '很多人以为“默片”是死寂无声的，其实当时电影院里通常有钢琴师甚至乐队现场配乐，非常热闹。这一阶段最重要的变化是：电影开始从“1分钟小段子”变成能讲完整故事的“一小时以上长片”。',
    furtherReading: [
      '克里斯汀·汤普森《出口娱乐：美国电影在世界市场》',
      '程季华主编《中国电影发展史》第一卷',
    ],
    references: [
      { title: 'The Emergence of Cinema', authorOrOrg: 'Charles Musser, University of California Press' },
      { title: '中国电影资料馆史料整理', authorOrOrg: '中国电影艺术研究中心' },
    ],
  },
  {
    id: 'chapter-04',
    order: 4,
    era: '1910s',
    yearStart: 1910,
    yearEnd: 1919,
    title: '电影叙事语言的形成',
    englishTitle: 'The Formation of Classical Film Narrative',
    summary:
      '如果说1895年电影学会了“记录”，那么1910年代电影真正学会了“用镜头讲故事”。以大卫·格里菲斯等影人为代表，剪辑、景别变化、平行叙事与心理聚焦逐渐沉淀为一套全球通用的“古典叙事语法”。',
    historicalBackground:
      '第一次世界大战（1914–1918）重创了曾经领先世界的法国、意大利电影业，胶片原料被优先用于军工生产；远离欧洲战场的美国好莱坞借机迅速完成工业化并抢占全球市场。',
    keyEvents: [
      { year: '1908–1913', title: '格里菲斯在比沃格拉夫（Biograph）时期的短片实验', detail: '在数百部短片中系统探索特写、景别切分与“最后一分钟营救”交叉剪辑。' },
      { year: '1915', title: '《一个国家的诞生》争议与语法集成', detail: '在叙事剪辑规模上具有里程碑意义，但因其严重的种族主义立场在当时与后世引发强烈抗议——电影史研究严格区分其技术语法贡献与错误意识形态。' },
      { year: '1916', title: '《党同伐异》（Intolerance）四线交织', detail: '跨越四个历史时代展开并行剪辑，展现宏大主题结构与复杂叙事雄心。' },
      { year: '1914–1918', title: '喜剧巨匠崛起', detail: '查理·卓别林塑造经典“流浪汉（The Tramp）”形象，把肢体喜剧与底层悲悯融为一体。' },
    ],
    techInnovations: [
      '连续性剪辑（Continuity Editing）原则初步确立：动作匹配、视线匹配与 180 度轴线规律。',
      '三点布光法与柔和补光逐渐替代单一顶棚自然光，增强画面立体感与情绪氛围。',
      '镜头内景别分级（远景、全景、中景、特写）服务于戏剧心理节奏。',
    ],
    artisticFeatures: [
      '交叉剪辑（Cross-cutting）：同时展现两处正在发生且彼此牵连的事件，制造强烈悬念。',
      '人物内心化表达：摄影机靠近面部特写，表演风格从夸张舞台动作转为细腻微表情。',
      '清晰因果链：古典叙事强调目标明确的主角、障碍冲突与清晰结局。',
    ],
    directorIds: ['dir-griffith', 'dir-chaplin', 'dir-keaton'],
    workIds: ['work-intolerance', 'work-the-kid', 'work-sherlock-jr'],
    historicalImpact:
      '建立了一套至今仍在商业电影和剧集中广泛沿用的“隐形剪辑”叙事语法，让观众不再注意镜头切换本身，而是沉浸于故事与情感。',
    beginnerGuide:
      '今天我们看电影时，男主角冲进着火的房子救人、镜头在“火势蔓延”和“他往楼上跑”之间来回切换，我们会本能地紧张——这套“剪辑讲故事的规则”正是在1910年代才一步步摸索定型的。',
    furtherReading: [
      '大卫·波德维尔《古典好莱坞电影》（The Classical Hollywood Cinema）',
      '路易斯·贾内梯《认识电影》（Understanding Movies）',
    ],
    references: [
      { title: 'The Classical Hollywood Cinema: Film Style & Mode of Production to 1960', authorOrOrg: 'Bordwell, Staiger & Thompson' },
      { title: 'MoMA Silent Film Department Notes', authorOrOrg: 'Museum of Modern Art' },
    ],
  },
  {
    id: 'chapter-05',
    order: 5,
    era: '1920s',
    yearStart: 1920,
    yearEnd: 1929,
    title: '1920年代世界电影',
    englishTitle: 'World Cinema of the 1920s: The Zenith of Silent Art',
    summary:
      '1920年代是默片艺术登峰造极的黄金十年。摆脱对白束缚后，纯视觉语言迸发出惊人创造力：德国表现主义、苏联蒙太奇学派、法国印象主义与超现实主义，以及好莱坞默片喜剧大师同时绽放。',
    historicalBackground:
      '一战结束后的十年被称为“咆哮的二十年代”。战败的德国魏玛共和国处于经济与精神动荡之中，十月革命后的苏联将电影视为革命宣传与新美学实验的先锋武器，美国经济繁荣则造就了豪华电影宫殿。',
    keyEvents: [
      { year: '1920', title: '《卡里加里博士的小屋》开启德国表现主义', detail: '扭曲的手绘布景与锐利光影将人物扭曲内心外化到视觉空间中。' },
      { year: '1925', title: '爱森斯坦《战舰波将金号》震撼欧洲', detail: '“敖德萨阶梯”段落成为苏联蒙太奇剪辑理论的巅峰示范。' },
      { year: '1927', title: '弗里茨·朗《大都会》与茂瑙《日出》', detail: '分别代表德国科幻视觉美学与“解放的摄影机”流畅运动美学的高峰。' },
      { year: '1928–1929', title: '德莱叶《圣女贞德蒙难记》与布努埃尔《一条安达鲁狗》', detail: '前者以极致特写铸就宗教精神雕像，后者以无逻辑梦境引爆超现实主义浪潮。' },
    ],
    techInnovations: [
      '“解放的摄影机（Unchained Camera）”：茂瑙与摄影师卡尔·弗洛因德把摄影机绑在胸前、吊车和滑轮上，赋予镜头前所未有的流动性。',
      '全色胶片（Panchromatic Film）普及，呈现更丰富的黑白灰阶层次。',
      '舒夫坦微缩模型特效（Schüfftan Process）在《大都会》中创造宏伟未来都市。',
    ],
    artisticFeatures: [
      '纯视觉表达达到顶点：无需对白，仅靠光影构图、移动镜头与剪辑碰撞即可传达深邃思想。',
      '各国美学流派分庭抗礼：好莱坞重沉浸叙事，德国重造型心理，苏联重理性辩证剪辑，法国重诗意主观与先锋反叛。',
      '卓别林与巴斯特·基顿把默片身体喜剧推向哲学与机械奇观并重的高度。',
    ],
    directorIds: ['dir-murnau', 'dir-lang', 'dir-eisenstein', 'dir-vertov', 'dir-dreyer', 'dir-bunuel', 'dir-chaplin', 'dir-keaton'],
    workIds: ['work-caligari', 'work-nosferatu', 'work-potemkin', 'work-metropolis', 'work-sunrise', 'work-joan-of-arc', 'work-man-with-movie-camera', 'work-the-general', 'work-gold-rush'],
    historicalImpact:
      '1920年代几乎发明了现代电影所有的视觉语法原型：表现主义孕育了黑色电影与恐怖片，蒙太奇启发了现代预告片与动作剪辑，先锋实验开拓了艺术电影边界。',
    beginnerGuide:
      '如果有人问“默片是不是落后的老古董”，1920年代的作品就是最好反驳。因为不能靠台词偷懒，这一代大师把画面构图、阴影、节奏和肢体表演逼到了极致，很多镜头至今仍令人惊叹。',
    furtherReading: [
      '齐格弗里德·克拉考尔《从卡里加里到希特勒》',
      '谢尔盖·爱森斯坦《电影形式》（Film Form）',
    ],
    references: [
      { title: 'Film Art & 1920s European Avant-Garde', authorOrOrg: 'British Film Institute (BFI)' },
      { title: 'From Caligari to Hitler', authorOrOrg: 'Siegfried Kracauer (1947)' },
    ],
  },
  {
    id: 'chapter-06',
    order: 6,
    era: '1927–1932',
    yearStart: 1927,
    yearEnd: 1932,
    title: '有声电影的诞生',
    englishTitle: 'The Coming of Sound (1927–1932)',
    summary:
      '随着声画同步技术成熟，电影在短短数年间完成了从默片到有声片的工业剧变。声音不仅改变了演员和影院设备，更在经历短暂僵化后，让电影成为真正的视听综合艺术。',
    historicalBackground:
      '华纳兄弟当时尚属好莱坞二线制片厂，孤注一掷押注“维他风（Vitaphone）”唱片同步技术以求突围；1929年华尔街大萧条爆发后，各制片厂加快全行业影院有声改造以稳住观众。',
    keyEvents: [
      { year: '1927', title: '《爵士歌王》（The Jazz Singer）引爆票房', detail: '虽然全片大部分仍为默片配乐，但主角阿尔·乔尔森开口唱出和说出同步对白，彻底改写行业预期。' },
      { year: '1928', title: '苏联三位大师发表《有声电影宣言》', detail: '爱森斯坦、普多夫金、亚历山德罗夫呼吁声音不应沦为画面的简单附庸，而应与画面形成“声画对位”。' },
      { year: '1930–1931', title: '声音艺术的早期突破', detail: '刘别谦、雷内·克莱尔、弗里茨·朗（《M就是凶手》）证明有声片同样可以拥有灵活运镜与精妙声音悬念。' },
      { year: '1931', title: '中国早期有声片《歌女红牡丹》与卓别林《城市之光》', detail: '全球电影逐步过渡到有声时代，但卓别林仍以配乐加音效的默片形式创作出传世杰作。' },
    ],
    techInnovations: [
      '从唱片同步（Sound-on-Disc）过渡到光学声轨（Sound-on-Film，胶片边缘直接感光记录声波），彻底解决声画不同步难题。',
      '吊杆话筒（Boom Microphone）与摄影机隔音罩（Blimp）的发明，把摄影机从笨重隔音箱中重新解放出来。',
      '后期混音技术允许分别录制对白、音乐与环境音效，构建多层声景。',
    ],
    artisticFeatures: [
      '初期短暂倒退为“罐头戏剧”：演员围着隐藏话筒僵硬念台词，摄影机不敢移动。',
      '很快诞生全新声音类型：歌舞片、机智对白的神经喜剧（Screwball Comedy）、充满枪声与警笛的黑帮片。',
      '《M就是凶手》以口哨旋律（格里格《在山魔王的宫殿里》）充当凶手听觉标记，开创声音叙事典范。',
    ],
    directorIds: ['dir-lang', 'dir-chaplin', 'dir-hitchcock', 'dir-renoir'],
    workIds: ['work-m-1931', 'work-city-lights', 'work-singin-in-the-rain'],
    historicalImpact:
      '重塑了全球电影语言版图——默片曾无国界流通，有声片促使各国本土语种电影工业兴起，同时也促成配音与字幕翻译体系的诞生。',
    beginnerGuide:
      '想生动体验默片转有声片那几年的手忙脚乱和笑料，强烈推荐看后来的歌舞经典《雨中曲》——它用极其幽默的方式还原了当年演员嗓音难听、话筒藏在花盆里的真实历史尴尬。',
    furtherReading: [
      '米歇尔·希翁《视听：幻觉的构建》（Audio-Vision）',
      '斯科特·艾曼《声音的速度：好莱坞有声革命》',
    ],
    references: [
      { title: 'The Speed of Sound: Hollywood and the Talkie Revolution', authorOrOrg: 'Scott Eyman' },
      { title: 'Audio-Vision: Sound on Screen', authorOrOrg: 'Michel Chion' },
    ],
  },
  {
    id: 'chapter-07',
    order: 7,
    era: '1930s–1940s',
    yearStart: 1930,
    yearEnd: 1948,
    title: '好莱坞黄金时代',
    englishTitle: 'The Golden Age of Hollywood Studio System',
    summary:
      '1930至1940年代，好莱坞形成了高度垂直整合的“大制片厂制度（Studio System）”。五大三小制片厂像精密流水线一样运转，把明星、类型片、三色特艺彩与古典叙事推向高度成熟。',
    historicalBackground:
      '美国大萧条时期，电影院成为民众最便宜的避风港与梦工厂。为应对保守宗教团体的道德审查压力，好莱坞于1934年严格执行《海斯法典（Hays Code）》，迫使创作者用隐喻、机智对白和视觉暗示表达欲望与冲突。',
    keyEvents: [
      { year: '1930–1948', title: '“五大三小”垂直垄断格局', detail: '米高梅、派拉蒙、华纳兄弟、二十世纪福克斯、雷电华掌控制作、发行与顶级首轮影院。' },
      { year: '1934', title: '《海斯法典》严格执行', detail: '对暴力、情色与犯罪结局设下严苛禁令，反而催生了巧妙的神经喜剧与黑色电影暗喻风格。' },
      { year: '1939', title: '好莱坞奇迹年', detail: '《乱世佳人》《绿野仙踪》《关山飞渡》《史密斯先生到华盛顿》等同一年问世。' },
      { year: '1941', title: '奥逊·威尔斯《公民凯恩》', detail: '25岁的威尔斯携深焦摄影、仰拍天花板与多重视角非线性叙事，突破古典好莱坞常规。' },
      { year: '1948', title: '派拉蒙反垄断案判决', detail: '美国最高法院裁定大制片厂必须剥离院线业务，标志着经典制片厂垄断体系开始瓦解。' },
    ],
    techInnovations: [
      '三色染印法特艺彩色（Three-strip Technicolor）在《绿野仙踪》《乱世佳人》中呈现饱和瑰丽的色彩。',
      '格雷格·托兰德在《公民凯恩》中普及广角镜头与深焦摄影（Deep Focus），使前景与背景同时清晰。',
      '背投合成与光学印片机极大扩展了棚拍类型片的场景想象力。',
    ],
    artisticFeatures: [
      '类型片高度分化成熟：西部片、神经喜剧、歌舞片、黑帮片、通俗情节剧与黑色电影各具清晰套路与美学。',
      '“制片人中心制”下仍诞生众多作者型大师：约翰·福特、霍华德·霍克斯、比利·怀尔德、希区柯克。',
      '法、中、日同期也在平行辉煌：法国诗意现实主义（雷诺阿《大幻影》）、中国1930年代左翼电影（《神女》《马路天使》）、日本小津与沟口早期杰作。',
    ],
    directorIds: ['dir-welles', 'dir-ford', 'dir-hawks', 'dir-wilder', 'dir-capra', 'dir-hitchcock', 'dir-renoir', 'dir-feimu'],
    workIds: ['work-citizen-kane', 'work-casablanca', 'work-stagecoach', 'work-double-indemnity', 'work-it-happened-one-night', 'work-grand-illusion', 'work-rules-of-the-game', 'work-spring-in-a-small-town'],
    historicalImpact:
      '塑造了20世纪大众文化对“电影是什么”的基本认知，确立了类型片工业模板；而《公民凯恩》更开启了现代电影自觉探索叙事视角的先声。',
    beginnerGuide:
      '黄金时代的好莱坞就像一座巨大的影视工厂：大老板拥有大片场、签约明星和全国各地的电影院。在这种流水线里，依然诞生了《卡萨布兰卡》《公民凯恩》这样百看不厌的经典。',
    furtherReading: [
      '托马斯·沙茨《好莱坞类型电影》与《体系的天才》',
      '安德烈·巴赞《电影是什么？》中关于深焦镜头与《公民凯恩》的论述',
    ],
    references: [
      { title: 'The Genius of the System: Hollywood Filmmaking in the Studio Era', authorOrOrg: 'Thomas Schatz' },
      { title: 'American Film Institute (AFI) Catalog', authorOrOrg: 'AFI' },
    ],
  },
  {
    id: 'chapter-08',
    order: 8,
    era: '1939–1949',
    yearStart: 1939,
    yearEnd: 1949,
    title: '二战与战后电影',
    englishTitle: 'World War II & Postwar Cinema (1939–1949)',
    summary:
      '第二次世界大战把电影卷入全球动员与创伤记忆之中。战争不仅催生了纪录片美学与反法西斯宣传，更在战后留下焦虑与幻灭情绪，孕育了美国黑色电影、英国Ealing喜剧与欧洲战后人道主义浪潮。',
    historicalBackground:
      '全球战火导致欧洲流亡影人（如比利·怀尔德、弗里茨·朗、罗伯特·西奥德马克）大举移居美国，把德国表现主义光影与欧洲悲观宿命感注入好莱坞；战后冷战帷幕拉开，麦卡锡主义与退伍军人创伤笼罩美国社会。',
    keyEvents: [
      { year: '1940–1945', title: '战时纪录片与动员影像', detail: '弗兰克·卡普拉执导《我们为何而战》，英国汉弗莱·詹宁斯拍摄《倾听不列颠》，真实战地摄影改变了观众对写实的期待。' },
      { year: '1941–1949', title: '美国黑色电影（Film Noir）兴盛', detail: '《马耳他之鹰》《双重赔偿》《第三人》以阴影笼罩的都市、蛇蝎美人与迷惘侦探折射战后道德危机。' },
      { year: '1946', title: '戛纳国际电影节正式创办与战后人文反思', detail: '威尼斯电影节恢复，戛纳电影节启幕，国际艺术电影评价体系重建；威廉·惠勒《黄金时代》直面退伍军人创伤。' },
      { year: '1948', title: '中国经典《小城之春》问世', detail: '费穆以含蓄长镜头与东方诗意书写战后废墟上的情感压抑与克制，被后世奉为华语电影美学高峰。' },
    ],
    techInnovations: [
      '轻便 16mm 战地摄影机与高速感光胶片让实景拍摄、弱光夜间外景成为可能。',
      '低调布光（Low-key Lighting）与大反差黑白摄影成为战后悬疑与黑色电影的视觉签名。',
    ],
    artisticFeatures: [
      '战后幻灭感打破了1930年代的乐观幻想，道德灰色地带与心理创伤成为银幕核心。',
      '实景外拍比例显著增加，城市废墟与真实街景代替奢华棚景。',
      '欧洲流亡影人与好莱坞类型工业的融合产生惊人化学反应。',
    ],
    directorIds: ['dir-wilder', 'dir-wyler', 'dir-lean', 'dir-powell-pressburger', 'dir-carne', 'dir-feimu'],
    workIds: ['work-double-indemnity', 'work-the-third-man', 'work-best-years', 'work-brief-encounter', 'work-children-of-paradise', 'work-spring-in-a-small-town'],
    historicalImpact:
      '促成了从“棚拍梦幻电影”向“现代写实与心理深掘电影”的关键转折，直接催生了意大利新现实主义与国际电影节文化。',
    beginnerGuide:
      '二战结束后，人们见过了真实的残酷，很难再完全相信摄影棚里完美无瑕的童话。于是银幕上出现了阴暗潮湿的“黑色电影”，以及直接走到废墟街头拍摄的新现实主义。',
    furtherReading: [
      '保罗·施拉德《黑色电影笔记》（Notes on Film Noir）',
      '马克·哈里斯《五位回来的导演》',
    ],
    references: [
      { title: 'Notes on Film Noir', authorOrOrg: 'Paul Schrader (Film Comment, 1972)' },
      { title: 'Festival de Cannes Historical Archive', authorOrOrg: 'Festival de Cannes' },
    ],
  },
  {
    id: 'chapter-09',
    order: 9,
    era: '1943–1952',
    yearStart: 1943,
    yearEnd: 1952,
    title: '意大利新现实主义',
    englishTitle: 'Italian Neorealism (1943–1952)',
    summary:
      '在二战结束后的废墟与贫困之中，意大利导演被迫走出被毁坏的罗马电影城，扛着摄影机走进真实街头、起用非职业演员，却意外发起了一场彻底改写现代电影美学的伦理与艺术革命。',
    historicalBackground:
      '墨索里尼法西斯政权垮台后，意大利经济崩溃、失业率飙升、大型摄影棚遭战火破坏或用作难民营。编剧柴伐梯尼（Cesare Zavattini）与导演罗西里尼、德·西卡、维斯康蒂决心用朴素镜头直面普通人的尊严与苦难。',
    keyEvents: [
      { year: '1943', title: '维斯康蒂《沉沦》（Ossessione）先声', detail: '打破法西斯时期浮华“白色电话电影”传统，展现粗粝的意大利底层生活。' },
      { year: '1945', title: '罗西里尼《罗马，不设防的城市》', detail: '在罗马刚解放的断壁残垣中用零散拼接的过期胶片拍成，以震撼的纪实感宣告新现实主义诞生。' },
      { year: '1948', title: '德·西卡《偷自行车的人》', detail: '失业父亲与儿子在罗马街头寻车的日常悲剧，成为世界电影史最具感染力的人道主义杰作之一。' },
      { year: '1952', title: '《风烛泪》（Umberto D.）与运动转型', detail: '以近乎白描的镜头记录退休老人的尊严困境；随着意大利经济复苏，安东尼奥尼与费里尼走向心理与现代主义探索。' },
    ],
    techInnovations: [
      '全实景外拍与自然光拍摄，摆脱昂贵影棚束缚，大大降低拍片门槛。',
      '因街头收音条件有限，普遍采用后期配音（ADR），反而让摄影机在街头移动更加自由。',
    ],
    artisticFeatures: [
      '起用大量非职业演员（如工厂工人、街头孩童），保留未经雕琢的真实面孔与体态。',
      '反戏剧化的松散叙事：抛弃刻意巧合与圆满大团圆，允许生活本身的停顿与开放式结局。',
      '长镜头与景深美学：法国影评人安德烈·巴赞盛赞其尊重现实空间与时间的完整性。',
    ],
    directorIds: ['dir-rossellini', 'dir-desica', 'dir-visconti', 'dir-fellini', 'dir-antonioni'],
    workIds: ['work-rome-open-city', 'work-bicycle-thieves', 'work-umberto-d', 'work-la-strada'],
    historicalImpact:
      '证明了“没有大明星和大片场也能拍出伟大电影”，直接启迪了印度萨蒂亚吉特·雷伊、法国新浪潮、巴西新电影、伊朗新电影、台湾新电影与中国第六代导演。',
    beginnerGuide:
      '意大利新现实主义教会了全世界一个震撼人心的道理：拍电影不需要豪宅明星和完美打光，只要诚实地把镜头对准街头一个丢了自行车的父亲，就能拍出让全人类落泪的杰作。',
    furtherReading: [
      '安德烈·巴赞《电影是什么？》中《意大利电影现实主义学派》',
      '彼得·邦达内拉《意大利电影史》',
    ],
    references: [
      { title: 'What Is Cinema? Vol. II', authorOrOrg: 'André Bazin' },
      { title: 'A History of Italian Cinema', authorOrOrg: 'Peter Bondanella' },
    ],
  },
  {
    id: 'chapter-10',
    order: 10,
    era: '1950s',
    yearStart: 1950,
    yearEnd: 1959,
    title: '1950年代世界电影',
    englishTitle: 'World Cinema of the 1950s: Global Masters & Widescreen',
    summary:
      '1950年代是世界电影格局真正多极化的黄金十年。面对电视普及带来的危机，好莱坞升级宽银幕与彩色奇观；与此同时，日本、印度、瑞典、意大利的电影大师在国际电影节横空出世，打破欧美中心主义。',
    historicalBackground:
      '电视机迅速进入欧美千家万户，好莱坞观影人次大幅下滑；冷战文化对抗与亚非独立运动并行。国际电影节（威尼斯、戛纳、柏林）成为亚洲与北欧艺术大师走向世界的窗口。',
    keyEvents: [
      { year: '1951', title: '黑泽明《罗生门》获威尼斯金狮奖', detail: '震撼西方影坛，打破欧美对亚洲电影的长期无视，将日本黄金时代推向全球视野。' },
      { year: '1953', title: '小津安二郎《东京物语》与宽银幕竞赛', detail: '小津以低机位榻榻米视角铸就东方家庭伦理丰碑；同年好莱坞推出宽银幕 CinemaScope 与 3D 银幕抗衡电视。' },
      { year: '1955–1957', title: '雷伊《大地之歌》、伯格曼《第七封印》', detail: '印度现实主义诗篇与瑞典存在主义思辨相继问世，极大拓宽了电影的哲学与文化疆域。' },
      { year: '1958–1959', title: '希区柯克《迷魂记》与《西北偏北》', detail: '在商业悬疑框架内实现心理迷恋与现代形式美学的登峰造极。' },
    ],
    techInnovations: [
      '宽银幕格式（CinemaScope 2.35:1、VistaVision、70mm）与立体声全面推广，强化影院独有的沉浸奇观。',
      '彩色胶片成本下降（伊士曼彩色普及），彩色电影占比大幅跃升。',
    ],
    artisticFeatures: [
      '东方电影美学确立世界地位：黑泽明的动态叙事、小津的克制空镜与“物哀”、沟口健二的流动长镜头。',
      '欧洲现代作者电影萌芽：伯格曼拷问信仰与孤独，费里尼由写实转向梦境马戏，布列松提炼极简“模特表演”。',
      '好莱坞进入盛极而衰的晚熟期：道格拉斯·瑟克家庭通俗剧、尼古拉斯·雷青春反叛与希区柯克心理杰作。',
    ],
    directorIds: ['dir-kurosawa', 'dir-ozu', 'dir-mizoguchi', 'dir-bergman', 'dir-hitchcock', 'dir-satyajitray', 'dir-bresson', 'dir-donen', 'dir-lumet'],
    workIds: ['work-rashomon', 'work-seven-samurai', 'work-tokyo-story', 'work-ugetsu', 'work-pather-panchali', 'work-seventh-seal', 'work-wild-strawberries', 'work-vertigo', 'work-12-angry-men', 'work-singin-in-the-rain'],
    historicalImpact:
      '真正意义上的“世界电影史”自此成型——观众第一次意识到，东京的巷弄、加尔各答的乡野与斯德哥尔摩的孤岛，同样矗立着与好莱坞分庭抗礼的电影艺术高峰。',
    beginnerGuide:
      '1950年代是全球电影大师大爆发的时代：日本有黑泽明和小津，瑞典有伯格曼，印度有雷伊，好莱坞有巅峰期的希区柯克。如果你要挑一个年代补经典，50年代几乎每部代表作都是教科书级别。',
    furtherReading: [
      '唐纳德·里奇《日本电影一百年》',
      '大卫·波德维尔《小津与电影诗学》',
    ],
    references: [
      { title: 'A Hundred Years of Japanese Film', authorOrOrg: 'Donald Richie' },
      { title: 'Criterion Collection Essay Archives', authorOrOrg: 'The Criterion Collection' },
    ],
  },
  {
    id: 'chapter-11',
    order: 11,
    era: '1958–1964',
    yearStart: 1958,
    yearEnd: 1964,
    title: '法国新浪潮',
    englishTitle: 'French New Wave (La Nouvelle Vague)',
    summary:
      '一群在巴黎电影资料馆看片长大的年轻影评人，拿起轻便摄影机冲上街头，猛烈抨击保守僵化的“优质传统”，提出了影响至今的“作者论（Auteur Theory）”，彻底解放了现代电影的拍法与观念。',
    historicalBackground:
      '战后法国迎来婴儿潮青年文化崛起，戴高乐政府推出鼓励青年导演处女作的“预付票房补贴（Avance sur recettes）”政策。安德烈·巴赞创办的《电影手册（Cahiers du Cinéma）》聚集了特吕弗、戈达尔、侯麦、夏布洛尔与里维特；同时“左岸派”瓦尔达、雷乃、阿兰·罗布-格里耶也展开现代文学式影像实验。',
    keyEvents: [
      { year: '1954', title: '特吕弗发表《法国电影的某种倾向》', detail: '猛烈批评依赖编剧改编文学名著的“爸爸的电影”，呼唤导演成为用摄影机写作的“作者”。' },
      { year: '1959', title: '《四百击》与《广岛之恋》惊艳戛纳', detail: '27岁的特吕弗凭自传性处女作获戛纳最佳导演，阿伦·雷乃以记忆蒙太奇革新现代时间叙事。' },
      { year: '1960', title: '戈达尔《精疲力尽》（À bout de souffle）颠覆语法', detail: '大量手持摄影、自然光实景、打破第四面墙与标志性的“跳切（Jump Cut）”，向古典连续性剪辑宣战。' },
      { year: '1962', title: '阿涅斯·瓦尔达《五至七时的克莱奥》', detail: '以近乎实时流逝的两个小时，细腻刻画女性主体意识与存在焦虑。' },
    ],
    techInnovations: [
      '轻型手持摄影机（Éclair Cameflex / Coutant）与高感光胶片，无须大型灯光车即可在真实公寓与香榭丽舍街头拍摄。',
      '便携式 Nagra 同步录音机实现街头同期收音。',
    ],
    artisticFeatures: [
      '跳切（Jump Cut）、即兴对白、长跟拍、角色直视镜头说话、充满影迷致敬与自我反指（Meta-cinema）。',
      '低成本制作解放了创作自由：无需向大制片厂妥协，导演像作家握笔一样掌握电影风格（“摄影机自来水笔”）。',
      '关注当代青年的迷惘、爱情、自由与都市漂泊，结尾常保留定格或悬置（如《四百击》海边定格）。',
    ],
    directorIds: ['dir-truffaut', 'dir-godard', 'dir-varda', 'dir-rohmer', 'dir-chabrol', 'dir-melville'],
    workIds: ['work-400-blows', 'work-breathless', 'work-cleo-from-5-to-7', 'work-jules-and-jim', 'work-le-samourai'],
    historicalImpact:
      '成为全球独立电影与青年作者电影的精神图腾，直接点燃了1960年代捷克、日本、英国、巴西、波兰新浪潮以及美国新好莱坞和后来的香港、台湾新电影。',
    beginnerGuide:
      '法国新浪潮就像是电影界的“摇滚乐革命”：一群20多岁的超级影迷嫌老派电影太端着、太假，干脆借来轻便机器上街即兴开拍，故意把镜头剪得“跳来跳去”，结果意外让全世界电影年轻了二十岁。',
    furtherReading: [
      '理查德·诺伊珀特《法国新浪潮电影史》',
      '弗朗索瓦·特吕弗《希区柯克与特吕弗对话录》',
    ],
    references: [
      { title: 'A History of the French New Wave Cinema', authorOrOrg: 'Richard Neupert' },
      { title: 'Cahiers du Cinéma Anthology', authorOrOrg: 'Jim Hillier (BFI)' },
    ],
  },
  {
    id: 'chapter-12',
    order: 12,
    era: '1960s',
    yearStart: 1960,
    yearEnd: 1969,
    title: '1960年代电影革命',
    englishTitle: 'Global Modernism & 1960s Film Revolutions',
    summary:
      '法国新浪潮的火种在1960年代迅速燃遍五大洲。意大利现代主义三杰、日本新浪潮、英国厨房水槽现实主义、捷克新浪潮、巴西新电影与苏联诗意电影共同把电影推向现代艺术思辨的巅峰。',
    historicalBackground:
      '1960年代是反战运动、民权运动、殖民地独立、女性解放与1968年五月风暴激荡的年代。全球年轻人质疑传统权威，电影成为探讨疏离感、政治反叛与现代人类精神危机最敏锐的媒介。',
    keyEvents: [
      { year: '1960–1966', title: '欧洲现代主义群峰并峙', detail: '费里尼《甜蜜的生活》《八部半》、安东尼奥尼《奇遇》《放大》、伯格曼《假面》深入潜意识与现代疏离。' },
      { year: '1960–1968', title: '多国“新浪潮”齐发', detail: '日本大岛渚与今村昌平挑战战后体制；英国自由电影聚焦北方工人阶级；捷克新浪潮与巴西“饥饿美学”崭露头角。' },
      { year: '1966–1968', title: '科幻与哲学史诗革新', detail: '塔可夫斯基拍出《安德烈·卢布廖夫》；库布里克《2001太空漫游》（1968）以极简对白和宏大视听将科幻片升格为哲学艺术。' },
      { year: '1960s', title: '武侠与意式西部类型革新', detail: '胡金铨与张彻在港台革新现代武侠美学，塞尔焦·莱昂内以“镖客三部曲”重构西部片。' },
    ],
    techInnovations: [
      '直接电影（Direct Cinema）与真实电影（Cinéma Vérité）凭轻便同步录音革新纪录片。',
      '《2001太空漫游》开创前沿狭缝扫描特效、离心机实景旋转布景与科学严谨的空间视效。',
    ],
    artisticFeatures: [
      '摒弃全知顺叙：大量使用梦境、意识流、未解之谜（如《奇遇》中失踪者从未找到）与留白。',
      '银幕上的现代都市成为精神荒原的隐喻，时间本身成为被雕刻的材料。',
      '政治电影与第三方电影（Third Cinema）探讨后殖民身份与社会不公。',
    ],
    directorIds: ['dir-fellini', 'dir-antonioni', 'dir-bergman', 'dir-tarkovsky', 'dir-kubrick', 'dir-oshima', 'dir-rocha', 'dir-leone', 'dir-forman'],
    workIds: ['work-la-dolce-vita', 'work-8-half', 'work-blow-up', 'work-persona', 'work-2001-space-odyssey', 'work-andrei-rublev', 'work-good-bad-ugly', 'work-dr-strangelove', 'work-battle-of-algiers'],
    historicalImpact:
      '奠定了当代“艺术电影（Art Cinema）”的美学范式与国际电影节审美标准，证明电影能够承载与现代文学、哲学同等深度的精神探索。',
    beginnerGuide:
      '如果说传统电影像讲得清清楚楚的通俗小说，1960年代的现代主义电影则像诗歌和梦境——有时它不给你标准答案，而是邀请你自己走进画面去感受现代人的孤独、荒诞与追问。',
    furtherReading: [
      '吉尔·德勒兹《电影2：时间-影像》导读',
      '安德烈·塔可夫斯基《雕刻时光》',
    ],
    references: [
      { title: 'Sculpting in Time', authorOrOrg: 'Andrei Tarkovsky' },
      { title: 'European Art Cinema & 1960s Modernism', authorOrOrg: 'David Bordwell / BFI' },
    ],
  },
  {
    id: 'chapter-13',
    order: 13,
    era: '1967–1980',
    yearStart: 1967,
    yearEnd: 1980,
    title: '新好莱坞',
    englishTitle: 'New Hollywood (1967–1980)',
    summary:
      '当老式好莱坞歌舞片与史诗大片接连亏损之际，一批毕业于电影学院、熟读欧洲新浪潮的年轻导演接管了片场话语权。他们把反英雄、社会批判与作者个性注入美国类型片，造就了好莱坞史上最锐利的十年。',
    historicalBackground:
      '越南战争、水门事件、肯尼迪与马丁·路德·金遇刺撕裂了美国战后共识。1968年电影分级制度（MPAA Rating System）取代沿用三十余年的《海斯法典》，允许电影直面暴力、性与体制腐败。',
    keyEvents: [
      { year: '1967', title: '《雌雄大盗》与《毕业生》引爆青年观众', detail: '打破老牌片场保守叙事，引入欧洲式剪辑节奏、流行摇滚配乐与反叛青年视角。' },
      { year: '1969', title: '《逍遥骑士》（Easy Rider）低成本奇迹', detail: '证明公路反文化题材能以极小投资撬动巨大票房，让大制片厂开始信任年轻作者导演。' },
      { year: '1972–1976', title: '作者类型片黄金高峰', detail: '科波拉《教父》、斯科塞斯《出租车司机》、波兰斯基《唐人街》、吕美特《热天午后》连番问世。' },
      { year: '1975–1977', title: '《大白鲨》与《星球大战》开启暑期大片模式', detail: '斯皮尔伯格与乔治·卢卡斯以全国同步大规模开画和电视广告轰炸创造现代 Blockbuster 商业范式；1980年《天堂之门》惨败加速了导演中心制的终结。' },
    ],
    techInnovations: [
      '斯坦尼康（Steadicam）摄影机稳定器发明并在1976年后迅速普及，实现如履平地的流畅移动跟拍。',
      '杜比立体声（Dolby Stereo）与现代动作控制特效摄影（工业光魔 ILM 成立）。',
    ],
    artisticFeatures: [
      '反英雄（Anti-hero）主角取代传统完美英雄：孤独、执拗、充满道德矛盾。',
      '开放或悲凉的结局、粗粝的街头实景质感、真实自然的重叠对白（如罗伯特·奥特曼）。',
      '把法国新浪潮的自由精神与好莱坞经典黑帮、惊悚、西部、战争类型完美嫁接。',
    ],
    directorIds: ['dir-coppola', 'dir-scorsese', 'dir-spielberg', 'dir-lucas', 'dir-altman', 'dir-depalma', 'dir-lumet', 'dir-malick', 'dir-cassavetes'],
    workIds: ['work-godfather', 'work-godfather-2', 'work-taxi-driver', 'work-chinatown', 'work-jaws', 'work-star-wars', 'work-apocalypse-now', 'work-one-flew-over', 'work-dog-day-afternoon'],
    historicalImpact:
      '既留下了《教父》《出租车司机》等美国电影史上最具艺术深度的作品，又在尾声意外孕育了统治此后四十年的“高概念商业大片（Blockbuster）”模式。',
    beginnerGuide:
      '新好莱坞的神奇之处在于：这短短十几年里，大制片厂因为不知道年轻人爱看什么，罕见地把巨大预算和创作自由交给了科波拉、斯科塞斯、斯皮尔伯格这批电影学院毕业生。',
    furtherReading: [
      '彼得·比斯金德《逍遥骑士与愤怒的公牛》',
      '马克·哈里斯《革命的画面》',
    ],
    references: [
      { title: 'Easy Riders, Raging Bulls', authorOrOrg: 'Peter Biskind' },
      { title: 'Pictures at a Revolution', authorOrOrg: 'Mark Harris' },
    ],
  },
  {
    id: 'chapter-14',
    order: 14,
    era: '1970s',
    yearStart: 1970,
    yearEnd: 1979,
    title: '1970年代世界电影',
    englishTitle: 'World Cinema of the 1970s: New German, Political & Genre Waves',
    summary:
      '在新好莱坞之外，1970年代的世界影坛同样风云激荡。新德国电影直面纳粹历史与战后冷漠，香港功夫片凭李小龙风靡全球，拉美、苏联与中欧作者持续探索政治与精神深度。',
    historicalBackground:
      '1973年石油危机冲击全球经济，西方战后福利繁荣受挫；德国战后一代公开质问父辈在纳粹时期的沉默；亚洲新兴经济体（香港、日本、韩国、印度）本土类型电影工业进入高产期。',
    keyEvents: [
      { year: '1970–1979', title: '新德国电影“四杰”崛起', detail: '法斯宾德、赫尔佐格、文德斯、施隆多夫以电视资助体系为依托，拍出《恐惧吞噬灵魂》《天谴》《公路之王》《铁皮鼓》。' },
      { year: '1971–1973', title: '香港功夫片震撼世界', detail: '李小龙主演《唐山大兄》《精武门》《龙争虎斗》将华人功夫动作美学推向全球主流视野。' },
      { year: '1972–1979', title: '塔可夫斯基诗意高峰与意大利政治电影', detail: '塔可夫斯基推出《索拉里斯》《镜子》《潜行者》；贝托鲁奇、贝洛基奥等以宏大影像解剖历史与阶级。' },
      { year: '1979', title: '香港新浪潮启幕与澳洲新浪潮兴起', detail: '许鞍华《疯劫》、徐克《蝶变》开启香港新锐导演时代；澳洲《疯狂的麦克斯》展现粗粝类型活力。' },
    ],
    techInnovations: [
      '电视台深度介入欧洲艺术电影投资（如德国 ZDF/WDR），建立公共广播反哺作者电影的新模式。',
      '便携摄影与自然低照度胶片推动低成本独立电影在多国蓬勃生长。',
    ],
    artisticFeatures: [
      '德国新电影混合布莱希特间离效果、美国好莱坞通俗剧致敬与冷峻社会解剖。',
      '香港动作片探索出独特的高节奏武术编排、实战打击感与写实/写意交错的剪辑美学。',
      '苏联与东欧电影借科幻、历史寓言规避审查，创造极高密度的哲学诗意。',
    ],
    directorIds: ['dir-fassbinder', 'dir-herzog', 'dir-wenders', 'dir-tarkovsky', 'dir-erice', 'dir-tsuihark', 'dir-annhui'],
    workIds: ['work-ali-fear-eats-soul', 'work-aguirre', 'work-stalker', 'work-mirror', 'work-spirit-of-the-beehive', 'work-a-touch-of-zen'],
    historicalImpact:
      '巩固了公共基金与电视台扶持作者电影的欧洲模式，同时开启了华语动作片和亚洲新兴作者走向世界银幕的大潮。',
    beginnerGuide:
      '70年代不只是好莱坞的天下：德国年轻人在银幕上追问历史伤痛，苏联大师塔可夫斯基用镜头写诗，而中国香港的武侠和功夫片开始让全世界观众惊叹东方身体美学的魅力。',
    furtherReading: [
      '托马斯·埃尔塞瑟《新德国电影史》',
      '大卫·波德维尔《香港电影的秘密》',
    ],
    references: [
      { title: 'New German Cinema: A History', authorOrOrg: 'Thomas Elsaesser' },
      { title: 'Planet Hong Kong: Popular Cinema and the Art of Entertainment', authorOrOrg: 'David Bordwell' },
    ],
  },
  {
    id: 'chapter-15',
    order: 15,
    era: '1980s',
    yearStart: 1980,
    yearEnd: 1989,
    title: '1980年代商业电影与亚洲电影',
    englishTitle: '1980s Blockbusters & The Rise of East Asian Cinema',
    summary:
      '1980年代呈现出鲜明的双峰图景：一方面，好莱坞高概念娱乐大片与家用录像带（VHS）重塑全球娱乐消费；另一方面，中国大陆第五代、台湾新电影、香港商业黄金时代与日本动画大师集体腾飞，成为世界影史最耀眼的新重心。',
    historicalBackground:
      '欧美进入新自由主义消费时代，大型多厅影院（Multiplex）与录像带租赁市场令电影收入倍增；东亚地区经历改革开放、经济腾飞与社会转型，强烈的历史反思与现代都市焦虑催生了一大批重量级华语与日影杰作。',
    keyEvents: [
      { year: '1982–1985', title: '好莱坞高概念科幻与流行娱乐巅峰', detail: '《银翼杀手》《E.T.外星人》《终结者》《回到未来》奠定赛博朋克与现代合家欢/科幻工业范式。' },
      { year: '1984–1987', title: '中国第五代与台湾新电影惊艳国际', detail: '陈凯歌《黄土地》、张艺谋《红高粱》以强烈造型色彩震惊影坛；侯孝贤《童年往事》《悲情城市》、杨德昌《恐怖分子》重塑东方现代主义长镜头美学。' },
      { year: '1985–1988', title: '吉卜力工作室成立与日本动画封神', detail: '宫崎骏与高畑勋创立吉卜力，《天空之城》《龙猫》《萤火虫之墓》以及大友克洋《阿基拉》证明动画同样是严肃电影艺术。' },
      { year: '1986–1989', title: '香港商业类型黄金年代', detail: '吴宇森《英雄本色》、徐克武侠奇幻、成龙动作喜剧与关锦鹏文艺片并驾齐驱，被誉为“东方好莱坞”。' },
    ],
    techInnovations: [
      '家用录像带（VHS）与有线电视普及，让影迷能在家反复拉片学习，也为独立小众片开辟了二次发行生命。',
      '早期计算机图形（CGI）开始在《电子世界争霸战》《深渊》中试水；赛博朋克视觉设计在《银翼杀手》达到实拍模型与霓虹光影的巅峰。',
    ],
    artisticFeatures: [
      '好莱坞强化“高概念（High Concept）”——一句话即可讲清钩子、易营销、重视听奇观与续集开发。',
      '华语电影三重奏：大陆第五代的民族寓言与强烈视觉造型、台湾新电影的冷静凝视与历史记忆、香港电影的极致娱乐与都市浪漫。',
      '伊朗阿巴斯与欧洲基耶斯洛夫斯基、阿莫多瓦开启各自独特的民族现代美学。',
    ],
    directorIds: ['dir-spielberg', 'dir-ridley-scott', 'dir-cameron', 'dir-miyazaki', 'dir-takahata', 'dir-zhangyimou', 'dir-chenkaige', 'dir-houhsiaohsien', 'dir-edwardyang', 'dir-johnwoo', 'dir-tsuihark', 'dir-kiarostami', 'dir-almodovar', 'dir-kieslowski'],
    workIds: ['work-blade-runner', 'work-et', 'work-back-to-the-future', 'work-yellow-earth', 'work-red-sorghum', 'work-city-of-sadness', 'work-a-better-tomorrow', 'work-my-neighbor-totoro', 'work-grave-of-the-fireflies', 'work-akira', 'work-cinema-paradiso', 'work-paris-texas', 'work-where-is-friends-house'],
    historicalImpact:
      '东亚电影正式跃居世界艺术电影与流行类型片的双核心，录像带文化的普及则直接培养出1990年代以昆汀·塔伦蒂诺为代表的“录像带影迷一代”导演。',
    beginnerGuide:
      '80年代看世界电影有两条最迷人的主线：一条是好莱坞把科幻、动作娱乐做到了极致（《回到未来》《银翼杀手》）；另一条则是华语电影和日本动画集体井喷，中国大陆、香港、台湾与日本各自交出了载入史册的巅峰答卷。',
    furtherReading: [
      '焦雄屏《改变历史的那五年：台湾新电影》',
      '戴锦华《雾中风景：中国电影文化 1978–1998》',
    ],
    references: [
      { title: 'Planet Hong Kong / Taiwan New Cinema Archives', authorOrOrg: '国家电影及视听文化中心（TFAI）' },
      { title: '雾中风景：中国电影文化 1978–1998', authorOrOrg: '戴锦华' },
    ],
  },
  {
    id: 'chapter-16',
    order: 16,
    era: '1990s',
    yearStart: 1990,
    yearEnd: 1999,
    title: '1990年代独立电影与全球化',
    englishTitle: '1990s Independent Cinema, CGI Dawn & Globalization',
    summary:
      '冷战结束后，世界电影进入独立精神与数字特效齐飞的十年。美国圣丹斯独立潮与后现代叙事崛起，丹麦道格玛95宣言反璞归真，王家卫、李安、阿巴斯与新诞生的韩国新电影在国际舞台熠熠生辉。',
    historicalBackground:
      '冷战终结加速了跨国合拍、国际电影节网络与资本全球化。韩国在1990年代后期废除电影事前审查制度并迎来本土财团与风险资本涌入，为21世纪初韩国电影井喷埋下引擎。',
    keyEvents: [
      { year: '1991–1994', title: '华语艺术黄金顶峰与独立美学爆发', detail: '杨德昌《牯岭街少年杀人事件》、陈凯歌《霸王别姬》、王家卫《重庆森林》、李安“父亲三部曲”享誉国际。' },
      { year: '1993–1999', title: '数字特效与全电脑动画里程碑', detail: '《侏罗纪公园》（1993）证明数字恐龙可假乱真；皮克斯《玩具总动员》（1995）成为首部全电脑三维动画长片；《黑客帝国》（1999）以子弹时间颠覆动作语法。' },
      { year: '1994', title: '昆汀《低俗小说》重塑独立电影版图', detail: '非线性环形叙事、流行文化拼贴与机锋对白在戛纳摘得金棕榈并创造独立片票房奇迹。' },
      { year: '1995–1999', title: '道格玛95、第六代与中国/伊朗/韩国新锐', detail: '拉斯·冯·提尔与温特伯格发起极简“道格玛95”；中国贾樟柯、娄烨等以纪实镜头关注转型期个体；韩国《生死谍变》（1999）开启韩国本土商业大片时代。' },
    ],
    techInnovations: [
      '电脑生成图像（CGI）突破写实门槛，非线性数字剪辑软件（Avid）逐步取代胶片剪辑台。',
      'DVD 光盘问世，画质与导演评论音轨进一步推动全球影迷文化。',
    ],
    artisticFeatures: [
      '后现代非线性结构、互文致敬与黑色幽默大行其道（昆汀、科恩兄弟、大卫·芬奇）。',
      '极简主义纪实美学与高度风格化视听美学并存：一边是伊朗阿巴斯与道格玛95的手持朴素，一边是王家卫抽帧慢镜与《黑客帝国》赛博动作。',
      '全球化视野下的身份认同、移民与都市漂泊成为跨国重要母题。',
    ],
    directorIds: ['dir-tarantino', 'dir-fincher', 'dir-coen', 'dir-wongkarwai', 'dir-anglee', 'dir-edwardyang', 'dir-chenkaige', 'dir-jiazhangke', 'dir-vontrier', 'dir-kiarostami', 'dir-kon', 'dir-stephenchow'],
    workIds: ['work-pulp-fiction', 'work-shawshank', 'work-schindlers-list', 'work-jurassic-park', 'work-matrix', 'work-se7en', 'work-brighter-summer-day', 'work-farewell-my-concubine', 'work-chungking-express', 'work-taste-of-cherry', 'work-perfect-blue', 'work-toy-story', 'work-celebration'],
    historicalImpact:
      '完成了从传统模拟工业向数字与全球独立生态的过渡，确立了至今仍影响观众审美的“高智商烧脑叙事”“独立作者片”与“视效大片”三大支柱。',
    beginnerGuide:
      '许多影迷心中“最神仙打架的年份”正是1994年与1999年。《霸王别姬》《低俗小说》《肖申克的救赎》《重庆森林》《黑客帝国》都在这十年诞生，既有天马行空的叙事，也有第一代震撼世界的电脑特效。',
    furtherReading: [
      '彼得·比斯金德《下坡路与奇迹：独立电影如何改变好莱坞》',
      '大卫·波德维尔《电影叙事的艺术》关于网络叙事与拼图电影的讨论',
    ],
    references: [
      { title: 'Down and Dirty Pictures: Miramax, Sundance, and the Rise of Independent Film', authorOrOrg: 'Peter Biskind' },
      { title: 'Sundance Institute & Cannes 1990s Archives', authorOrOrg: 'Sundance / Festival de Cannes' },
    ],
  },
  {
    id: 'chapter-17',
    order: 17,
    era: '2000s',
    yearStart: 2000,
    yearEnd: 2009,
    title: '2000年代数字电影',
    englishTitle: 'The Digital Revolution of the 2000s',
    summary:
      '进入21世纪第一个十年，电影完成了百余年来最大的一次媒介迁移：数字摄影机、数字中间片调色（DI）、动作捕捉和数字放映逐步取代传统35mm化学胶片。与此同时，韩国电影、墨西哥三杰与华语大片在国际舞台大放异彩。',
    historicalBackground:
      '“9·11”事件改变了全球地缘政治与安全心理，银幕上的英雄与国家叙事更加幽暗反思。同时，宽带互联网普及冲击了DVD实体租售市场，而中国等新兴市场开启影院建设高速扩张期。',
    keyEvents: [
      { year: '2000–2003', title: '华语与东亚美学再攀高峰', detail: '王家卫《花样年华》、杨德昌《一一》、李安《卧虎藏龙》、宫崎骏《千与千寻》、奉俊昊《杀人回忆》与朴赞郁《老男孩》接连震撼世界。' },
      { year: '2001–2003', title: '《指环王》三部曲重定义奇幻工业标准', detail: '彼得·杰克逊结合微缩实景、动作捕捉（咕噜）与群体仿真软件，打造影史级史诗制作标杆。' },
      { year: '2008', title: '超级英雄宇宙萌芽与《蝙蝠侠：黑暗骑士》', detail: '诺兰将漫画英雄拍成深沉都市犯罪史诗；同年漫威推出《钢铁侠》，埋下漫威电影宇宙（MCU）种子。' },
      { year: '2009', title: '卡梅隆《阿凡达》引爆数字 3D 影院改造', detail: '全面应用表演捕捉与虚拟摄影系统，推动全球影院在数年内迅速淘汰胶片放映机、全面转向数字放映（DCP）。' },
    ],
    techInnovations: [
      '数字摄影机（如 Viper、RED ONE、Arri Alexa 前身）与数字中间片调色（Digital Intermediate）彻底改写后期流程。',
      '表演捕捉（Performance Capture）与真实感数字角色技术成熟。',
      'IMAX 与数字 3D 影厅在全球迅速普及，成为对抗家庭下载与流媒体的关键体验壁垒。',
    ],
    artisticFeatures: [
      '韩国新电影将极致的商业类型执行力与尖锐社会现实批评完美结合。',
      '数字摄影大幅降低独立纪录片与低成本剧情片门槛（如中国第六代贾樟柯的《三峡好人》）。',
      '心理迷宫叙事（《记忆碎片》《穆赫兰道》《暖暖内含光》）与多线跨国叙事（《通天塔》）蔚然成风。',
    ],
    directorIds: ['dir-nolan', 'dir-bongjoonho', 'dir-parkchanwook', 'dir-leechangdong', 'dir-wongkarwai', 'dir-edwardyang', 'dir-anglee', 'dir-miyazaki', 'dir-lynch', 'dir-cuaron', 'dir-deltoro', 'dir-inarritu', 'dir-cameron', 'dir-jiazhangke'],
    workIds: ['work-in-the-mood-for-love', 'work-yi-yi', 'work-crouching-tiger', 'work-spirited-away', 'work-memories-of-murder', 'work-oldboy', 'work-mulholland-drive', 'work-lotr-fellowship', 'work-dark-knight', 'work-no-country', 'work-there-will-be-blood', 'work-city-of-god', 'work-pan-labyrinth', 'work-avatar'],
    historicalImpact:
      '终结了延续逾百年的胶片放映垄断，电影从化学物质载体转变为数字比特流，同时为接下来十年的流媒体革命和全球化类型融合做好技术铺垫。',
    beginnerGuide:
      '2000年代是电影告别“真实胶片卷”、迈入“电脑数字时代”的分水岭。这一时期既诞生了《指环王》《阿凡达》《黑暗骑士》这样的技术工业巅峰，也见证了韩国电影和华语大师在国际舞台大放异彩。',
    furtherReading: [
      '列夫·马诺维奇《新媒体的语言》关于数字电影章节',
      '大卫·波德维尔《潘多拉的数字盒子》（Pandora’s Digital Box）',
    ],
    references: [
      { title: 'Pandora’s Digital Box: Films, Files, and the Future of Movies', authorOrOrg: 'David Bordwell' },
      { title: 'Korean Film Council (KOFIC) 2000s Historical Reports', authorOrOrg: 'KOFIC' },
    ],
  },
  {
    id: 'chapter-18',
    order: 18,
    era: '2010s',
    yearStart: 2010,
    yearEnd: 2019,
    title: '2010年代流媒体与商业电影',
    englishTitle: '2010s: Streaming Platforms, Franchises & New Voices',
    summary:
      '2010年代见证了全球院线被超级英雄宇宙与大型 IP 续集主导，与此同时，Netflix 等流媒体平台强势介入电影与高品质剧集制作，改写了“什么是电影”与“在哪看电影”的边界；2019年《寄生虫》打破英语霸权则成为全球化转折点。',
    historicalBackground:
      '移动互联网与高速宽带全面普及，家庭观影习惯从电视台与光盘转向按需订阅流媒体（SVOD）。中国票房市场高速跃升为世界第二大电影市场，女性导演、少数族裔与非英语作者在国际主流舞台的话语权显著提升。',
    keyEvents: [
      { year: '2010–2019', title: '电影宇宙与高概念实拍对抗', detail: '漫威电影宇宙重塑全球商业票房生态；诺兰（《盗梦空间》《星际穿越》）、乔治·米勒（《疯狂的麦克斯4》）、维伦纽瓦坚持胶片/大银幕实拍美学。' },
      { year: '2011–2018', title: '伊朗、日本与拉美艺术新高峰', detail: '阿斯哈·法哈蒂《一次别离》、是枝裕和《小偷家族》、阿方索·卡隆《罗马》在各大国际影展斩获最高荣誉。' },
      { year: '2015–2019', title: '流媒体冲击院线窗口期与奥斯卡格局', detail: 'Netflix 出品《罗马》《爱尔兰人》，与传统影院围绕“院线窗口期（Theatrical Window）”爆发激烈博弈；独立厂牌 A24 以鲜明审美崛起。' },
      { year: '2019', title: '奉俊昊《寄生虫》登顶戛纳并横扫奥斯卡', detail: '成为奥斯卡历史上首部获得最佳影片的非英语电影，象征全球观影视野的历史性突破。' },
    ],
    techInnovations: [
      '4K HDR、杜比全景声（Dolby Atmos）与高帧率数字摄影成为行业高端配置。',
      '大数据推荐算法开始深度参与流媒体立项、发行与全球多语种同步上线策略。',
    ],
    artisticFeatures: [
      '中等预算成人剧情片在院线受挤压，部分转向有限剧集（Limited Series）与流媒体平台，催生“电影级剧集”时代。',
      '多元作者美学：A24 风格化的心理恐怖与成长电影、韩剧类型化精耕、中国商业类型工业（如科幻《流浪地球》）快速成长。',
      '大银幕体验走向两极：要么极致视听奇观，要么高度凝练的作者情感共鸣。',
    ],
    directorIds: ['dir-bongjoonho', 'dir-nolan', 'dir-villeneuve', 'dir-koreeda', 'dir-farhadi', 'dir-cuaron', 'dir-chazelle', 'dir-gerwig', 'dir-peele', 'dir-barry-jenkins'],
    workIds: ['work-parasite', 'work-inception', 'work-interstellar', 'work-mad-max-fury-road', 'work-a-separation', 'work-shoplifters', 'work-roma', 'work-moonlight', 'work-whiplash', 'work-get-out', 'work-arrival', 'work-the-handmaiden', 'work-burning', 'work-wandering-earth'],
    historicalImpact:
      '彻底打破了“电影只能在影院看”的百年惯性，同时通过流媒体全球同步字幕推送，让非英语佳作（尤其是韩国电影与剧集）以前所未有的速度抵达全球普通观众。',
    beginnerGuide:
      '2010年代你可以明显感受到两种拉扯：影院里漫威和大片越来越宏大，手机和客厅里 Netflix 剧集越拍越像电影；而就在十年末尾，一部韩语片《寄生虫》拿走奥斯卡最佳影片，宣告了“字幕不再是阻碍”。',
    furtherReading: [
      '惠勒·温斯顿·迪克森《流媒体：电影如何改变屏幕》',
      '《电影手册》与《视与听》（Sight & Sound）2010年代回顾特辑',
    ],
    references: [
      { title: 'Academy of Motion Picture Arts and Sciences (92nd Oscars Records)', authorOrOrg: 'AMPAS' },
      { title: 'Sight & Sound Best Films of the 2010s', authorOrOrg: 'British Film Institute' },
    ],
  },
  {
    id: 'chapter-19',
    order: 19,
    era: '2020s',
    yearStart: 2020,
    yearEnd: 2026,
    title: '2020年代电影工业',
    englishTitle: 'Film Industry of the 2020s: Restructuring & New Formats',
    summary:
      '全球疫情、好莱坞演员工会与编剧工会历史性罢工、流媒体从“烧钱拉新”转向盈利考核，以及虚拟制片和生成式 AI 的冲击，共同把2020年代塑造成百年影史罕见的深度结构重塑期。',
    historicalBackground:
      '2020年疫情令全球影院大面积停摆，被迫缩短传统院线窗口期；疫情后观众回归更具选择性，“事件化大银幕体验（Event Cinema）”成为影院复苏关键。与此同时，竖屏短剧在中美及东南亚异军突起，争夺碎片化注意力。',
    keyEvents: [
      { year: '2020–2021', title: '疫情冲击与流媒体全球爆款', detail: '传统院线承压，而韩国剧集《鱿鱼游戏》等流媒体原创作品创下跨文化传播现象级纪录。' },
      { year: '2022–2023', title: '跨文化独立黑马与“事件电影”复苏', detail: '《瞬息全宇宙》《坠落的审判》以及2023年“芭本海默（Barbenheimer）”现象证明原创视野与大银幕胶片/IMAX仪式感依然拥有强大号召力。' },
      { year: '2023', title: '好莱坞编剧工会（WGA）与演员工会（SAG-AFTRA）双罢工', detail: '围绕流媒体剩余版税透明化与 AI 肖像/剧本使用边界展开历史性谈判，确立首批行业劳工保护条款。' },
      { year: '2024–2026', title: '虚拟制片、AI 辅助与竖屏微短剧并行', detail: 'LED 虚拟摄影棚普及，AI 深度介入概念设计、后期修复与本地化配音；中国及海外竖屏短剧形成独立高频消费生态。' },
    ],
    techInnovations: [
      'LED 虚拟影棚（Volume / ICVFX）结合游戏引擎实时渲染背景光影，减少纯绿幕盲演难题。',
      'AI 工具辅助前期分镜、预演、降噪修复、多语种口型对齐与特效加速，同时也引发版权与创作伦理大讨论。',
    ],
    artisticFeatures: [
      '国际作者视野进一步多元化：滨口龙介《驾驶我的车》、茹斯汀·特里耶《坠落的审判》、席琳·宋《过往人生》展现细腻跨文化文本。',
      '观众对公式化续集产生审美疲劳，更具鲜明作者印记与原创概念的作品重新获得口碑红利。',
      '长片、精品短剧集与超短竖屏剧形成截然不同的节奏语法与屏幕美学。',
    ],
    directorIds: ['dir-hamaguchi', 'dir-nolan', 'dir-villeneuve', 'dir-gerwig', 'dir-sciamma'],
    workIds: ['work-drive-my-car', 'work-dune', 'work-oppenheimer', 'work-everything-everywhere', 'work-anatomy-of-a-fall', 'work-past-lives', 'work-squid-game'],
    historicalImpact:
      '正在重新界定“影院作为公共文化仪式空间”的不可替代性，同时考验人类创作者在算法推荐与生成式技术浪潮中守护原创情感的能力。',
    beginnerGuide:
      '你此刻正生活在电影史的第19章里：超级英雄不再稳赚不赔，《奥本海默》这样的严肃传记片靠 IMAX 仪式感照样引爆全球，同时手机上的几分钟短剧和 AI 工具正在改写影视行业的明天。',
    furtherReading: [
      'WGA / SAG-AFTRA 2023 年劳资协议关于 AI 条款公开摘要',
      'MPA（美国电影协会）与各国电影局年度市场白皮书（截至 2026 年整理）',
    ],
    references: [
      { title: 'Motion Picture Association (MPA) THEME Reports', authorOrOrg: 'MPA' },
      { title: 'Cannes & Academy Awards 2020–2026 Official Records', authorOrOrg: 'Festival de Cannes / AMPAS' },
    ],
  },
  {
    id: 'chapter-20',
    order: 20,
    era: '面向未来',
    yearStart: 2026,
    yearEnd: 2050,
    title: '电影艺术的未来',
    englishTitle: 'The Future of Cinema as an Art Form',
    summary:
      '从1895年煤气灯下的黑白颤动画面到今天的沉浸空间计算与人工智能，技术载体不断更迭，但电影一百三十年来最恒久的核心从未改变——在黑暗中与陌生人共享他人的时间、目光与心跳。',
    historicalBackground:
      '面对短视频注意力碎片化、生成式视频模型迭代以及空间计算头显（XR/Spatial Video）的发展，电影再次站在类似“有声革命”“电视冲击”与“数字转型”时的十字路口。历史表明，每一次媒介危机最终都激发了新的美学形态。',
    keyEvents: [
      { year: '趋势一', title: '人机协作与“真实人类痕迹”的溢价', detail: '当合成影像变得极其廉价，源于真实生命经验的剧作视角、演员脆弱微表情与实拍物理质感反而愈发珍贵。' },
      { year: '趋势二', title: '影院进化为策展式公共文化客厅', detail: '经典胶片修复重映、导演映后谈、影展社群与高端巨幕体验让实体影院超越单纯播放终端，回归集体共情仪式。' },
      { year: '趋势三', title: '多形态叙事并行共存', detail: '院线长片、电影级限定剧、交互式影像与空间叙事不再彼此消灭，而是形成类似小说、短篇、戏剧并存的文化生态。' },
      { year: '趋势四', title: '全球南方与跨语种影人持续崛起', detail: '轻量化制作工具让东南亚、拉美、非洲与独立青年创作者更易发声，世界电影地图将比过去任何时代都更加丰富。' },
    ],
    techInnovations: [
      '生成式 AI 辅助制作工作流与数字资产版权溯源标准（如内容凭证 C2PA）并行发展。',
      '4K/8K 电影档案数字化修复技术让百年前濒危默片与孤本胶片得以重见天日。',
      '实时渲染引擎与空间音频持续拓宽沉浸式叙事边界。',
    ],
    artisticFeatures: [
      '回归电影本体价值：时间雕刻、共情能力、视听节奏与伦理凝视。',
      '“看懂电影史”不再是学究专利，而是每位观众在海量算法影像中保持独立审美的指南针。',
    ],
    directorIds: ['dir-lumiere', 'dir-godard', 'dir-tarkovsky', 'dir-bongjoonho', 'dir-villeneuve'],
    workIds: ['work-workers-leaving', 'work-cinema-paradiso', 'work-2001-space-odyssey', 'work-parasite', 'work-drive-my-car'],
    historicalImpact:
      '提醒每一位电影学习者：技术决定了影像如何被制造，但只有历史视野、文化自觉与人文关怀，决定了一部作品能否在五十年后依然打动人心。',
    beginnerGuide:
      '走到这里，你已经用全景视野跨越了一百三十余年的世界电影长河！电影每隔二三十年就被预言“要消亡”，可它每次都蜕变出更迷人的样子——只要人类还需要故事和梦，电影就不会老去。',
    furtherReading: [
      '马丁·斯科塞斯《电影艺术的未来与修复使命》（The Film Foundation 演讲文集）',
      '国际电影资料馆联合会（FIAF）电影保存与数字修复指南',
    ],
    references: [
      { title: 'FIAF Film Preservation & Archiving Principles', authorOrOrg: 'International Federation of Film Archives' },
      { title: 'The Film Foundation Archival Lectures', authorOrOrg: 'The Film Foundation' },
    ],
  },
];

import type { CountryHistoryEntry } from '../types/cinema';

export const COUNTRIES: CountryHistoryEntry[] = [
  {
    id: 'usa',
    nameZh: '美国',
    nameEn: 'United States',
    regionGroup: 'americas',
    mapPos: { x: 195, y: 205 },
    arrivalAndBirth:
      '1891年爱迪生实验室发明视镜，1896年维他放映机在纽约开启银幕放映。早期电影中心位于纽约与新泽西，1910年代独立制片人陆续迁往加州洛杉矶好莱坞以获取充足日照与多元地貌。',
    developmentOverview:
      '从五分钱影院走向“五大三小”垂直垄断的黄金制片厂时代，再历经战后反垄断拆分、1960–70年代新好莱坞作者复兴、1980年代高概念大片与独立电影双轨并行，直至21世纪全球流媒体与漫威式 IP 宇宙主导。',
    keyPeriods: [
      { period: '1910–1929', title: '好莱坞建厂与默片语法定型', detail: '格里菲斯、卓别林、基顿奠定叙事与喜剧基石。' },
      { period: '1930–1948', title: '黄金制片厂与类型片巅峰', detail: '歌舞、西部、黑色电影、神经喜剧与《公民凯恩》并行。' },
      { period: '1967–1980', title: '新好莱坞作者狂飙', detail: '科波拉、斯科塞斯、斯皮尔伯格革新商业与艺术边界。' },
      { period: '1990–至今', title: '独立潮、数字特效与流媒体博弈', detail: '圣丹斯、A24 独立阵营与好莱坞巨制、流媒体平台共存角力。' },
    ],
    industrySystem:
      '以大型综合传媒集团（迪士尼、华纳、环球、派拉蒙、索尼）与流媒体巨头（Netflix、Apple、Amazon）为核心，辅以成熟工会体系（WGA、DGA、SAG-AFTRA）、分级制度（MPAA）与独立厂牌生态。',
    cultureAndSociety:
      '美国电影始终折射个人主义英雄神话、移民熔炉体验、种族与阶级张力、科技想象以及对“美国梦”既颂扬又反思的双重基因。',
    movementIds: ['new-hollywood'],
    directorIds: ['dir-griffith', 'dir-chaplin', 'dir-keaton', 'dir-welles', 'dir-ford', 'dir-hawks', 'dir-wilder', 'dir-kubrick', 'dir-scorsese', 'dir-coppola', 'dir-spielberg', 'dir-tarantino', 'dir-fincher', 'dir-nolan', 'dir-lynch', 'dir-coen', 'dir-pta', 'dir-wes-anderson', 'dir-gerwig'],
    workIds: ['work-citizen-kane', 'work-casablanca', 'work-godfather', 'work-taxi-driver', 'work-2001-space-odyssey', 'work-pulp-fiction', 'work-dark-knight', 'work-oppenheimer'],
    internationalImpact:
      '塑造了全球主流电影的古典叙事语法、类型片工业范式与视觉特效标准，同时也在全球文化语境中不断激发各国本土电影的对话与反抗。',
    contemporaryScene:
      '在IP续集审美疲劳后重新探索原创事件电影与独立精品厂牌，同时在 AI 版权规范、流媒体盈利与影院窗口期之间寻找新平衡。',
    references: [
      { title: 'The Classical Hollywood Cinema', authorOrOrg: 'Bordwell, Staiger & Thompson' },
      { title: 'American Film Institute (AFI) History', authorOrOrg: 'AFI' },
    ],
  },
  {
    id: 'france',
    nameZh: '法国',
    nameEn: 'France',
    regionGroup: 'europe',
    mapPos: { x: 472, y: 178 },
    arrivalAndBirth:
      '现代电影的诞生地：1895年12月28日卢米埃尔兄弟在巴黎举行首次公开售票放映；梅里爱随即在蒙特勒伊建成世界早期摄影棚，开启幻想特效传统。',
    developmentOverview:
      '早期百代与高蒙曾称霸世界市场；一战后转向艺术探索，历经1920年代印象主义与超现实主义、1930年代诗意现实主义、1958–1964年震撼全球的法国新浪潮，并依托文化例外政策长期保持欧洲最强本土电影生态。',
    keyPeriods: [
      { period: '1895–1914', title: '电影发明与全球早期霸主', detail: '卢米埃尔纪实、梅里爱奇观与百代/高蒙早期工业。' },
      { period: '1920–1939', title: '先锋探索与诗意现实主义', detail: '让·雷诺阿、马塞尔·卡尔内以忧郁诗意描绘战前法国社会。' },
      { period: '1958–1968', title: '法国新浪潮革命', detail: '特吕弗、戈达尔、瓦尔达、侯麦以作者论改写现代电影。' },
      { period: '1970–至今', title: '文化保护与国际作者沃土', detail: 'CNC 补贴与戛纳电影节令法国成为全球艺术电影的灯塔。' },
    ],
    industrySystem:
      '由法国国家电影中心（CNC）通过影票与电视台税收反哺本土及国际合拍电影（“文化例外”机制），拥有全球最密集的艺术影院网络与戛纳电影节这一国际核心平台。',
    cultureAndSociety:
      '法国社会将电影视为“第七艺术（Le Septième Art）”，拥有深厚的影评文化（《电影手册》）、电影资料馆传统与对文学思辨、性别心理的敏锐关注。',
    movementIds: ['french-impressionism', 'surrealism', 'french-new-wave'],
    directorIds: ['dir-lumiere', 'dir-melies', 'dir-renoir', 'dir-carne', 'dir-bresson', 'dir-melville', 'dir-godard', 'dir-truffaut', 'dir-varda', 'dir-rohmer', 'dir-chabrol', 'dir-tati', 'dir-claire-denis', 'dir-sciamma'],
    workIds: ['work-workers-leaving', 'work-trip-to-the-moon', 'work-rules-of-the-game', 'work-400-blows', 'work-breathless', 'work-cleo-from-5-to-7', 'work-le-samourai', 'work-portrait-of-a-lady', 'work-anatomy-of-a-fall'],
    internationalImpact:
      '不仅发明了电影放映机制，更通过“作者论”、巴赞理论与新浪潮美学，为全世界确立了把电影当成严肃艺术来研究与创作的标杆。',
    contemporaryScene:
      '保持极高的本土观影份额与跨国合拍活力，女性导演群体（如席琳·宋、瑟琳·席安玛、茹斯汀·特里耶等在法语及合拍语境中的爆发）持续引领欧洲议题。',
    references: [
      { title: 'Cinémathèque française & CNC Archives', authorOrOrg: 'La Cinémathèque française' },
    ],
  },
  {
    id: 'uk',
    nameZh: '英国',
    nameEn: 'United Kingdom',
    regionGroup: 'europe',
    mapPos: { x: 452, y: 152 },
    arrivalAndBirth:
      '1896年卢米埃尔电影机登陆伦敦，英国“布莱顿学派”发明家（乔治·阿尔伯特·史密斯、詹姆斯·威廉姆森）在1900年前后最早实验特写与镜头剪辑衔接。',
    developmentOverview:
      '长期处于“紧邻好莱坞的英语工业”与“本土现实主义美学”的双重张力之间：希区柯克在英国打下悬疑根基，战时鲍威尔与普雷斯伯格绽放瑰丽色彩，1950年代末自由电影掀起工人阶级现实潮，20世纪末以来则是全球顶级表演与后期视效中心。',
    keyPeriods: [
      { period: '1896–1939', title: '布莱顿学派与希区柯克英国期', detail: '早期剪辑先锋、《三十九级台阶》与纪录片学派（格里尔逊）。' },
      { period: '1940–1955', title: '战时诗意、Ealing喜剧与大卫·里恩', detail: '《红菱艳》《相见恨晚》展现精致舞台文学与色彩质感。' },
      { period: '1956–1968', title: '自由电影与厨房水槽浪潮', detail: '聚焦英国北方工人阶级青年与阶级壁垒。' },
      { period: '1980–至今', title: '公共电视反哺与全球工业基地', detail: 'Channel 4 / BBC Film 资助独立作者，伦敦松林片场承接全球大片制作。' },
    ],
    industrySystem:
      '公共广播机构（BBC Film、Film4）与英国电影协会（BFI）长期扶持本土作者电影；同时凭借雄厚的戏剧演员储备、顶尖美术与后期特效团队，与好莱坞形成紧密跨大西洋制作协同。',
    cultureAndSociety:
      '深植莎士比亚戏剧传统、敏锐的阶级阶层意识、冷幽默讽刺精神与细腻的社会现实关怀。',
    movementIds: ['british-free-cinema'],
    directorIds: ['dir-hitchcock', 'dir-lean', 'dir-powell-pressburger', 'dir-richardson', 'dir-loach', 'dir-mike-leigh', 'dir-boyle', 'dir-ridley-scott', 'dir-nolan'],
    workIds: ['work-39-steps', 'work-brief-encounter', 'work-red-shoes', 'work-lawrence-of-arabia', 'work-kes', 'work-trainspotting', 'work-the-third-man'],
    internationalImpact:
      '孕育了现代纪录片命名与理论（约翰·格里尔逊）、输送了希区柯克、卓别林、诺兰、雷德利·斯科特等一代代世界级大师与莎剧功底演员。',
    contemporaryScene:
      '既是欧洲社会现实主义堡垒，也是全球高端剧集（英剧）与科幻大片制作枢纽。',
    references: [
      { title: 'BFI Screenonline: History of British Film', authorOrOrg: 'British Film Institute' },
    ],
  },
  {
    id: 'italy',
    nameZh: '意大利',
    nameEn: 'Italy',
    regionGroup: 'europe',
    mapPos: { x: 505, y: 196 },
    arrivalAndBirth:
      '1896年电影传入意大利，1905年起都灵与罗马片场崛起，1910年代意大利率先以《暴君焚城录》《卡比利亚》开创宏大古罗马历史史诗长片先河。',
    developmentOverview:
      '从默片史诗先驱到战后震撼世界的新现实主义，再到1960年代费里尼、安东尼奥尼、维斯康蒂、帕索里尼铸就的欧洲现代主义黄金时代，以及莱昂内、达里奥·阿基多独步天下的意式西部片与铅黄惊悚片。',
    keyPeriods: [
      { period: '1908–1915', title: '默片历史巨制先驱', detail: '实景宏伟建筑布景与早期的移动摄影探索。' },
      { period: '1943–1952', title: '意大利新现实主义', detail: '废墟上的真实镜头改变全球电影伦理。' },
      { period: '1955–1975', title: '现代主义巅峰与意式类型片', detail: '费里尼梦境、安东尼奥尼疏离美学与莱昂内“镖客三部曲”同辉。' },
      { period: '1980–至今', title: '怀旧抒情与当代作者延续', detail: '托纳多雷《天堂电影院》、索伦蒂诺、加洛尼与罗尔瓦赫尔续写意式诗意。' },
    ],
    industrySystem:
      '罗马电影城（Cinecittà）曾是欧洲规模最大的电影拍摄基地；1932年创办的威尼斯国际电影节是世界历史最悠久的国际电影节。',
    cultureAndSociety:
      '融合文艺复兴视觉造型感、歌剧戏剧张力、天主教文化张力、南北地域差异以及对家庭与历史记忆的深情凝望。',
    movementIds: ['italian-neorealism'],
    directorIds: ['dir-rossellini', 'dir-desica', 'dir-visconti', 'dir-fellini', 'dir-antonioni', 'dir-pasolini', 'dir-leone', 'dir-tornatore'],
    workIds: ['work-rome-open-city', 'work-bicycle-thieves', 'work-la-dolce-vita', 'work-8-half', 'work-blow-up', 'work-good-bad-ugly', 'work-cinema-paradiso'],
    internationalImpact:
      '两度改写世界电影航向：一次靠新现实主义的街头真实，一次靠1960年代现代主义的内心迷宫，此外埃尼奥·莫里康内等电影配乐大师亦影响深远。',
    contemporaryScene:
      '本土文艺片与国际合拍剧集保持鲜明作者气质，罗马电影城继续焕发修复与制作活力。',
    references: [
      { title: 'A History of Italian Cinema', authorOrOrg: 'Peter Bondanella' },
    ],
  },
  {
    id: 'germany',
    nameZh: '德国',
    nameEn: 'Germany',
    regionGroup: 'europe',
    mapPos: { x: 500, y: 162 },
    arrivalAndBirth:
      '1895年11月斯克拉达诺夫斯基兄弟在柏林展示“活动照相放映机（Bioskop）”，早于卢米埃尔巴黎公映数周，但因技术笨重未能普及。1917年组建的乌发电影公司（UFA）在1920年代成为欧洲最强片场。',
    developmentOverview:
      '魏玛共和国时期的德国表现主义与“室内剧电影”达到默片视觉顶峰；1933年纳粹上台导致大批顶尖影人流亡海外；1962年《奥伯豪森宣言》开启新德国电影复兴；两德统一后涌现出一批锐利剖析极权历史与当代现实的新作。',
    keyPeriods: [
      { period: '1919–1932', title: '魏玛黄金时代与表现主义', detail: 'UFA片场孕育茂瑙、弗里茨·朗与现代暗黑视觉原型。' },
      { period: '1933–1945', title: '纳粹宣传控制与影人大流亡', detail: '德语影人被迫远走美国，深刻重塑好莱坞黑色电影。' },
      { period: '1962–1982', title: '新德国电影复兴', detail: '法斯宾德、赫尔佐格、文德斯直面历史沉默与现代异化。' },
      { period: '1990–至今', title: '统一后反思与国际影展常客', detail: '《罗拉快跑》《窃听风暴》《托尼·厄德曼》等展现冷峻敏锐的德国视角。' },
    ],
    industrySystem:
      '依托联邦与各州电影基金、公共电视台合拍机制，以及与戛纳、威尼斯并称欧洲三大影展的柏林国际电影节。',
    cultureAndSociety:
      '深沉的哲学思辨传统、对极权历史与集体记忆的持续自我解剖、浪漫主义漂泊情结与冷静克制的视觉秩序。',
    movementIds: ['german-expressionism', 'new-german-cinema'],
    directorIds: ['dir-murnau', 'dir-lang', 'dir-fassbinder', 'dir-herzog', 'dir-wenders'],
    workIds: ['work-caligari', 'work-nosferatu', 'work-metropolis', 'work-m-1931', 'work-ali-fear-eats-soul', 'work-aguirre', 'work-paris-texas', 'work-wings-of-desire', 'work-lives-of-others'],
    internationalImpact:
      '魏玛时期的布光、移动摄影与科幻布景是全球影史核心教材；新德国电影与柏林电影节则长期维系欧洲政治与作者电影的话语高地。',
    contemporaryScene:
      '“柏林学派”极简写实与高完成度历史/德语剧集（如《暗黑》）并行拓展国际观众。',
    references: [
      { title: 'Deutsche Kinemathek & Berlinale Archives', authorOrOrg: 'Deutsche Kinemathek' },
    ],
  },
  {
    id: 'ussr-russia',
    nameZh: '苏联及俄罗斯',
    nameEn: 'USSR & Russia',
    regionGroup: 'europe',
    mapPos: { x: 615, y: 135 },
    arrivalAndBirth:
      '1896年卢米埃尔摄影师在莫斯科拍摄沙皇尼古拉二世加冕仪式，俄国沙皇时期已形成精致的心理文艺片工业。1917年十月革命后电影被收归国有并获得极高国家文化地位。',
    developmentOverview:
      '1920年代苏联蒙太奇学派彻底革新世界剪辑理论与电影学院教育；斯大林时期强调社会主义现实主义；1950年代末“解冻时期”涌现出抒情战争与青春诗篇；1960–80年代塔可夫斯基以“雕刻时光”铸就世界精神电影丰碑；苏联解体后俄罗斯影坛在历史反思与宏大视觉间探索转型。',
    keyPeriods: [
      { period: '1919–1933', title: 'VGIK 建校与苏联蒙太奇学派', detail: '世界第一所电影学院诞生，爱森斯坦、库里肖夫、维尔托夫改写剪辑学。' },
      { period: '1956–1965', title: '解冻时期抒情复兴', detail: '《雁南飞》《伊万的童年》以动人摄影回归个体情感与反战悲悯。' },
      { period: '1966–1986', title: '诗意哲学与战争创伤高峰', detail: '塔可夫斯基长镜头美学、克里莫夫《自己去看》震撼世界。' },
      { period: '1991–至今', title: '后苏联现实与作者坚守', detail: '索科洛夫、萨金塞夫等以冷峻寓言审视当代社会精神危机。' },
    ],
    industrySystem:
      '莫斯科国立电影学院（VGIK）开创全球高等电影专业教育先河；历史上以莫斯科电影制片厂（Mosfilm）为核心，当代转向国家基金与商业公司并存。',
    cultureAndSociety:
      '背靠陀思妥耶夫斯基、托尔斯泰、契诃夫的文学与哲学传统，作品常带有深沉的宗教追问、辽阔苍凉的自然意象与沉重的战争记忆。',
    movementIds: ['soviet-montage'],
    directorIds: ['dir-eisenstein', 'dir-vertov', 'dir-tarkovsky', 'dir-klimov'],
    workIds: ['work-potemkin', 'work-man-with-movie-camera', 'work-cranes-are-flying', 'work-andrei-rublev', 'work-mirror', 'work-stalker', 'work-come-and-see'],
    internationalImpact:
      '奉献了世界电影史上最系统的一套剪辑理论（蒙太奇）与最深邃的一套长镜头时间哲学（塔可夫斯基），两者恰成电影艺术的一体两极。',
    contemporaryScene:
      '本土商业市场与流亡/独立作者作品呈现分化态势，经典遗产修复与理论研究仍居世界重要位置。',
    references: [
      { title: 'Kino: A History of the Russian and Soviet Film', authorOrOrg: 'Jay Leyda' },
    ],
  },
  {
    id: 'china-mainland',
    nameZh: '中国大陆',
    nameEn: 'Mainland China',
    regionGroup: 'east_asia',
    mapPos: { x: 732, y: 214 },
    arrivalAndBirth:
      '1896年8月上海徐园“又一村”放映“西洋影戏”；1905年北京丰泰照相馆拍摄京剧名家谭鑫培主演的《定军山》，成为中国人自己摄制的第一部影片。',
    developmentOverview:
      '1930年代上海联华、明星等片厂孕育左翼现实主义高峰（《神女》《马路天使》）；1948年费穆《小城之春》达致古典东方美学绝唱；新中国成立后谢晋等第三代导演塑造了几代观众集体记忆；改革开放后第五代震惊世界影展、第六代忠实记录转型街头；21世纪以来市场体量跃居全球前列，科幻、动画与现实主义商业类型全面升级。',
    keyPeriods: [
      { period: '1905–1949', title: '上海黄金时代与古典诗意', detail: '《神女》《马路天使》《一江春水向东流》《小城之春》奠定写实与诗意双传统。' },
      { period: '1949–1978', title: '国有片厂与谢晋戏剧电影传统', detail: '民族化戏曲、动画（上海美影厂水墨学派）与社会伦理叙事。' },
      { period: '1983–2005', title: '第五代史诗与第六代纪实并行', detail: '张艺谋、陈凯歌、田壮壮、贾樟柯、姜文、娄烨打造华语艺术国际丰碑。' },
      { period: '2002–至今', title: '院线市场化、重工业科幻与新动画崛起', detail: '从商业大片启幕到《流浪地球》系列、新国风动画与现实题材票房爆发。' },
    ],
    industrySystem:
      '拥有全球规模最大的银幕网络之一，由国有与民营大型影业、互联网影业协同制片发行，并形成春节档、暑期档、国庆档等极具活力的档期经济。',
    cultureAndSociety:
      '从近代救亡启蒙、乡土伦理反思到当代超高速城市化与科技强国想象，中国电影始终与百年现代转型同频共振。',
    movementIds: ['china-fifth-gen', 'china-sixth-gen'],
    directorIds: ['dir-feimu', 'dir-xiejin', 'dir-zhangyimou', 'dir-chenkaige', 'dir-tianzhuangzhuang', 'dir-jiazhangke', 'dir-jiangwen', 'dir-louye'],
    workIds: ['work-goddess-1934', 'work-spring-in-a-small-town', 'work-yellow-earth', 'work-red-sorghum', 'work-farewell-my-concubine', 'work-to-live', 'work-in-the-heat-of-the-sun', 'work-xiao-wu', 'work-still-life', 'work-dying-to-survive', 'work-wandering-earth'],
    internationalImpact:
      '上海美术电影制片厂的民族水墨动画曾惊艳国际，第五代与第六代连续在欧洲三大影展摘金夺银，如今中国市场的工业类型片也成为全球电影版图关键一极。',
    contemporaryScene:
      '院线电影聚焦高共鸣现实题材与科幻/神话工业化，同时网络电影与微短剧形成庞大伴生内容生态。',
    references: [
      { title: '中国电影发展史 / 中国电影资料馆馆藏研究', authorOrOrg: '中国电影艺术研究中心' },
    ],
  },
  {
    id: 'hong-kong',
    nameZh: '中国香港',
    nameEn: 'Hong Kong',
    regionGroup: 'east_asia',
    mapPos: { x: 750, y: 282 },
    arrivalAndBirth:
      '1897年电影放映传入香港；1913年黎民伟参与摄制早期粤剧短片《庄子试妻》，战后上海影人南下与本土粤语片传统交汇，孕育出极其蓬勃的双语电影工业。',
    developmentOverview:
      '1960–70年代邵氏兄弟与嘉禾开创武侠与功夫片全球热潮（胡金铨、张彻、李小龙）；1979年香港新浪潮注入现代都市与作者锐气；1980–90年代达到被誉为“东方好莱坞”的巅峰，动作、喜剧、黑帮英雄片与王家卫式文艺美学风靡亚洲乃至全球。',
    keyPeriods: [
      { period: '1950–1978', title: '粤语伦理片与邵氏/嘉禾功夫革命', detail: '胡金铨革新武侠诗意，李小龙凭功夫片打破西方银幕偏见。' },
      { period: '1979–1985', title: '香港新浪潮', detail: '徐克、许鞍华等从电视台转战大银幕，刷新视听节奏与题材边界。' },
      { period: '1986–2003', title: '类型黄金年代与艺术大师并峙', detail: '吴宇森枪战美学、成龙喜剧动作、周星驰无厘头、王家卫、杜琪峰与《无间道》巅峰。' },
      { period: '2004–至今', title: '合拍片转型与新生代本土书写', detail: '资深班底深度参与华语巨制，新一代香港导演以中小成本聚焦本地人文现实。' },
    ],
    industrySystem:
      '历史上以高效率、低周期、强动作武指体系与灵活外销发行著称；香港国际电影节与香港电影金像奖是亚洲重要文化坐标。',
    cultureAndSociety:
      '中西交融的港口都市生态、快节奏拼搏精神、江湖义气想象以及围绕时代变迁而生的乡愁与时间感。',
    movementIds: ['hong-kong-new-wave'],
    directorIds: ['dir-wongkarwai', 'dir-tsuihark', 'dir-johnnieto', 'dir-johnwoo', 'dir-annhui', 'dir-stephenchow'],
    workIds: ['work-a-better-tomorrow', 'work-chungking-express', 'work-in-the-mood-for-love', 'work-infernal-affairs', 'work-kung-fu-hustle', 'work-election', 'work-a-simple-life', 'work-once-upon-a-time-china'],
    internationalImpact:
      '香港动作编排、剪辑节奏与暴力美学深刻改造了当代好莱坞（《黑客帝国》、昆汀、马丁·斯科塞斯翻拍《无间道》）及韩国、东南亚商业类型片。',
    contemporaryScene:
      '新生代导演持续挖掘社会弱势关怀与本土都市情感，《毒舌律师》《年少日记》《九龙城寨之围城》等展现薪火不绝的生命力。',
    references: [
      { title: 'Planet Hong Kong: Popular Cinema and the Art of Entertainment', authorOrOrg: 'David Bordwell' },
      { title: '香港电影资料馆口述历史丛书', authorOrOrg: '香港电影资料馆' },
    ],
  },
  {
    id: 'taiwan',
    nameZh: '中国台湾',
    nameEn: 'Taiwan',
    regionGroup: 'east_asia',
    mapPos: { x: 822, y: 264 },
    arrivalAndBirth:
      '1900年代初电影随殖民与商业渠道传入台湾；战后1950–60年代台语片与国语健康写实片、胡金铨古装武侠片以及1970年代琼瑶爱情文艺片先后盛行。',
    developmentOverview:
      '1982年《光阴的故事》引爆影响深远的“台湾新电影”运动，侯孝贤与杨德昌将华语电影带向世界艺术殿堂；1990年代蔡明亮、李安各自开辟极简都市作者与跨文化大师之路；2008年《海角七号》之后青春、类型与现实议题电影重新赢回本土观众。',
    keyPeriods: [
      { period: '1965–1979', title: '胡金铨武侠与三厅爱情片时代', detail: '《侠女》在戛纳摘得技术大奖，展现东方禅意武侠巅峰。' },
      { period: '1982–1991', title: '台湾新电影浪潮', detail: '侯孝贤、杨德昌以冷静长镜头回望历史记忆与都市现代性。' },
      { period: '1992–2005', title: '第二波作者与李安跨文化成就', detail: '《一一》《喜宴》《饮食男女》《爱情万岁》蜚声国际。' },
      { period: '2008–至今', title: '本土类型复兴与精品台剧升级', detail: '青春片、悬疑惊悚与深度社会现实剧集形成鲜明辨识度。' },
    ],
    industrySystem:
      '以辅导金机制、独立制片公司和金马奖体系为核心；金马奖长期是华语电影最具公信力与包容性的专业奖项之一。',
    cultureAndSociety:
      '融合闽南乡土记忆、眷村离散经验、现代台北的秩序与孤独，以及细腻克制的家庭伦理情感。',
    movementIds: ['taiwan-new-cinema'],
    directorIds: ['dir-houhsiaohsien', 'dir-edwardyang', 'dir-anglee', 'dir-tsaimingliang'],
    workIds: ['work-a-touch-of-zen', 'work-city-of-sadness', 'work-brighter-summer-day', 'work-yi-yi', 'work-eat-drink-man-woman', 'work-crouching-tiger', 'work-vive-lamour'],
    internationalImpact:
      '侯孝贤与杨德昌的长镜头时空美学被全球电影学院列为必修典范；李安成为在东西方文化与主流奥斯卡间游刃有余的罕见大师。',
    contemporaryScene:
      '钟孟宏、程伟豪等中生代与新锐导演不断拓展黑色家庭剧、类型悬疑及高口碑华语剧集版图。',
    references: [
      { title: '台湾电影史料与新电影研究', authorOrOrg: '国家电影及视听文化中心（TFAI）' },
    ],
  },
  {
    id: 'japan',
    nameZh: '日本',
    nameEn: 'Japan',
    regionGroup: 'east_asia',
    mapPos: { x: 842, y: 214 },
    arrivalAndBirth:
      '1897年活动电影机传入日本，早期默片放映诞生了极具本土特色的职业解说员“辩士（Benshi）”，以声情并茂的现场旁白结合传统能剧/歌舞伎剧场感吸引观众。',
    developmentOverview:
      '1930年代形成稳固的大片厂体系（松竹、东宝、日活等）；1950年代迎来举世公认的日本电影黄金时代，黑泽明、小津安二郎、沟口健二、成濑巳喜男四座高峰并立；1960年代日本新浪潮激荡反叛；1980年代起日本动画以宫崎骏、高畑勋、今敏、大友克洋征服世界；当代是枝裕和、滨口龙介续写东方细腻人文传统。',
    keyPeriods: [
      { period: '1920–1945', title: '辩士文化与片厂分流', detail: '确立“时代剧（古装）”与“现代剧（市民日常）”双轨传统。' },
      { period: '1950–1962', title: '世界影史级黄金时代', detail: '《罗生门》《东京物语》《雨月物语》《七武士》震撼全球影坛。' },
      { period: '1960–1979', title: '新浪潮反叛与怪兽/黑帮类型', detail: '大岛渚、小林正树、深作欣二挑战社会体制与战后阴影。' },
      { period: '1984–至今', title: '动画艺术称雄与当代作者复兴', detail: '吉卜力、今敏、北野武、是枝裕和、滨口龙介享誉世界。' },
    ],
    industrySystem:
      '由东宝、松竹、东映等老牌发行体系与“制作委员会”分担风险模式主导，并拥有全球独一无二的剧场版动画产业链。',
    cultureAndSociety:
      '融合武士道伦理反思、“物哀”留白美学、战后家庭瓦解焦虑与极度敏锐的日常细节捕捉。',
    movementIds: ['japanese-new-wave'],
    directorIds: ['dir-kurosawa', 'dir-ozu', 'dir-mizoguchi', 'dir-naruse', 'dir-oshima', 'dir-miyazaki', 'dir-takahata', 'dir-kon', 'dir-koreeda', 'dir-kitano', 'dir-hamaguchi', 'dir-shinkai'],
    workIds: ['work-rashomon', 'work-seven-samurai', 'work-tokyo-story', 'work-ugetsu', 'work-ikuru', 'work-my-neighbor-totoro', 'work-spirited-away', 'work-grave-of-the-fireflies', 'work-perfect-blue', 'work-shoplifters', 'work-drive-my-car'],
    internationalImpact:
      '黑泽明深刻影响了斯皮尔伯格、卢卡斯（《星球大战》原型取自《战国英豪》）和西部片；小津影响了文德斯与侯孝贤；日本动画重塑了全球几代人的视觉审美与科幻想象。',
    contemporaryScene:
      '动画电影稳居本土票房核心，真人独立作者在戛纳与奥斯卡持续斩获重量级肯定，日剧则以精细职业与生活描写见长。',
    references: [
      { title: 'A Hundred Years of Japanese Film', authorOrOrg: 'Donald Richie' },
      { title: 'National Film Archive of Japan (NFAJ)', authorOrOrg: '国立映画アーカイブ' },
    ],
  },
  {
    id: 'south-korea',
    nameZh: '韩国',
    nameEn: 'South Korea',
    regionGroup: 'east_asia',
    mapPos: { x: 808, y: 212 },
    arrivalAndBirth:
      '20世纪初电影传入朝鲜半岛，1919年推出融合舞台剧与影像的《义理的仇讨》，1926年罗云奎编导并主演《阿里郎》，点燃韩国民族电影意识。',
    developmentOverview:
      '历经殖民与战争创伤、1960年代第一次商业与艺术黄金期（金绮泳《下女》、俞贤穆《误发弹》）、1970–80年代军政府高压审查下的突围（林权泽），最终在1996年废除事前审查后引爆震惊世界的“韩国新电影”浪潮，并于2010–2020年代凭借电影与韩剧双翼成为全球流行文化重镇。',
    keyPeriods: [
      { period: '1919–1953', title: '殖民压迫与民族启蒙', detail: '《阿里郎》成为半岛早期电影精神象征，战火导致大量早期拷贝遗失。' },
      { period: '1955–1969', title: '战后黄金时代', detail: '《下女》《误发弹》展现惊人现代性与战后社会痛感。' },
      { period: '1996–2009', title: '废除审查与韩国新电影井喷', detail: '奉俊昊、朴赞郁、李沧东、洪常秀、金知云全面爆发。' },
      { period: '2016–至今', title: '全球化登顶与韩剧流媒体共振', detail: '《釜山行》《寄生虫》《鱿鱼游戏》等冲破语言壁垒席卷全球。' },
    ],
    industrySystem:
      '由韩国电影振兴委员会（KOFIC）、釜山国际电影节、大型投资发行公司、银幕配额传统以及高度成熟的编剧中心制韩剧工业共同构成。',
    cultureAndSociety:
      '压缩现代化进程中的剧烈阶级分化、历史民主化记忆、强烈的情感张力与毫不避讳自我解剖的社会批评精神。',
    movementIds: ['korean-new-cinema'],
    directorIds: ['dir-bongjoonho', 'dir-parkchanwook', 'dir-leechangdong', 'dir-hongsangsoo', 'dir-kimjeewoon', 'dir-imkwontaek', 'dir-yeonsangho', 'dir-nahongjin'],
    workIds: ['work-memories-of-murder', 'work-oldboy', 'work-parasite', 'work-the-handmaiden', 'work-burning', 'work-train-to-busan', 'work-reply-1988', 'work-my-mister', 'work-squid-game'],
    internationalImpact:
      '《寄生虫》改写奥斯卡历史，釜山国际电影节成为亚洲新锐孵化中心，韩国类型电影与高品质韩剧为非英语影视走向全球提供了完整工业范本。',
    contemporaryScene:
      '虽面临疫后本土影院观影习惯变化与制作成本攀升挑战，但电影人才与流媒体剧集深度互通，依然稳居全球创作活力最前排。（详见本平台独立《韩国电影与韩剧专题》）',
    references: [
      { title: 'New Korean Cinema: Breaking the Waves', authorOrOrg: 'Darcy Paquet' },
      { title: 'Korean Film Archive (KOFA)', authorOrOrg: 'KOFA' },
    ],
  },
  {
    id: 'india',
    nameZh: '印度',
    nameEn: 'India',
    regionGroup: 'south_west_asia',
    mapPos: { x: 678, y: 274 },
    arrivalAndBirth:
      '1896年卢米埃尔代理人在孟买沃森酒店公映电影；1913年“印度电影之父”法尔克拍摄《哈里什钱德拉国王》，标志着印度本土故事长片工业的诞生。',
    developmentOverview:
      '印度是全球年产量最大、语种最多元的电影大国——不仅是孟买印地语“宝莱坞（Bollywood）”，还包括泰卢固语（Tollywood）、泰米尔语（Kollywood）、孟加拉语与马拉雅拉姆语等独立繁荣的区域电影体系；既盛产歌舞史诗，也诞生了萨蒂亚吉特·雷伊这样的世界写实艺术巨匠。',
    keyPeriods: [
      { period: '1913–1947', title: '神话片起源与有声歌舞定型', detail: '1931年首部有声片《世界之光》确立歌舞与戏剧结合的印度主流美学。' },
      { period: '1950–1969', title: '宝莱坞黄金时代与孟加拉平行电影', detail: '拉兹·卡普尔《流浪者》风靡亚欧；雷伊《阿普三部曲》在西方获崇高艺术评价。' },
      { period: '1970–2000', title: '“玛萨拉（Masala）”综合娱乐成熟', detail: '将动作、爱情、喜剧、家庭伦理与歌舞熔于一炉，满足多层次家庭观影需求。' },
      { period: '2009–至今', title: '现实批判喜剧与南印度史诗出海', detail: '《三傻大闹宝莱坞》《摔跤吧！爸爸》与《巴霍巴利王》《RRR》实现全球破圈。' },
    ],
    industrySystem:
      '高度去中心化的多语种区域制片集群，以庞大的本土影院观影人次、音乐版权经济和海外印裔社群发行著称。',
    cultureAndSociety:
      '融合《摩诃婆罗多》《罗摩衍那》史诗叙事传统、种姓与教育性别议题反思，以及色彩热烈、情绪饱满的大众狂欢美学。',
    movementIds: [],
    directorIds: ['dir-satyajitray', 'dir-rajkapoor', 'dir-rajamouli'],
    workIds: ['work-pather-panchali', 'work-three-idiots', 'work-dangal', 'work-rrr'],
    internationalImpact:
      '雷伊深刻影响了马丁·斯科塞斯与韦斯·安德森；印度歌舞叙事与当代南印度动作史诗以极具辨识度的文化自信席卷全球流媒体与院线。',
    contemporaryScene:
      '泛印度跨语种大片与马拉雅拉姆语等小成本高质量现实主义佳作双线飙升。',
    references: [
      { title: 'Encyclopaedia of Indian Cinema', authorOrOrg: 'Ashish Rajadhyaksha & Paul Willemen (BFI)' },
    ],
  },
  {
    id: 'iran',
    nameZh: '伊朗',
    nameEn: 'Iran',
    regionGroup: 'south_west_asia',
    mapPos: { x: 604, y: 242 },
    arrivalAndBirth:
      '1900年波斯王室随行摄影师在欧洲购回电影机拍摄纪录片段；1930年诞生首部故事默片《阿比与拉比》，1933年首部波斯语有声片《洛尔女孩》引发轰动。',
    developmentOverview:
      '1969年迈赫尔朱伊《奶牛》拉开伊朗新电影序幕；1979年革命后，在严格的影像尺度约束与儿童/教育机构（如青少年智力发展中心 Kanoon）支持下，阿巴斯·基亚罗斯塔米、马基德·马基迪、贾法·帕纳西与阿斯哈·法哈蒂以惊人的诗意与道德张力征服全球顶级影展。',
    keyPeriods: [
      { period: '1969–1978', title: '伊朗新电影萌芽', detail: '突破商业歌舞通俗剧，转向凝视乡村贫困与知识分子焦虑。' },
      { period: '1987–2000', title: '诗意极简与元电影巅峰', detail: '阿巴斯《何处是我朋友的家》《特写》《樱桃的滋味》确立世界级大师地位。' },
      { period: '2000–至今', title: '都市伦理悬疑与勇敢的地下创作', detail: '法哈蒂《一次别离》两夺奥斯卡最佳国际影片，帕纳西坚持记录真实社会。' },
    ],
    industrySystem:
      '本土商业娱乐与高度依赖国际影展、欧洲合拍的作者艺术电影并行，审查压力倒逼出极其凝练的剧作隐喻与极低成本调度智慧。',
    cultureAndSociety:
      '深植波斯古典诗歌传统（鲁米、哈菲兹、海亚姆）、对诚实与尊严的伦理敏感，以及日常家庭中细腻而紧绷的现代性冲突。',
    movementIds: ['iranian-new-wave'],
    directorIds: ['dir-kiarostami', 'dir-farhadi', 'dir-panahi', 'dir-majidi'],
    workIds: ['work-where-is-friends-house', 'work-close-up', 'work-taste-of-cherry', 'work-children-of-heaven', 'work-a-separation'],
    internationalImpact:
      '成为世界电影史“以简驭繁”的典范，让全球影人认识到有限条件下的伦理真诚与结构巧思可以创造不朽杰作。',
    contemporaryScene:
      '尽管面临创作环境起伏，伊朗新生代导演与女性创作者仍在威尼斯、戛纳与柏林持续发出极具穿透力的艺术声音。',
    references: [
      { title: 'Close Up: Iranian Cinema', authorOrOrg: 'Hamid Dabashi' },
    ],
  },
  {
    id: 'spain',
    nameZh: '西班牙',
    nameEn: 'Spain',
    regionGroup: 'europe',
    mapPos: { x: 454, y: 204 },
    arrivalAndBirth:
      '1896年电影在马德里与巴塞罗那公映，早期奇观大师塞贡多·德·乔蒙（Segundo de Chomón）在停格与色彩特效上几乎与梅里爱齐名。',
    developmentOverview:
      '布努埃尔在1920年代成为超现实主义巨擘后长期流亡；佛朗哥独裁时期，维克多·艾里斯、卡洛斯·绍拉借助童年与隐喻诗意突破审查（《蜂巢的精灵》）；1975年民主转型后的“马德里新浪潮（La Movida）”催生了佩德罗·阿莫多瓦浓烈奔放的现代情感美学，当代更以高概念悬疑惊悚闻名全球。',
    keyPeriods: [
      { period: '1929–1977', title: '布努埃尔流亡与隐喻现实主义', detail: '流亡法国与墨西哥的布努埃尔与国内艾里斯、贝尔兰加分别缔造杰作。' },
      { period: '1980–2006', title: '民主转型与阿莫多瓦美学', detail: '大胆浓烈的色彩、女性欲望、家庭伦理与黑色幽默征服世界影坛。' },
      { period: '2007–至今', title: '伊比利亚悬疑类型与合拍浪潮', detail: '《看不见的客人》等高反转悬疑片与西语流媒体剧集风靡全球。' },
    ],
    industrySystem:
      '以戈雅奖（Premios Goya）、圣塞巴斯蒂安国际电影节为核心，并与拉美西语国家保持紧密合拍网络。',
    cultureAndSociety:
      '交织天主教仪式感与叛逆亵渎冲动、内战创伤记忆、炽烈色彩感与对女性生命力的深情歌颂。',
    movementIds: ['surrealism'],
    directorIds: ['dir-bunuel', 'dir-almodovar', 'dir-erice'],
    workIds: ['work-un-chien-andalou', 'work-discreet-charm', 'work-spirit-of-the-beehive', 'work-all-about-my-mother', 'work-talk-to-her', 'work-pan-labyrinth'],
    internationalImpact:
      '从超现实主义源头到阿莫多瓦色彩情绪美学，再到当代强反转悬疑叙事，西班牙始终为世界电影贡献着极具辨识度的炽热与锋利。',
    contemporaryScene:
      '新生代女性作者（如卡拉·西蒙《桃子》获柏林金熊）与西语剧集生态齐头并进。',
    references: [
      { title: 'Spanish National Cinema', authorOrOrg: 'Núria Triana-Toribio' },
    ],
  },
  {
    id: 'mexico',
    nameZh: '墨西哥',
    nameEn: 'Mexico',
    regionGroup: 'americas',
    mapPos: { x: 185, y: 262 },
    arrivalAndBirth:
      '1896年卢米埃尔代理人在墨西哥城为总统迪亚斯放映电影并实拍当地风光，墨西哥革命期间诞生了极其珍贵的战地新闻纪实影像。',
    developmentOverview:
      '1936–1956年是著名的“墨西哥电影黄金时代”，成为整个西语世界娱乐中心，同时也接纳了流亡大师布努埃尔拍出《被遗忘的人们》；2000年后，“墨西哥三杰”——阿方索·卡隆、亚历杭德罗·冈萨雷斯·伊纳里图与吉尔莫·德尔·托罗强势崛起，横扫奥斯卡与世界影坛。',
    keyPeriods: [
      { period: '1936–1956', title: '墨西哥黄金时代', detail: '埃米利奥·费尔南德斯、加布里埃尔·菲格罗亚铸就黑白造型巅峰，布努埃尔创作写实杰作。' },
      { period: '2000–2006', title: '新世纪墨西哥浪潮爆发', detail: '《爱情是狗娘》《你妈妈也一样》《潘神的迷宫》震惊世界。' },
      { period: '2013–至今', title: '墨西哥三杰领跑国际主流与作者前沿', detail: '《地心引力》《鸟人》《水形物语》《罗马》接连革新视听语言。' },
    ],
    industrySystem:
      '既有墨西哥本土国家电影协会（IMCINE）扶持新锐，又与美国好莱坞及西班牙形成跨国艺术人才流动通道，涌现出艾曼努尔·卢贝兹基等世界顶级摄影大师。',
    cultureAndSociety:
      '融合阿兹特克/玛雅神秘生死观、魔幻现实主义气质、美墨边境身份张力与炙热的社会阶级批判。',
    movementIds: [],
    directorIds: ['dir-cuaron', 'dir-deltoro', 'dir-inarritu', 'dir-bunuel'],
    workIds: ['work-amores-perros', 'work-y-tu-mama-tambien', 'work-pan-labyrinth', 'work-children-of-men', 'work-roma', 'work-birdman'],
    internationalImpact:
      '“墨西哥三杰”与墨西哥裔摄影师群在21世纪极大推进了长镜头技术、魔幻暗黑童话与跨国社会史诗美学。',
    contemporaryScene:
      '新生代独立导演持续聚焦边境、原住民与女性处境，同时保持鲜明的拉美魔幻写实基因。',
    references: [
      { title: 'Mexican National Cinema', authorOrOrg: 'Andrea Noble' },
    ],
  },
  {
    id: 'brazil',
    nameZh: '巴西',
    nameEn: 'Brazil',
    regionGroup: 'americas',
    mapPos: { x: 298, y: 368 },
    arrivalAndBirth:
      '1896年电影在里约热内卢公映，1898年阿方索·塞格雷托拍摄瓜纳巴拉湾海景，开启巴西本土摄制史。',
    developmentOverview:
      '1960年代格劳贝尔·罗沙等人掀起反殖民、揭露贫困结构的“巴西新电影（Cinema Novo）”，在世界影史留下“饥饿美学”；1990年代末历经资金谷底后迎来“巴西电影复兴（Retomada）”，《中央车站》与《上帝之城》以极强的情感与节奏冲击力重返国际巅峰。',
    keyPeriods: [
      { period: '1960–1972', title: '巴西新电影（Cinema Novo）', detail: '以烈日、荒原与饥饿美学发出拉美最震耳的电影宣言。' },
      { period: '1998–2008', title: '巴西电影复兴期', detail: '沃尔特·塞勒斯《中央车站》、梅里尔斯《上帝之城》与帕迪利亚《精英部队》震撼全球。' },
      { period: '2015–至今', title: '当代社会寓言与类型革新', detail: '小克莱伯·门多萨《水瓶座》《巴克劳》及沃尔特·塞勒斯新作续写尖锐社会洞察。' },
    ],
    industrySystem:
      '依赖国家文化税收激励法、拉美合拍与欧洲电影节平台，虽随政治周期波动但创作韧性惊人。',
    cultureAndSociety:
      '种族多元交融、桑巴音乐律动、悬殊贫富差距与军政历史创伤共同造就了炽热而敏锐的影像能量。',
    movementIds: ['cinema-novo'],
    directorIds: ['dir-rocha', 'dir-meirelles'],
    workIds: ['work-black-god-white-devil', 'work-central-station', 'work-city-of-god'],
    internationalImpact:
      '《上帝之城》凌厉的剪辑与街头真实感深刻影响了全球犯罪类型片，“饥饿美学”仍是第三世界电影研究的核心文本。',
    contemporaryScene:
      '在历史记忆追问与热带黑色寓言方向佳作频出，成为南美洲最具国际辨识度的影坛力量。',
    references: [
      { title: 'Cinema Novo & Contemporary Brazilian Cinema', authorOrOrg: 'Cinemateca Brasileira / BFI' },
    ],
  },
  {
    id: 'nordic',
    nameZh: '北欧地区',
    nameEn: 'Nordic Countries (Sweden, Denmark, Norway, Finland)',
    regionGroup: 'europe',
    mapPos: { x: 514, y: 112 },
    arrivalAndBirth:
      '丹麦诺迪斯克公司（Nordisk Film，1906年成立）是世界上仍在运营的最古老制片公司之一；1910–20年代瑞典默片大师维克多·斯约斯特洛姆与莫里茨·斯蒂勒以自然风景与心理深度闻名全欧。',
    developmentOverview:
      '北欧电影虽市场体量不大，却诞生了世界影史含金量极高的思想与形式巨匠：丹麦的卡尔·西奥多·德莱叶以极简特写触碰神性；瑞典的英格玛·伯格曼将室内心理剧推至哲学高峰；1995年丹麦“道格玛95”掀起极简革命；芬兰阿基·考里斯马基与挪威约阿希姆·提尔等以冷面幽默与现代焦虑独树一帜。',
    keyPeriods: [
      { period: '1910–1928', title: '北欧默片黄金期与德莱叶', detail: '自然光景与宗教灵性成为北欧电影底色。' },
      { period: '1955–1982', title: '英格玛·伯格曼时代', detail: '《第七封印》《野草莓》《假面》《芬妮与亚历山大》探讨生死、沉默上帝与亲密关系。' },
      { period: '1995–2010', title: '道格玛95与芬兰冷幽默', detail: '拉斯·冯·提尔、温特伯格重构戏剧张力，考里斯马基坚守底层温情。' },
      { period: '2011–至今', title: '北欧黑色犯罪与当代心理讽刺', detail: '鲁本·奥斯特伦德连获金棕榈，约阿希姆·提尔细腻解剖当代青年心理。' },
    ],
    industrySystem:
      '高度完善的国家电影协会（SFI、DFI、NFI 等）公共资助与北欧跨国联合基金，保障中小成本作者片拥有极高艺术自由度与性别平衡。',
    cultureAndSociety:
      '漫长冬夜与凛冽自然景观、新教内省传统、福利社会外壳下的孤独感与克制而尖锐的黑色讽刺。',
    movementIds: ['dogme-95'],
    directorIds: ['dir-bergman', 'dir-dreyer', 'dir-vontrier', 'dir-vinterberg', 'dir-kaurismaki'],
    workIds: ['work-joan-of-arc', 'work-seventh-seal', 'work-wild-strawberries', 'work-persona', 'work-celebration', 'work-another-round', 'work-worst-person'],
    internationalImpact:
      '德莱叶与伯格曼是全球艺术导演的精神导师；“北欧黑色（Nordic Noir）”更成为当代悬疑剧集的重要国际美学标签。',
    contemporaryScene:
      '持续在戛纳、奥斯卡和国际剧集市场表现亮眼，以精准的道德剖析和极简冷峻影像引领欧洲潮流。',
    references: [
      { title: 'Nordic National Cinemas', authorOrOrg: 'Tytti Soila, Astrid Söderbergh Widding & Gunnar Iversen' },
    ],
  },
];

import type { DailyCinemaFact } from '../types/cinema';

export const DAILY_CINEMA_FACTS: DailyCinemaFact[] = [
  {
    id: 'fact-01',
    tag: '历史冷知识',
    title: '默片时代，电影院其实一点也不“安静”',
    body: '1920年代之前的“无声电影”只是胶片上没有录制同步音轨。在放映厅里，通常会有钢琴师、风琴手甚至整支交响乐队现场配乐；在日本还有专业解说员“辩士”全程声情并茂配音讲解。',
    linkTo: '/history/chapter-03',
    linkLabel: '阅读：早期默片时代',
  },
  {
    id: 'fact-02',
    tag: '剪辑魔法',
    title: '什么是“库里肖夫效应（Kuleshov Effect）”？',
    body: '1920年代苏联导演库里肖夫做过一个著名实验：把同一张演员面无表情的脸，分别与“一碗汤”“一口棺材”“一个女孩”剪接在一起，观众竟然分别读出了饥饿、悲伤与慈爱——情绪有时并非来自画面本身，而是来自两个镜头碰撞的缝隙。',
    linkTo: '/language/lang-montage',
    linkLabel: '学习：蒙太奇与剪辑语言',
  },
  {
    id: 'fact-03',
    tag: '视听语法',
    title: '为什么《精疲力尽》故意把镜头剪得“一跳一跳”？',
    body: '古典好莱坞讲究“隐形剪辑”，最忌讳画面突兀跳跃。但1960年戈达尔在《精疲力尽》中干脆直接把同一个镜头中间剪掉几秒形成“跳切（Jump Cut）”，意外造就了充满青春躁动与现代节奏的革命性语言。',
    linkTo: '/movements/french-new-wave',
    linkLabel: '探索：法国新浪潮',
  },
  {
    id: 'fact-04',
    tag: '摄影美学',
    title: '小津安二郎的“榻榻米机位”究竟有多低？',
    body: '日本大师小津安二郎常将摄影机架设在离地仅约 90 厘米的高度——恰似人们跪坐在日式榻榻米上平视家人的目光高度。这个独特低机位不俯视也不仰视，透出深沉的谦逊与东方家庭仪式感。',
    linkTo: '/directors/dir-ozu',
    linkLabel: '进入：小津安二郎档案',
  },
  {
    id: 'fact-05',
    tag: '类型辨析',
    title: '“艺术电影”和“独立电影”其实不是传统故事类型',
    body: '爱情、科幻、悬疑是按故事题材划分的“叙事类型”；而“独立电影”首先指大制片厂之外的制片与筹资形态，“动画”与“纪录片”则是媒介与纪实形式。它们彼此可以自由交叉，比如《瞬息全宇宙》既是独立片，又融合了科幻、动作与家庭剧情。',
    linkTo: '/genres',
    linkLabel: '查看：电影类型百科',
  },
  {
    id: 'fact-06',
    tag: '韩国影史',
    title: '2003年为何被称为韩国电影的“奇迹之年”？',
    body: '在1996年韩国废除电影事前审查制度后的第七年，2003年一年之内诞生了《杀人回忆》《老男孩》《蔷花，红莲》《春夏秋冬又一春》等多部世界级杰作，奠定了韩国新电影享誉全球的艺术与类型基石。',
    linkTo: '/korea',
    linkLabel: '进入：韩国电影与韩剧专题',
  },
  {
    id: 'fact-07',
    tag: '声音叙事',
    title: '什么是“画内音”与“画外音”？',
    body: '画面中真实世界发出的声音（比如角色打开收音机放出的音乐）叫画内音（Diegetic Sound）；只有观众听得到、角色听不到的配乐或旁白叫画外音（Non-diegetic Sound）。高明导演常让两者悄悄互换制造惊喜。',
    linkTo: '/language/lang-diegetic',
    linkLabel: '学习：电影声音语言',
  },
  {
    id: 'fact-08',
    tag: '镜头奥秘',
    title: '希区柯克在《迷魂记》发明的“滑动变焦”怎么拍？',
    body: '摄影机一边向后拉轨、一边把变焦镜头向前推近（或反向操作），结果画面中央人物大小几乎不变，但背景空间却像突然无限拉远或压迫过来——这种著名的“眩晕镜头（Dolly Zoom）”至今仍是表现惊恐与晕眩的神器。',
    linkTo: '/language/lang-focal-length',
    linkLabel: '查看：焦距与景深图解',
  },
];

export function getTodayCinemaFact(): DailyCinemaFact {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24)
  );
  return DAILY_CINEMA_FACTS[dayOfYear % DAILY_CINEMA_FACTS.length];
}

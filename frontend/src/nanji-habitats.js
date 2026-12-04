// WGS 84 extent of the north-up December 2020 Sentinel-2 reference image.
const bounds = { west: 116.077, east: 116.557, south: 28.838, north: 29.118 }

function mapPoint([longitude, latitude]) {
  return [
    (longitude - bounds.west) / (bounds.east - bounds.west) * 100,
    (bounds.north - latitude) / (bounds.north - bounds.south) * 100,
  ]
}

const spots = [
  {
    id: 'siberian-crane', name: '东湖浅滩', habitat: '浅水滩涂', bird: '白鹤',
    image: '/nanji/birds/siberian-crane.webp',
    anchor: mapPoint([116.384, 28.983]), marker: [83, 34], mobileMarker: [85, 18],
    intro: '你好呀，我是白鹤！冬天水退了，我会迈着红腿在东湖的浅滩慢慢找吃的。',
    questions: [
      ['怎么认出我？', '成年白鹤有一身白羽、红脸和红腿。等我张开翅膀，你会看到外侧几根长长的黑色飞羽。'],
      ['我在泥里找什么？', '我会用长嘴探进软泥，寻找水生植物埋在泥里的块茎。'],
      ['我什么时候来南矶？', '秋末我们从北方南迁，在鄱阳湖一带越冬。春天到了，再向北飞。'],
      ['怎么和我打招呼？', '在公开观鸟区域用望远镜安静地看就好，给我留出从容觅食的距离。'],
    ],
  },
  {
    id: 'bean-goose', name: '常湖草洲', habitat: '湖边草洲', bird: '豆雁',
    image: '/nanji/birds/bean-goose.webp',
    anchor: mapPoint([116.294, 28.927]), marker: [39, 74], mobileMarker: [43, 63],
    intro: '我是豆雁！秋冬水落以后，草洲上冒出的嫩叶就是今天的加餐。',
    questions: [
      ['怎么认出我？', '我有深褐色的头、褐灰色的背和橙色的脚。黑色的喙上还带着一段橙色，像系了一条小腰带。'],
      ['我在草洲吃什么？', '我爱啃莎草和其他湿地植物的嫩叶、嫩芽，也会找些种子。'],
      ['我为什么常和同伴待在一起？', '在越冬地，我们常结伴觅食。有的低头吃草，有的抬头留心周围。'],
      ['吃完草我会去哪儿？', '草洲附近开阔而安静的水面适合歇脚，我们常在水上集合休息。'],
    ],
  },
  {
    id: 'pied-avocet', name: '赣江口泥滩', habitat: '泥滩浅水', bird: '反嘴鹬',
    image: '/nanji/birds/pied-avocet.webp',
    anchor: mapPoint([116.272, 29.034]), marker: [31, 22], mobileMarker: [37, 18],
    intro: '我是反嘴鹬！看我的黑嘴尖，是翘起来的。走过浅水时，我就用它左右扫一扫。',
    questions: [
      ['我的嘴为什么上翘？', '细长上翘的喙方便我贴着浅水或软泥左右扫动，捕捉小动物。'],
      ['我吃什么小动物？', '小甲壳类、水生昆虫和虫的幼体都是我的食物。'],
      ['除了嘴，还能看哪里？', '我有鲜明的黑白羽色，以及一双细长的蓝灰色腿。'],
      ['为什么要等露出泥滩？', '退水后有了浅水和软泥，我才容易走进去觅食。'],
    ],
  },
  {
    id: 'great-crested-grebe', name: '白沙湖水面', habitat: '开阔水面', bird: '凤头䴙䴘',
    image: '/nanji/birds/great-crested-grebe.webp',
    anchor: mapPoint([116.332, 28.908]), marker: [72, 80], mobileMarker: [76, 64],
    intro: '我是凤头䴙䴘，䴙䴘读作 pì tī。看我在水面漂一会儿，眨眼就能潜下去。',
    questions: [
      ['我头上的两撮羽毛是什么？', '繁殖期的我有一对黑色羽冠，脸颊旁还有栗红和黑色的饰羽。冬天这圈饰羽会褪去。'],
      ['我会在水下做什么？', '我会潜下去追小鱼，也会捕食一些水生昆虫和甲壳类。'],
      ['我为什么很少上岸走？', '我的脚长在身体后部，像两只船桨，很适合游泳和潜水。'],
      ['在湖面怎么找到我？', '留意低低浮在水上的身体、细长的脖子和尖嘴，再看看我会不会突然潜下去。'],
    ],
  },
  {
    id: 'common-kingfisher', name: '中支河汊', habitat: '河汊岸边', bird: '普通翠鸟',
    image: '/nanji/birds/common-kingfisher.webp',
    anchor: mapPoint([116.185, 28.947]), marker: [16, 54], mobileMarker: [14, 60],
    intro: '嗨，我是普通翠鸟！我喜欢守在水边，看到小鱼就像一支蓝箭钻进水里。',
    questions: [
      ['怎么认出那道蓝光？', '我的背是亮蓝色，翅膀偏青蓝，胸腹呈橙棕色。静下来还能看到长长的尖嘴。'],
      ['我常在哪儿等小鱼？', '我会在河汊或池塘边的低枝上停着，盯着水里来往的小鱼。'],
      ['看准以后我怎么抓鱼？', '我会头朝下扎进水里，用尖嘴衔住小鱼，再飞回枝头。'],
      ['我在水里还会找什么？', '小鱼是主食，我也可能抓小虾和其他水生小动物。'],
    ],
  },
]

const landmarks = [
  { name: '鄱阳湖', point: [116.473, 29.055], mobile: [61, 13] },
  { name: '赣江中支', point: [116.143, 28.91], mobile: [13, 42] },
  { name: '南山岛', point: [116.351, 28.955], mobile: [66, 44] },
  { name: '矶山岛', point: [116.326, 28.885], mobile: [59, 69] },
].map(({ name, point, mobile }) => {
  const [x, y] = mapPoint(point)
  return { name, x, y, mobile }
})

export default {
  title: '南矶湿地飞羽探索地图',
  description: '跟着赣江水道走进鄱阳湖南部，在草洲、浅滩和碟形湖认识五种鸟。',
  mapLabel: '南矶湿地手绘生境地图',
  mapImage: '/nanji/map/nanji-habitats.webp',
  mapAlt: '北朝上的南矶湿地水彩图。赣江水道从西侧进入三角洲，南山岛与矶山岛在画面中南部，东侧通往鄱阳湖。',
  legend: '引线指向代表性生境。水面随季节变化，鸟类活动位置供科普示意。',
  sources: [
    { label: '底图 · Copernicus Sentinel-2（2020）', url: 'https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2A_50RMT_20201222_0_L2A' },
    { label: '地名 · © OpenStreetMap contributors', url: 'https://www.openstreetmap.org/copyright' },
    { label: '鸟类记录 · 南矶湿地保护区', url: 'https://lyj.nc.gov.cn/ncslyj/xqdt/202511/0f3c1bb9c4c74b01b5a35254f837b65f.shtml' },
    { label: '东湖白鹤调查', url: 'https://www.npa.net.cn/cn/article/doi/10.12335/2096-8981.2023091301' },
  ],
  spots,
  landmarks,
}

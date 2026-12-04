// WGS 84 extent used when rendering the Natural Earth shoreline and rivers.
const bounds = { west: 115.22, east: 117.35, south: 28.64, north: 29.88 }

function mapPoint([longitude, latitude]) {
  return [
    (longitude - bounds.west) / (bounds.east - bounds.west) * 100,
    (bounds.north - latitude) / (bounds.north - bounds.south) * 100,
  ]
}

const spots = [
  {
    id: 'siberian-crane',
    name: '吴城大湖池',
    habitat: '浅水草洲',
    bird: '白鹤',
    image: '/poyang/birds/siberian-crane.webp',
    anchor: mapPoint([115.96, 29.12]),
    marker: [21, 43], mobileMarker: [16, 20],
    intro: '嗨！我叫白鹤。水退以后，湖底露出浅滩，我会迈着长腿去找埋在泥里的食物。',
    questions: [
      ['怎么认出我？', '成年白鹤的脸和腿带着红色，身体大部分是白色。只有我展开翅膀，你才容易看到黑色的初级飞羽。'],
      ['我为什么爱在浅水里走？', '水位下降时，我能用长嘴从柔软的泥里找沉水植物的块茎。'],
      ['什么时候会来到鄱阳湖？', '秋末和冬季，我们会从北方飞到鄱阳湖一带越冬。'],
      ['发现我时怎么观察？', '在公开的观鸟区域安静停留，用望远镜观察。留出足够的距离，我就能安心觅食。'],
    ],
  },
  {
    id: 'oriental-stork',
    name: '鄱阳白沙洲',
    habitat: '湖滨浅滩',
    bird: '东方白鹳',
    image: '/birds/oriental_stork.png',
    anchor: mapPoint([116.55, 29.12]),
    marker: [80, 51], mobileMarker: [85, 19],
    intro: '我是东方白鹳。浅水里有不少小鱼，我会慢慢走，等到看准了再用长喙捉住它。',
    questions: [
      ['我的长喙是什么颜色？', '成年东方白鹳的喙是黑色的，双腿偏红。白色身体配黑色翅羽，飞起来也很好认。'],
      ['我的菜单里有什么？', '鱼、蛙和小型水生动物都可能是我的食物。'],
      ['我会在深水里捕鱼吗？', '我常在腿能踩到湖底的浅水里行走，用长喙捉到合适的猎物。'],
      ['我起飞时可以看哪里？', '看看展开的黑白双翼，以及伸直的脖子和拖在身体后方的长腿。'],
    ],
  },
  {
    id: 'bewicks-swan',
    name: '五星湖湾',
    habitat: '开阔浅水',
    bird: '小天鹅',
    image: '/poyang/birds/bewicks-swan.webp',
    anchor: mapPoint([116.32, 28.76]),
    marker: [33, 74], mobileMarker: [30, 65],
    intro: '你好，我是小天鹅。平静的湖湾适合漂一会儿，也能让我伸长脖子找水下的食物。',
    questions: [
      ['怎么认出我？', '成年鸟大多一身白羽。留意我的嘴，黑色占大部分，基部有一小块黄色。'],
      ['我在水里吃什么？', '水生植物的嫩茎、根和块茎都是我的食物，我可以把头和脖子伸到水下觅食。'],
      ['我会和伙伴一起行动吗？', '越冬时，我们常与伙伴聚在开阔水面休息或觅食。'],
      ['我刚长大也是白色的吗？', '幼鸟的羽毛常带灰色，长大后才逐渐换成亮白的羽毛。'],
    ],
  },
  {
    id: 'swan-goose',
    name: '余干康山',
    habitat: '洲滩与浅水',
    bird: '鸿雁',
    image: '/poyang/birds/swan-goose.webp',
    anchor: mapPoint([116.457, 28.835]),
    marker: [77, 75], mobileMarker: [74, 64],
    intro: '喂，等我一下！我是鸿雁。到了越冬地，我会和伙伴一起在湖边的草洲和浅滩觅食。',
    questions: [
      ['我的脖子哪里特别？', '从头顶往后看，有一道深褐色沿着后颈向下延伸，和浅色的脸颊、前颈形成对比。'],
      ['我更喜欢草洲还是湖心？', '我常在草洲、浅滩和开阔岸边活动，也会到附近水面休息。'],
      ['我到滩上找什么？', '我会找湿地里的嫩草、种子和水生植物的地下部分。'],
      ['为什么看见我时经常还看见一群雁？', '越冬的雁群常一起觅食或休息，一些伙伴张望四周，遇到动静会提醒同伴。'],
    ],
  },
  {
    id: 'eurasian-spoonbill',
    name: '都昌多宝',
    habitat: '湖岸湿地',
    bird: '白琵鹭',
    image: '/poyang/birds/eurasian-spoonbill.webp',
    anchor: mapPoint([116.119, 29.379]),
    marker: [58, 29], mobileMarker: [53, 23],
    intro: '我是白琵鹭。瞧，我的嘴尖像一把扁勺，能在浅水里来回扫，试试看今天能碰到什么。',
    questions: [
      ['我的勺嘴怎么用？', '我会把微张的喙伸到水里，在身体前方左右扫动，碰到猎物就迅速合上。'],
      ['我平时吃什么？', '小鱼、甲壳类和水生昆虫都可能被我的勺嘴碰到。'],
      ['怎么辨认我的嘴？', '看正面最容易认出它，前端横向展开，末端是圆而扁的，不像一般涉水鸟的尖喙。'],
      ['在哪种水域容易看到觅食的我？', '我常沿着湖岸的浅水区缓慢移动，边走边在水里找食物。'],
    ],
  },
]

const landmarks = [
  { name: '长江', point: [115.62, 29.83], mobile: [34, 6] },
  { name: '庐山', point: [115.94, 29.56], mobile: [34, 26] },
  { name: '湖口', point: [116.24, 29.73], mobile: [52, 6] },
  { name: '都昌', point: [116.20, 29.26], mobile: [53, 62] },
  { name: '鄱阳湖', point: [116.31, 29.04], mobile: [53, 75] },
  { name: '鄱阳县', point: [116.70, 29.01], mobile: [90, 61] },
].map(({ name, point, mobile }) => {
  const [x, y] = mapPoint(point)
  return { name, x, y, mobile }
})

export default {
  title: '鄱阳湖飞羽探索地图',
  description: '沿着浅滩、湖湾和草洲，认识五种来鄱阳湖过冬的鸟。',
  mapLabel: '鄱阳湖手绘生境地图',
  mapImage: '/poyang/map/poyang-habitats.webp',
  mapAlt: '北朝上的鄱阳湖水彩图，北端的水道通向长江，南部湖区开阔，东西两侧为湖岸和湿地。',
  legend: '引线指向代表性生境。候鸟活动和湖岸会随季节与水位变化。',
  sources: [
    { label: '水系数据 · Natural Earth', url: 'https://www.naturalearthdata.com/downloads/10m-physical-vectors/' },
    { label: '候鸟资料 · 国家林草局', url: 'https://www.forestry.gov.cn/lyj/1/dzwzbh/20261009/691259.html' },
  ],
  spots,
  landmarks,
}

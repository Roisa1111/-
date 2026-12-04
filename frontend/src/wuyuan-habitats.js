// The new artwork uses this crop of the original 1536 × 1024 map.
const crop = { left: 144, top: 128, width: 1248, height: 832 }

function cropPoint([x, y]) {
  return [
    (x / 100 * 1536 - crop.left) / crop.width * 100,
    (y / 100 * 1024 - crop.top) / crop.height * 100,
  ]
}

const spots = [
  {
    id: 'mandarin-duck', name: '鸳鸯湖', habitat: '林缘湖泊', bird: '鸳鸯',
    image: '/wuyuan/birds/mandarin_duck.png', anchor: [23, 54], marker: [18, 42], mobileMarker: [16, 27],
    intro: '嗨，我是鸳鸯！赋春的湖水清静，岸边有树，冬天常有伙伴来这里聚会。',
    questions: [
      ['雄鸟的帆羽在哪里？', '背后竖起的两片橙色羽毛像小帆，在雄鸟身上尤其显眼。'],
      ['我喜欢住在哪里？', '我喜欢树木环绕的湖泊、河流和溪谷。'],
      ['我平时吃什么？', '水边的种子、植物和小型水生动物都在我的菜单上。'],
      ['我会游泳和飞行吗？', '我能在水面游动，也能从水上起飞，穿过溪谷和树梢。'],
    ],
  },
  {
    id: 'blue-crowned-laughingthrush', name: '月亮湾', habitat: '河岸林地', bird: '蓝冠噪鹛',
    image: '/wuyuan/birds/blue_crowned_laughingthrush.png', anchor: [57, 51], marker: [54, 36], mobileMarker: [52.5, 27],
    intro: '你好呀，我是蓝冠噪鹛！在婺源的河岸林里，我会和伙伴用鸣声联络。',
    questions: [
      ['怎么认出我？', '看看头顶的蓝冠、深色脸颊和亮黄色的喉部。'],
      ['我喜欢什么样的地方？', '河流附近的树林有高树和遮蔽物，适合我们停栖和觅食。'],
      ['我平时吃什么？', '我会在树上和灌丛里寻找昆虫、种子和果实。'],
      ['我会独自活动吗？', '我们常成群活动，也会用鸣声和附近的伙伴保持联系。'],
    ],
  },
  {
    id: 'white-legged-falcon', name: '晓起村', habitat: '村落林缘', bird: '白腿小隼',
    image: '/wuyuan/birds/white_legged_falcon.png', anchor: [75, 35], marker: [81, 26], mobileMarker: [88.5, 17],
    intro: '你好，我是白腿小隼！我喜欢从村边高高的树枝上观察林缘的动静。',
    questions: [
      ['怎么认出我？', '我个头很小，身上有醒目的黑白对比，腿部羽毛颜色很浅。'],
      ['我常在哪里停歇？', '村边林缘的高树能让我观察四周，也便于我起飞。'],
      ['我捕猎时怎么做？', '我常从枝头出发，迅速追踪经过的猎物。'],
      ['我平时吃什么？', '昆虫是我的常见食物，我也会捕捉其他小动物。'],
    ],
  },
  {
    id: 'elliots-pheasant', name: '文公山', habitat: '南部山林', bird: '白颈长尾雉',
    image: '/wuyuan/birds/elliots_pheasant.png', anchor: [45, 71], marker: [37, 80], mobileMarker: [34, 65],
    intro: '你好，我是白颈长尾雉！在文公山的山林里，落叶下有不少可以寻找的食物。',
    questions: [
      ['怎么认出我？', '雄鸟有白色颈侧、黑色喉部，带横纹的长尾特别醒目。'],
      ['我喜欢什么样的山林？', '树木和灌丛提供遮蔽，林下地面适合我觅食。'],
      ['我怎样寻找食物？', '我常在林下走动，在落叶间寻找种子和小虫。'],
      ['为什么我的尾巴这么显眼？', '雄鸟的长尾有一条条横斑，也是辨认我的好线索。'],
    ],
  },
  {
    id: 'scaly-sided-merganser', name: '星江下游', habitat: '河流浅滩', bird: '中华秋沙鸭',
    image: '/wuyuan/birds/scaly_sided_merganser.png', anchor: [54.5, 65], marker: [65, 74], mobileMarker: [72, 65],
    intro: '你好，我是中华秋沙鸭！冬天，我会在婺源的星江水面游动，到流水里寻找小鱼。',
    questions: [
      ['怎么认出我？', '我有细长的红嘴，身体两侧的黑白纹路像鱼鳞。'],
      ['我为什么喜欢河流？', '清澈的流水和浅滩能提供找鱼的地方，也有适合休息的河岸。'],
      ['我是怎么捕鱼的？', '我会潜入水中追鱼，细长嘴的边缘有助于夹住滑溜的小鱼。'],
      ['什么时候能在婺源认识我？', '婺源是我们的越冬地之一，冬天在星江有观测记录。'],
    ],
  },
].map(spot => ({ ...spot, anchor: cropPoint(spot.anchor), marker: cropPoint(spot.marker) }))

const landmarks = [
  { name: '大鄣山', point: [38, 25], mobile: [33, 12] },
  { name: '清华镇', point: [48, 29], mobile: [50, 9] },
  { name: '赋春镇', point: [30, 47], mobile: [32, 47] },
  { name: '婺源县城', point: [48, 55], mobile: [52, 64] },
  { name: '秋口镇', point: [63, 46], mobile: [70.5, 44] },
  { name: '江湾镇', point: [78, 43], mobile: [88, 56] },
  { name: '星江', point: [55, 76], mobile: [53, 77] },
].map(({ name, point, mobile }) => {
  const [x, y] = cropPoint(point)
  return { name, x, y, mobile }
})

export default {
  title: '婺源飞羽探索地图',
  description: '沿着湖泊、河岸、村落和山林，认识五位婺源飞羽朋友。',
  mapLabel: '婺源手绘生境地图',
  mapImage: '/wuyuan/map/wuyuan-habitat-pale-green.webp',
  mapAlt: '北朝上的婺源县水彩地图，西侧有湖泊，星江穿过中部河谷，外围分布山林和徽派村落',
  sources: [{ label: '地理参考 © OpenStreetMap contributors', url: 'https://www.openstreetmap.org/copyright' }],
  spots,
  landmarks,
}

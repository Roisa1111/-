import React, { useEffect, useRef, useState } from 'react'
import { ChevronRight, Navigation, X } from 'lucide-react'
import './wuyuan.css'

const MAP_RATIO = 3 / 2

const spots = [
  {
    id: 'mandarin-duck', name: '鸳鸯湖', habitat: '林缘湖泊', bird: '鸳鸯',
    image: '/wuyuan/birds/mandarin_duck.png', anchor: [23, 54], marker: [18, 42],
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
    image: '/wuyuan/birds/blue_crowned_laughingthrush.png', anchor: [57, 51], marker: [54, 36],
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
    image: '/wuyuan/birds/white_legged_falcon.png', anchor: [75, 35], marker: [81, 26],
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
    image: '/wuyuan/birds/elliots_pheasant.png', anchor: [45, 71], marker: [37, 82],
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
    image: '/wuyuan/birds/scaly_sided_merganser.png', anchor: [54.5, 65], marker: [65, 74],
    intro: '你好，我是中华秋沙鸭！冬天，我会在婺源的星江水面游动，到流水里寻找小鱼。',
    questions: [
      ['怎么认出我？', '我有细长的红嘴，身体两侧的黑白纹路像鱼鳞。'],
      ['我为什么喜欢河流？', '清澈的流水和浅滩能提供找鱼的地方，也有适合休息的河岸。'],
      ['我是怎么捕鱼的？', '我会潜入水中追鱼，细长嘴的边缘有助于夹住滑溜的小鱼。'],
      ['什么时候能在婺源认识我？', '婺源是我们的越冬地之一，冬天在星江有观测记录。'],
    ],
  },
]

const landmarks = [
  { name: '大鄣山', x: 38, y: 25 },
  { name: '清华镇', x: 48, y: 29 },
  { name: '赋春镇', x: 30, y: 47 },
  { name: '婺源县城', x: 48, y: 55 },
  { name: '秋口镇', x: 63, y: 46 },
  { name: '江湾镇', x: 78, y: 43 },
  { name: '星江', x: 55, y: 76 },
]

function MapBird({ spot, onClick }) {
  const [anchorX, anchorY] = spot.anchor
  const [markerX, markerY] = spot.marker
  const width = markerX - anchorX
  const height = (markerY - anchorY) / MAP_RATIO
  return <>
    <span className="map-habitat-anchor" style={{ left: `${anchorX}%`, top: `${anchorY}%` }} aria-hidden="true" />
    <span className="map-habitat-leader" style={{
      left: `${anchorX}%`, top: `${anchorY}%`, width: `${Math.hypot(width, height)}%`,
      transform: `rotate(${Math.atan2(height, width)}rad)`,
    }} aria-hidden="true" />
    <button type="button" className="map-bird-marker" style={{ left: `${markerX}%`, top: `${markerY}%` }}
      onClick={onClick} aria-label={`${spot.name} · ${spot.bird}`}>
      <span className="map-avatar"><img src={spot.image} alt="" /></span>
      <span className="map-label" aria-hidden="true"><b>{spot.name}</b><small>{spot.bird}</small></span>
    </button>
  </>
}

export default function WuyuanExplorer() {
  const [activeSpot, setActiveSpot] = useState(null)
  const [answer, setAnswer] = useState(null)
  const dialog = useRef(null)

  useEffect(() => {
    if (activeSpot && !dialog.current.open) dialog.current.showModal()
  }, [activeSpot])

  function openSpot(spot) {
    setActiveSpot(spot)
    setAnswer(null)
  }

  return <main className="page wuyuan-page">
    <header className="page-heading wuyuan-heading">
      <div>
        <h1>婺源飞羽探索地图</h1>
        <p>沿着湖泊、河岸、村落和山林，认识五位婺源飞羽朋友。</p>
      </div>
    </header>
    <section className="wuyuan-map-shell" aria-label="婺源手绘生境地图">
      <div className="wuyuan-map-canvas">
        <img className="wuyuan-map-art" src="/wuyuan/map/wuyuan_habitat_map.png" width="1536" height="1024"
          alt="北朝上的婺源县水彩地图，西侧有湖泊，星江穿过中部河谷，外围分布山林和徽派村落" />
        <div className="map-north" aria-label="图上方为北"><Navigation size={20} aria-hidden="true" />北</div>
        {landmarks.map(({ name, x, y }) => <span key={name} className="map-landmark" style={{ left: `${x}%`, top: `${y}%` }}>{name}</span>)}
        {spots.map(spot => <MapBird key={spot.id} spot={spot} onClick={() => openSpot(spot)} />)}
      </div>
      <div className="map-legend">
        <span><i className="legend-dot" />头像引线指向代表性生境，位置供科普示意。</span>
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">地理参考 © OpenStreetMap contributors</a>
      </div>
    </section>
    <ul className="wuyuan-bird-list" aria-label="五种代表性鸟类">
      {spots.map(spot => <li key={spot.id}><button type="button" onClick={() => openSpot(spot)}>
        <img src={spot.image} alt="" /><span><strong>{spot.bird}</strong><small>{spot.name} · {spot.habitat}</small></span>
        <ChevronRight size={15} aria-hidden="true" />
      </button></li>)}
    </ul>

    <dialog ref={dialog} className="wuyuan-detail-dialog" aria-labelledby="wuyuan-bird-name"
      onClick={event => { if (event.target === event.currentTarget) dialog.current.close() }}
      onClose={() => { setActiveSpot(null); setAnswer(null) }}>
      {activeSpot && <article className="wuyuan-detail-card">
        <button className="wuyuan-close" type="button" onClick={() => dialog.current.close()} aria-label="关闭介绍"><X size={19} /></button>
        <div className="detail-bird-portrait"><img src={activeSpot.image} alt={activeSpot.bird} /></div>
        <div className="wuyuan-chat">
          <span className="tiny-label">{activeSpot.name} · {activeSpot.habitat}</span>
          <h2 id="wuyuan-bird-name">{activeSpot.bird}</h2>
          <p className="bird-intro">{activeSpot.intro}</p>
          <div className="question-list">
            {activeSpot.questions.map(([question, response]) => <button type="button" key={question} aria-pressed={answer === response} onClick={() => setAnswer(response)}>{question}</button>)}
          </div>
          {answer && <p className="answer-bubble" role="status">{answer}</p>}
        </div>
      </article>}
    </dialog>
  </main>
}

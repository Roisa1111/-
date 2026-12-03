import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, Bird, Camera, ChevronRight, Compass, Leaf, MapPin, Search, Sparkles, Upload, X } from 'lucide-react'
import './styles.css'

const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/+$/, '')
const API = API_BASE.endsWith('/api') ? API_BASE : `${API_BASE}/api`
const localBirdImages = {
  'little-egret': '/birds/egret.png',
  'black-faced-spoonbill': '/birds/black_faced_spoonbill.png',
  'oriental-stork': '/birds/oriental_stork.png',
  'common-kingfisher': '/birds/kingfisher.png',
  'light-vented-bulbul': '/birds/light_vented_bulbul.png',
  'great-white-egret': '/birds/grey_heron.png',
  'red-billed-blue-magpie': '/birds/red_billed_blue_magpie.png',
  'mandarin-duck': '/birds/mandarin_duck.png'
}
const fallbackBirds = [
  { id:'little-egret', name:'白鹭', latin:'Egretta garzetta', tag:'湖岸精灵', short:'安静、轻盈，喜欢在浅水边散步。', image:localBirdImages['little-egret'] },
  { id:'black-faced-spoonbill', name:'黑脸琵鹭', latin:'Platalea minor', tag:'迁徙贵客', short:'温柔耐心，泥滩上的小勺子。', image:localBirdImages['black-faced-spoonbill'] },
  { id:'oriental-stork', name:'东方白鹳', latin:'Ciconia boyciana', tag:'湿地守望者', short:'沉稳可靠，翅膀很大很大。', image:localBirdImages['oriental-stork'] },
  { id:'common-kingfisher', name:'翠鸟', latin:'Alcedo atthis', tag:'溪流宝石', short:'机灵敏捷，一抹蓝色的闪电。', image:localBirdImages['common-kingfisher'] },
  { id:'light-vented-bulbul', name:'白头鹎', latin:'Pycnonotus sinensis', tag:'城市歌手', short:'爱唱歌，也很会和邻居打招呼。', image:localBirdImages['light-vented-bulbul'] },
  { id:'great-white-egret', name:'苍鹭', latin:'Ardea cinerea', tag:'静谧猎手', short:'专注有耐心，出手总是很快。', image:localBirdImages['great-white-egret'] },
  { id:'red-billed-blue-magpie', name:'红嘴蓝鹊', latin:'Urocissa erythrorhyncha', tag:'山林信使', short:'热闹聪明，喜欢和伙伴结伴出发。', image:localBirdImages['red-billed-blue-magpie'] },
  { id:'mandarin-duck', name:'鸳鸯', latin:'Aix galericulata', tag:'溪谷伴侣', short:'温柔成对，喜欢安静的山间溪谷。', image:localBirdImages['mandarin-duck'] }
]
const realBirdSlides = [
  { id:'mandarin-duck', name:'鸳鸯', latin:'MANDARIN DUCK', description:'溪谷里的彩色伴侣，喜欢在安静的水面成双出现。', image:'https://upload.wikimedia.org/wikipedia/commons/7/75/Mandarin_duck_%28Aix_galericulata%29.jpg', fallback:localBirdImages['mandarin-duck'], credit:'Alexis Lours · Wikimedia Commons · CC BY 4.0' },
  { id:'little-egret', name:'白鹭', latin:'LITTLE EGRET', description:'在浅水边慢慢走，把江西的清晨走成一首诗。', image:'https://commons.wikimedia.org/wiki/Special:FilePath/A_little_egret_(Egretta_garzetta)_by_the_River_Tweed_-_geograph.org.uk_-_6961495.jpg?width=2400', fallback:localBirdImages['little-egret'], credit:'Wikimedia Commons · Egretta garzetta category' },
  { id:'red-billed-blue-magpie', name:'红嘴蓝鹊', latin:'RED-BILLED BLUE MAGPIE', description:'山林里的蓝色信使，尾羽会随着风一起摇摆。', image:'https://upload.wikimedia.org/wikipedia/commons/4/4c/Urocissa_erythroryncha_626135305.jpg', fallback:localBirdImages['red-billed-blue-magpie'], credit:'Jiao Sun · Wikimedia Commons · CC BY 4.0' }
]
const chatScripts = {
  'little-egret': ['你好呀，我是白鹭！', '我最喜欢在浅水边慢慢走，寻找小鱼小虾。', '在江西的湿地里，说不定你就能遇见我哦！'],
  'black-faced-spoonbill': ['喳，你好！我是黑脸琵鹭。', '我的嘴巴像一把小勺子，正好用来在泥滩里扫呀扫。', '冬天的鄱阳湖很温暖，是我每年都会想念的地方。'],
  'oriental-stork': ['你好，我是东方白鹳，今天负责守望这片湿地。', '我的翅膀很大，飞起来时会把云朵也衬得很轻。', '如果看见我，请把脚步放轻一点，好吗？'],
  'common-kingfisher': ['嗨！翠鸟闪现，溪边见！', '我喜欢站在枝头观察，看到小鱼就会俯冲下去。', '蓝色的影子很快，但你一定能记住我。'],
  'light-vented-bulbul': ['早上好呀，我是白头鹎，先送你一首小歌。', '城市公园、村口树梢，都是我的日常舞台。', '下次听见清亮的鸣叫，记得抬头找找我。'],
  'great-white-egret': ['你好，我是苍鹭，正在进行一场安静的等待。', '只要足够耐心，小鱼就会游到合适的位置。', '水边的风很轻，你也可以和我一起安静一会儿。'],
  'red-billed-blue-magpie': ['嘿！红嘴蓝鹊来报到，山林今天很热闹。', '我喜欢和伙伴一起穿过枝叶，尾巴会在风里摇来摇去。', '如果听到清脆的叫声，那可能就是我们在集合。'],
  'mandarin-duck': ['你好呀，我是鸳鸯，溪谷里的彩色小伙伴。', '清澈的水面和安静的树影，是我最喜欢的地方。', '和喜欢的人一起看风景，连水波都会变温柔。']
}
const places = [
  { name:'鄱阳湖', en:'Poyang Lake', text:'亚洲最大的淡水湖之一，冬季候鸟的天堂。', image:'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1000&q=85', birds:'东方白鹳 · 黑脸琵鹭' },
  { name:'婺源', en:'Wuyuan', text:'青山、清溪和古村落交织的鸟类观察地。', image:'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1000&q=85', birds:'翠鸟 · 红嘴蓝鹊' },
  { name:'南矶湿地', en:'Nanji Wetland', text:'潮汐与草洲孕育的滨湖湿地生态。', image:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1000&q=85', birds:'苍鹭 · 白鹭' }
]
const wuyuanSpots = [
  { id:'blue-crowned-laughingthrush', name:'月亮湾', town:'秋口镇', bird:'蓝冠噪鹛', image:'/wuyuan/birds/blue_crowned_laughingthrush.png', x:51, y:47, motion:'head', intro:'你好呀，我是蓝冠噪鹛！我住在婺源山林的树影里，最喜欢用清亮的歌声和伙伴打招呼。', questions:[['我的蓝色冠羽有什么特别？','我的蓝色冠羽像一顶小小的森林王冠，在阳光下会显出漂亮的层次。'],['我住在什么样的森林里？','我喜欢有灌木、竹林和高树的山地森林，林下有遮蔽，树梢也有歌唱的位置。'],['我平时喜欢吃什么？','我会寻找昆虫、浆果和种子，跟着季节换换口味。'],['我有什么特别的本领？','我的声音很有辨识度，能在茂密的林子里用鸣叫找到同伴。']] },
  { id:'mandarin-duck', name:'鸳鸯湖', town:'赋春镇', bird:'鸳鸯', image:'/wuyuan/birds/mandarin_duck.png', x:22, y:73, motion:'feather', intro:'嗨，我是鸳鸯！这里的水面很安静，正适合我和伙伴一起游过晨雾。', questions:[['为什么大家总说我们成双成对？','我们常常结伴活动，彼此照应，所以大家总把我们看作溪谷里的伴侣。'],['我喜欢住在哪里？','我喜欢清澈、安静的河流、湖泊和山间溪谷，岸边有树就更好了。'],['我平时吃什么？','我会吃水里的植物、种子，也会寻找小型水生动物和昆虫。'],['我会游泳和飞行吗？','当然会！我能在水面轻快游动，也能从水边起飞穿过林梢。']] },
  { id:'white-legged-falcon', name:'晓起村', town:'江湾镇', bird:'白腿小隼', image:'/wuyuan/birds/white_legged_falcon.png', x:75, y:31, motion:'wing', intro:'你好，我是白腿小隼！我喜欢站在村边林缘观察四周，风一来就准备出发。', questions:[['我的名字为什么叫白腿小隼？','因为我的腿部羽毛颜色很醒目，体型又像一只轻巧的小隼。'],['我喜欢生活在什么地方？','我偏爱林缘、开阔山谷和村落附近的树木，既能藏身，也方便观察。'],['我最擅长什么？','我擅长在空中观察动静，再用很快的动作追踪目标。'],['我平时吃什么？','我会捕捉小型昆虫，也会寻找合适的小动物作为食物。']] }
]

function App() {
  const [birds, setBirds] = useState([])
  const [active, setActive] = useState('home')
  const [selected, setSelected] = useState(null)
  const [heroIndex, setHeroIndex] = useState(0)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState(null)
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef(null)
  useEffect(() => {
    const hydrate = data => data.map(b => ({ ...b, image: localBirdImages[b.id] || b.image }))
    fetch(`${API}/birds`).then(r=>r.ok ? r.json() : Promise.reject()).then(data => setBirds(hydrate(data))).catch(() => {
      fetch('/birds.json').then(r => r.json()).then(data => setBirds(hydrate(data))).catch(() => {})
    })
  }, [])
  const filtered = birds.filter(b => `${b.name}${b.latin}${b.tag}`.toLowerCase().includes(query.toLowerCase()))
  const displayBirds = birds.length ? birds : fallbackBirds
  const heroSlide = realBirdSlides[heroIndex]
  useEffect(() => {
    const timer = window.setInterval(() => setHeroIndex(index => (index + 1) % realBirdSlides.length), 6200)
    return () => window.clearInterval(timer)
  }, [])
  const go = (id) => { setActive(id); window.scrollTo({ top:0, behavior:'smooth' }) }
  const onFile = async (file) => {
    if (!file) return
    setUploading(true); setResults(null)
    const form = new FormData(); form.append('image', file)
    try { const r = await fetch(`${API}/identify`, { method:'POST', body:form }); const data = await r.json(); setResults(r.ok ? data : { error:data.error || '识别失败，请稍后重试' }) } catch { setResults({ error:'后端未启动，请先运行 Flask 服务' }) }
    setUploading(false)
  }
  return <div className="app">
    <header className="topbar">
      <button className="brand" onClick={()=>go('home')}><span className="brand-mark"><Bird size={20}/></span><span>叽叽喳喳</span><small>JIJI ZHAZHA</small></button>
      <nav>{[['home','首页'],['atlas','鸟类图鉴'],['identify','AI识鸟'],['explore','江西探索']].map(([id,label])=><button key={id} className={active===id?'active':''} onClick={()=>go(id)}>{label}</button>)}</nav>
      <button className="field-note" onClick={()=>go('explore')}><MapPin size={15}/> 江西 · 观鸟手记</button>
    </header>

    {active==='home' && <main>
      <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><span></span> JIANGXI BIRDING FIELD GUIDE</div><h1>听见江西<br/><em>翅膀的回声</em></h1><p>从鄱阳湖的候鸟群落，到婺源溪谷的一抹蓝。<br/>用眼睛认识鸟，用心记住它们的家。</p><div className="hero-actions"><button className="primary" onClick={()=>go('atlas')}>进入鸟类图鉴 <ArrowUpRight size={17}/></button><button className="text-btn" onClick={()=>go('explore')}>开始探索 <ChevronRight size={17}/></button></div></div>
        <div className="hero-art hero-carousel"><div className="sun"></div><div className="hero-ring"></div><img key={heroSlide.id} className="hero-photo" src={heroSlide.image} onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = heroSlide.fallback }} alt={heroSlide.name}/><button className="carousel-arrow carousel-prev" onClick={() => setHeroIndex(index => (index - 1 + realBirdSlides.length) % realBirdSlides.length)} aria-label="上一只鸟">‹</button><button className="carousel-arrow carousel-next" onClick={() => setHeroIndex(index => (index + 1) % realBirdSlides.length)} aria-label="下一只鸟">›</button><div className="hero-caption"><span>{String(heroIndex + 1).padStart(2, '0')} / {String(realBirdSlides.length).padStart(2, '0')}</span><b>{heroSlide.name}</b><small>{heroSlide.latin}</small><p>{heroSlide.description}</p></div><div className="carousel-dots">{realBirdSlides.map((slide, index) => <button key={slide.id} className={index === heroIndex ? 'active' : ''} onClick={() => setHeroIndex(index)} aria-label={`查看${slide.name}`}></button>)}</div><div className="vertical-word">江西鸟类志</div></div>
      </section>
      <AvatarGallery birds={displayBirds} />
      <section className="intro-strip"><div><span className="tiny-label">ABOUT THE GUIDE</span><h2>一册给江西的<br/><i>自然观察笔记</i></h2></div><p>我们记录羽毛的颜色、迁徙的方向，<br/>也记录每一次与自然相遇的心动。</p><div className="stats"><strong>08</strong><span>种常见鸟类</span><strong>03</strong><span>处观鸟地</span></div></section>
      <section className="preview"><div className="section-head"><div><span className="tiny-label">MEET THE BIRDS</span><h2>先认识几位<br/><i>江西朋友</i></h2></div><button className="text-btn" onClick={()=>go('atlas')}>查看全部图鉴 <ArrowUpRight size={17}/></button></div><div className="bird-grid mini">{displayBirds.slice(0,4).map(b=><BirdCard key={b.id} bird={b} onClick={()=>setSelected(b)}/>)}</div></section>
    </main>}

    {active==='atlas' && <main className="page"><div className="page-heading"><div><span className="tiny-label">FIELD GUIDE / 01</span><h1>鸟类图鉴</h1><p>八种在江西天空与水岸间留下身影的朋友。</p></div><div className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="搜索鸟类名称"/></div></div><div className="bird-grid">{filtered.map(b=><BirdCard key={b.id} bird={b} onClick={()=>setSelected(b)}/>)}</div></main>}

    {active==='identify' && <main className="page identify-page"><div className="page-heading"><div><span className="tiny-label">FIELD GUIDE / 02</span><h1>AI 识鸟</h1><p>上传一张照片，交给 DeepSeek 根据真实画面寻找线索。</p></div></div><div className="identify-layout"><div className="dropzone" onClick={()=>fileRef.current?.click()} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();onFile(e.dataTransfer.files[0])}}><input ref={fileRef} type="file" accept="image/*" hidden onChange={e=>onFile(e.target.files[0])}/><div className="upload-icon"><Camera size={24}/></div><h2>{uploading?'正在分析图片…':'把鸟儿带到这里'}</h2><p>拖拽图片到此处，或点击选择本地文件</p><span className="upload-hint"><Upload size={14}/> 支持 JPG、PNG、GIF、WebP，单张不超过 10MB</span></div><div className="result-panel">{results ? results.error ? <div className="empty-result"><Sparkles size={23}/><p>{results.error}</p></div> : <IdentificationResult result={results} onSelect={id=>setSelected(birds.find(b=>b.id===id))}/> : <div className="empty-result"><Sparkles size={23}/><p>识别结果会出现在这里<br/><small>先上传一张鸟类照片试试</small></p></div>}</div></div><div className="model-note"><Leaf size={18}/><span><b>识别说明</b> 图片由 Flask 后端发送至 DeepSeek，优先结合本地鸟类资料补充信息，也支持识别资料库外的鸟类。</span></div></main>}

    {active==='explore' && <WuyuanExplorer />}

    <footer><div className="brand-footer"><span className="brand-mark"><Bird size={18}/></span><b>叽叽喳喳</b><small>江西鸟类科普交互志</small></div><span>把好奇心交给天空 © 2024</span></footer>
    {selected && <div className="modal-backdrop" onClick={()=>setSelected(null)}><article className="detail-modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}><X size={20}/></button><img src={selected.image} alt={selected.name}/><div className="modal-content"><span className="tiny-label">{selected.tag}</span><h2>{selected.name}</h2><i>{selected.latin}</i><p>{selected.description}</p><div className="meta"><span><MapPin size={15}/> {selected.habitat}</span><span><Leaf size={15}/> {selected.season}</span></div></div></article></div>}
  </div>
}

function WuyuanExplorer() {
  const [activeSpot, setActiveSpot] = useState(null)
  const [answer, setAnswer] = useState(null)
  const openSpot = spot => { setActiveSpot(spot); setAnswer(null) }
  return <main className="page wuyuan-page"><div className="page-heading wuyuan-heading"><div><span className="tiny-label">FIELD GUIDE / 03 · WUYUAN</span><h1>婺源飞羽探索地图</h1><p>沿着水岸、村落和山林，去寻找三位婺源朋友。</p></div><Compass className="heading-compass" size={66}/></div><section className="wuyuan-map-shell"><div className="map-toolbar"><span><b>婺源 · 自然探索</b> <small>点击头像，听鸟儿介绍自己</small></span><span className="map-scale">可缩放浏览</span></div><div className="wuyuan-map-viewport"><div className="wuyuan-map-canvas"><img src="/wuyuan/map/wuyuan_exploration_map.png" alt="婺源自然探索地图"/>{wuyuanSpots.map(spot => <button key={spot.id} className={`map-bird-marker marker-${spot.motion}`} style={{left:`${spot.x}%`,top:`${spot.y}%`}} onClick={() => openSpot(spot)} aria-label={`${spot.name} · ${spot.bird}`}><span className="map-avatar"><img src={spot.image} alt={spot.bird}/></span><span className="map-label"><b>{spot.name}</b><small>{spot.town} · {spot.bird}</small></span></button>)}</div></div><div className="map-legend"><span><i className="legend-dot"></i>代表性探索入口</span><span>头像位置可按地图微调</span></div>{activeSpot && <div className="wuyuan-detail-backdrop" onClick={() => setActiveSpot(null)}><article className={`wuyuan-detail-card motion-${activeSpot.motion}`} onClick={event => event.stopPropagation()}><button className="wuyuan-close" onClick={() => setActiveSpot(null)} aria-label="关闭介绍"><X size={19}/></button><div className="detail-bird-portrait"><img src={activeSpot.image} alt={activeSpot.bird}/></div><div className="wuyuan-chat"><span className="tiny-label">{activeSpot.name} · {activeSpot.town}</span><h2>{activeSpot.bird}</h2><p className="bird-intro">{activeSpot.intro}</p><div className="question-list">{activeSpot.questions.map(([question, response]) => <button key={question} className={answer === response ? 'selected' : ''} onClick={() => setAnswer(response)}>{question}</button>)}</div>{answer && <div className="answer-bubble"><span>我想告诉你</span><p>{answer}</p></div>}</div></article></div>}</section></main>
}

function BirdCard({bird,onClick}) { return <article className="bird-card" onClick={onClick}><div className="bird-image"><img src={bird.image} alt={bird.name}/><span>{bird.tag}</span><button aria-label={`查看${bird.name}`}><ArrowUpRight size={17}/></button></div><div className="bird-info"><div><h3>{bird.name}</h3><i>{bird.latin}</i></div><p>{bird.short}</p></div></article> }
function AvatarGallery({ birds }) {
  const [activeBird, setActiveBird] = useState(null)
  return <section className="avatar-section">
    <div className="avatar-heading"><div><span className="tiny-label">TAP TO SAY HELLO</span><h2>和江西朋友<br/><i>打个招呼</i></h2></div><p>选择一位小伙伴，听听它想说什么。</p></div>
    <div className="avatar-grid">{birds.map(bird => <button className="avatar-button" key={bird.id} onClick={() => setActiveBird(bird)} aria-label={`和${bird.name}聊天`}><span className="avatar-ring"><img src={bird.image} alt={bird.name}/></span><strong>{bird.name}</strong><small>{bird.tag}</small></button>)}</div>
    {activeBird && <ChatPanel bird={activeBird} onClose={() => setActiveBird(null)} />}
  </section>
}

function ChatPanel({ bird, onClose }) {
  const lines = chatScripts[bird.id] || ['你好呀，我是江西天空里的小伙伴。', bird.short || '我喜欢在湿地和树林间自在生活。', '下次见面时，记得和我打个招呼。']
  const [step, setStep] = useState(0)
  const [typed, setTyped] = useState('')
  useEffect(() => {
    let cursor = 0
    setTyped('')
    const timer = window.setInterval(() => {
      cursor += 1
      setTyped(lines[step].slice(0, cursor))
      if (cursor >= lines[step].length) window.clearInterval(timer)
    }, 30)
    return () => window.clearInterval(timer)
  }, [bird.id, step])
  return <div className="chat-panel" role="dialog" aria-label={`${bird.name}的自我介绍`}><div className="chat-header"><div className="chat-profile"><span className="chat-avatar"><img src={bird.image} alt=""/></span><div><b>{bird.name}</b><small>{bird.tag} · 正在聊天</small></div></div><button className="chat-close" onClick={onClose} aria-label="关闭介绍"><X size={18}/></button></div><div className="chat-messages">{lines.slice(0, step).map((line, index) => <div className="chat-row" key={`${bird.id}-${index}`}><span className="chat-mini-avatar"><img src={bird.image} alt=""/></span><p>{line}</p></div>)}<div className="chat-row"><span className="chat-mini-avatar"><img src={bird.image} alt=""/></span><p>{typed}<span className="typing-caret">▍</span></p></div></div><div className="chat-footer">{step < lines.length - 1 ? <button className="continue-button" onClick={() => setStep(value => value + 1)}>继续听我说 <ChevronRight size={16}/></button> : <button className="continue-button" onClick={onClose}>收好这句 <Bird size={16}/></button>}<span>{step + 1} / {lines.length}</span></div></div>
}
function IdentificationResult({ result, onSelect }) {
  const bird = result.bird
  return <div className="identification-result"><div className="result-title"><span className="tiny-label">识别结果 · TOP 3</span><span className="status-dot">DeepSeek 已分析</span></div><div className="primary-result"><span className="tiny-label">主要判断</span><h2>{bird?.name || '暂未确认'}</h2>{bird && <><i className="result-english">{bird.english_name || bird.latin}</i><small>ID · {bird.id}　置信度 {Math.round(bird.confidence * 100)}%</small></>}<p>{result.reason}</p></div><div className="candidate-list">{result.candidates?.map((candidate, i)=><div className="candidate" key={candidate.id} onClick={()=>onSelect(candidate.id)}><span className="rank">0{i+1}</span><div><b>{candidate.name}</b><small>{candidate.english_name || candidate.id}</small><em>{candidate.reason || candidate.data?.short}</em></div><strong>{Math.round(candidate.confidence * 100)}%</strong></div>)}</div>{bird?.data && <div className="result-facts"><b>科普资料</b><span>{bird.data.short}</span><small>{bird.data.habitat} · {bird.data.season}</small></div>}</div>
}
createRoot(document.getElementById('root')).render(<App/>)

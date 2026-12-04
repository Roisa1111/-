import React, { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ChevronRight, Navigation, X } from 'lucide-react'
import './habitat-map.css'

const MAP_RATIO = 3 / 2

function leaderTo([anchorX, anchorY], [x, y]) {
  const width = x - anchorX
  const height = (y - anchorY) / MAP_RATIO
  return { length: `${Math.hypot(width, height)}%`, angle: `${Math.atan2(height, width)}rad` }
}

function MapBird({ spot, onClick }) {
  const [anchorX, anchorY] = spot.anchor
  const [markerX, markerY] = spot.marker
  const mobileMarker = spot.mobileMarker ?? spot.marker
  const [mobileX, mobileY] = mobileMarker
  const leader = leaderTo(spot.anchor, spot.marker)
  const mobileLeader = leaderTo(spot.anchor, mobileMarker)
  return <>
    <span className="map-habitat-anchor" style={{ left: `${anchorX}%`, top: `${anchorY}%` }} aria-hidden="true" />
    <span className="map-habitat-leader" style={{
      left: `${anchorX}%`, top: `${anchorY}%`,
      '--leader-length': leader.length, '--leader-angle': leader.angle,
      '--leader-mobile-length': mobileLeader.length, '--leader-mobile-angle': mobileLeader.angle,
    }} aria-hidden="true" />
    <button type="button" className="map-bird-marker" style={{
      '--marker-x': `${markerX}%`, '--marker-y': `${markerY}%`,
      '--marker-mobile-x': `${mobileX}%`, '--marker-mobile-y': `${mobileY}%`,
    }}
      onClick={onClick} aria-label={`${spot.name} · ${spot.bird}`}>
      <span className="map-avatar"><img src={spot.image} alt="" /></span>
      <span className="map-label" aria-hidden="true"><b>{spot.name}</b><small>{spot.bird}</small></span>
    </button>
  </>
}

export default function HabitatExplorer({ habitat, onBack }) {
  const [activeSpot, setActiveSpot] = useState(null)
  const [answer, setAnswer] = useState(null)
  const dialog = useRef(null)
  const { title, description, mapLabel, mapImage, mapAlt, spots, landmarks, sources } = habitat

  useEffect(() => {
    if (activeSpot && !dialog.current.open) dialog.current.showModal()
  }, [activeSpot])

  function openSpot(spot) {
    setActiveSpot(spot)
    setAnswer(null)
  }

  return <main className="page habitat-page">
    <button className="explorer-back" type="button" onClick={onBack}>
      <ArrowLeft size={17} aria-hidden="true" /> 返回江西探索
    </button>
    <header className="page-heading habitat-heading">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </header>
    <section className="habitat-map-shell" aria-label={mapLabel}>
      <div className="habitat-map-canvas">
        <img className="habitat-map-art" src={mapImage} width="1536" height="1024"
          alt={mapAlt} />
        <div className="map-north" aria-label="图上方为北"><Navigation size={20} aria-hidden="true" />北</div>
        {landmarks.map(({ name, x, y, mobile: [mobileX, mobileY] = [x, y] }) => <span key={name} className="map-landmark" style={{
          '--landmark-x': `${x}%`, '--landmark-y': `${y}%`,
          '--landmark-mobile-x': `${mobileX}%`, '--landmark-mobile-y': `${mobileY}%`,
        }}>{name}</span>)}
        {spots.map(spot => <MapBird key={spot.id} spot={spot} onClick={() => openSpot(spot)} />)}
      </div>
      <div className="map-legend">
        <span><i className="legend-dot" />{habitat.legend || '头像引线指向代表性生境，位置供科普示意。'}</span>
        <div className="map-sources">
          {sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label}</a>)}
        </div>
      </div>
    </section>
    <ul className="habitat-bird-list" aria-label="五种代表性鸟类">
      {spots.map(spot => <li key={spot.id}><button type="button" onClick={() => openSpot(spot)}>
        <img src={spot.image} alt="" /><span><strong>{spot.bird}</strong><small>{spot.name} · {spot.habitat}</small></span>
        <ChevronRight size={15} aria-hidden="true" />
      </button></li>)}
    </ul>

    <dialog ref={dialog} className="habitat-detail-dialog" aria-labelledby="habitat-bird-name"
      onClick={event => { if (event.target === event.currentTarget) dialog.current.close() }}
      onClose={() => { setActiveSpot(null); setAnswer(null) }}>
      {activeSpot && <article className="habitat-detail-card">
        <button className="habitat-close" type="button" onClick={() => dialog.current.close()} aria-label="关闭介绍"><X size={19} /></button>
        <div className="detail-bird-portrait"><img src={activeSpot.image} alt={activeSpot.bird} /></div>
        <div className="habitat-chat">
          <span className="tiny-label">{activeSpot.name} · {activeSpot.habitat}</span>
          <h2 id="habitat-bird-name">{activeSpot.bird}</h2>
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

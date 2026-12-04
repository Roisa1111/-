import React from 'react'
import { ArrowRight } from 'lucide-react'
import HabitatExplorer from './HabitatExplorer.jsx'
import nanji from './nanji-habitats.js'
import poyang from './poyang-habitats.js'
import wuyuan from './wuyuan-habitats.js'
import './jiangxi-explorer.css'

const destinations = [
  {
    id: 'poyang', name: '鄱阳湖',
    description: '冬水退去，浅滩和草洲迎来南迁的候鸟。',
    habitat: poyang,
    cover: {
      image: '/explore/covers/poyang-lake-watercolor.webp',
      author: 'Zhangzhugang', license: 'CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Poyang_Baishazhou_2017.11.25_14-42-59.jpg',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
  },
  {
    id: 'nanji', name: '南矶湿地',
    description: '赣江在入湖处汇成三角洲，水道与洲滩交错。',
    habitat: nanji,
    cover: {
      image: '/explore/covers/nanji-wetland-watercolor.webp',
      author: '孙娇', license: 'CC BY 4.0',
      source: 'https://www.inaturalist.org/photos/590501522',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    },
  },
  {
    id: 'wuyuan', name: '婺源',
    description: '篁岭人家晒起秋收，辣椒和各色农获铺满竹匾。',
    habitat: wuyuan,
    cover: {
      image: '/explore/covers/wuyuan-huangling-watercolor.webp',
      author: 'Leungcwd', license: 'CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Autumn_sun_drying_at_Huangling.jpg',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
  },
]

export default function JiangxiExplorer({ destinationId, onChoose, onBack }) {
  const destination = destinations.find(place => place.id === destinationId)

  if (destination?.habitat) return <HabitatExplorer key={destination.id} habitat={destination.habitat} onBack={onBack} />

  return <main className="page jiangxi-explorer">
    <header className="page-heading">
      <div>
        <h1>江西探索</h1>
        <p>从鄱阳湖的浅滩到婺源的山林，选一个地方开始观鸟。</p>
      </div>
    </header>
    <ul className="explorer-destinations">
      {destinations.map(({ id, name, description, cover }) => <li className="explorer-entry" key={id}>
        <button type="button" className="explorer-destination" onClick={() => onChoose(id)} aria-label={`探索${name}`}>
          <span className="explorer-destination-photo">
            <img src={cover.image} width="1536" height="1024" alt="" decoding="async" />
          </span>
          <span className="explorer-destination-copy">
            <strong>{name}</strong>
            <span className="explorer-destination-description">{description}</span>
            <span className="explorer-destination-link">进入地图<ArrowRight size={17} aria-hidden="true" /></span>
          </span>
        </button>
        <p className="explorer-photo-credit">
          <span>水彩改绘</span>
          <span aria-hidden="true"> · </span>
          <a href={cover.source} target="_blank" rel="noreferrer">参考摄影 {cover.author}</a>
          <span aria-hidden="true"> · </span>
          <a href={cover.licenseUrl} target="_blank" rel="noreferrer">{cover.license}</a>
        </p>
      </li>)}
    </ul>
  </main>
}

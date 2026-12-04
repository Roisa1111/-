import React, { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import './home-hero.css'

const birdSlides = [
  {
    id: 'mandarin-duck',
    name: '鸳鸯',
    latin: 'Aix galericulata',
    description: '溪谷里的彩色伴侣，喜欢在安静的水面成双出现。',
    photographer: 'Alexis Lours',
    source: 'https://commons.wikimedia.org/wiki/File:Mandarin_duck_%28Aix_galericulata%29.jpg',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
  },
  {
    id: 'common-kingfisher',
    name: '普通翠鸟',
    latin: 'Alcedo atthis',
    description: '一抹亮蓝停在溪边枝头，等候水下的小鱼。',
    position: '28% center',
    photoPlacement: 'left',
    photographer: 'Alexis Lours',
    source: 'https://commons.wikimedia.org/wiki/File:Common_kingfisher_on_a_branch_facing_right.jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  },
  {
    id: 'blue-crowned-laughingthrush',
    name: '蓝冠噪鹛',
    latin: 'Pterorhinus courtoisi',
    description: '婺源枝叶间的蓝冠小鸟，喉间有一抹明亮的黄。',
    position: '67% center',
    photographer: 'wangqg',
    source: 'https://commons.wikimedia.org/wiki/File:Blue-crowned_Laughingthrush_%28Pterorhinus_courtoisi%29%2C_Wuyuan%2C_Shangrao%2C_Jiangxi%2C_China_1.jpg',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
  },
  {
    id: 'oriental-stork',
    name: '东方白鹳',
    latin: 'Ciconia boyciana',
    description: '黑白双翼掠过林梢。',
    photoHeight: '109%',
    photographer: 'Alpsdake',
    source: 'https://commons.wikimedia.org/wiki/File:Ciconia_boyciana_in_flight.JPG',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
  },
  {
    id: 'silver-pheasant',
    name: '白鹇',
    latin: 'Lophura nycthemera',
    description: '雄鸟披着细纹银羽，常在林下落叶间觅食。',
    position: '62% center',
    photographer: 'Emaruchi',
    source: 'https://commons.wikimedia.org/wiki/File:The_Silver_Jewel_of_Phu_Khiao.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
  }
]

const slideDelay = 6200

export default function HomeHero({ onOpenAtlas }) {
  const [slideIndex, setSlideIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [isReading, setIsReading] = useState(false)
  const slide = birdSlides[slideIndex]
  const photoUrl = `/birds/hero/${slide.id}.webp`
  const backdropUrl = `/birds/hero/backdrops/${slide.id}.webp`

  useEffect(() => {
    const nextIndex = (slideIndex + 1) % birdSlides.length
    const nextPhoto = new Image()
    nextPhoto.src = `/birds/hero/${birdSlides[nextIndex].id}.webp`
    if (window.matchMedia('(min-width: 701px)').matches) {
      const nextBackdrop = new Image()
      nextBackdrop.src = `/birds/hero/backdrops/${birdSlides[nextIndex].id}.webp`
    }
  }, [slideIndex])

  useEffect(() => {
    if (!isPlaying || isReading) return

    const timer = window.setTimeout(() => {
      setSlideIndex((slideIndex + 1) % birdSlides.length)
    }, slideDelay)
    return () => window.clearTimeout(timer)
  }, [slideIndex, isPlaying, isReading])

  const move = amount => setSlideIndex(index => (index + amount + birdSlides.length) % birdSlides.length)

  return <section className="magazine-hero" aria-labelledby="magazine-title">
    <div className="magazine-masthead">
      <div className="magazine-title">
        <p>江西鸟类志</p>
        <h1 id="magazine-title">听见江西，<em>翅膀的回声</em></h1>
      </div>
      <div className="magazine-deck">
        <p>从鄱阳湖的候鸟群落，到婺源溪谷的一抹蓝。</p>
        <button type="button" onClick={onOpenAtlas}>进入鸟类图鉴</button>
      </div>
    </div>

    <figure className="magazine-carousel" aria-label="江西鸟类照片轮播">
      <div
        key={slide.id}
        className="magazine-photo"
        data-placement={slide.photoPlacement}
        style={{
          '--photo-backdrop': `url("${backdropUrl}")`,
          '--photo-height': slide.photoHeight,
          '--photo-position': slide.position
        }}
      >
        <img src={photoUrl} alt={slide.name} fetchPriority={slideIndex === 0 ? 'high' : 'auto'} />
      </div>

      <figcaption className="magazine-caption">
        <div className="magazine-caption-text"
          aria-live={isPlaying ? 'off' : 'polite'}
          onMouseEnter={() => setIsReading(true)}
          onMouseLeave={() => setIsReading(false)}
          onFocus={() => setIsPlaying(false)}
        >
          <div className="magazine-species">
            <strong>{slide.name}</strong>
            <i lang="la">{slide.latin}</i>
          </div>
          <p>{slide.description}</p>
          <div className="magazine-credit">
            <a href={slide.source} target="_blank" rel="noreferrer" title="查看原图与署名，宽屏画面使用生成的延展背景">摄影 · {slide.photographer}</a>
            <a href={slide.licenseUrl} target="_blank" rel="noreferrer">{slide.license}</a>
          </div>
        </div>

        <div className="magazine-controls" role="group" aria-label="轮播控制">
          <div className="magazine-playback">
            <button type="button" onClick={() => move(-1)} aria-label="上一只鸟"><ChevronLeft size={22} aria-hidden="true" /></button>
            <button type="button" className="magazine-toggle" onClick={() => setIsPlaying(playing => !playing)}
              aria-label={isPlaying ? '暂停轮播' : '播放轮播'}
            >
              {isPlaying ? <Pause size={14} strokeWidth={1.25} fill="currentColor" aria-hidden="true" /> : <Play size={14} strokeWidth={1.25} fill="currentColor" aria-hidden="true" />}
            </button>
            <button type="button" onClick={() => move(1)} aria-label="下一只鸟"><ChevronRight size={22} aria-hidden="true" /></button>
          </div>
          <div className="magazine-progress" role="group" aria-label="选择鸟类照片">
            {birdSlides.map((bird, index) => (
              <button
                key={bird.id}
                type="button"
                onClick={() => setSlideIndex(index)}
                aria-current={index === slideIndex ? 'true' : undefined}
                aria-label={`查看${bird.name}`}
              >
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
        </div>
      </figcaption>
    </figure>
  </section>
}

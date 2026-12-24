import { useCallback, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import Slide from './Slide.jsx'
import { slides } from './data.js'
import './styles.css'

const last = slides.length - 1
const clamp = (n) => Math.min(Math.max(n || 0, 0), last)
const fromHash = () => clamp(parseInt(location.hash.slice(1), 10) - 1)
const pad = (n) => String(n).padStart(2, '0')

function App() {
  const [index, setIndex] = useState(fromHash)
  const [cue, setCue] = useState(false)
  const [side, setSide] = useState(() => innerWidth > 900)
  const [menu, setMenu] = useState(false)
  const reader = useRef(null)
  const touch = useRef(null)
  const go = useCallback((n) => { location.hash = clamp(n) + 1 }, [])

  useEffect(() => {
    const onHash = () => { window.speechSynthesis?.cancel(); setIndex(fromHash()) }
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.matches('input, textarea, select')) return
      if (e.key === 'ArrowRight') go(index + 1)
      if (e.key === 'ArrowLeft') go(index - 1)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [index, go])

  const fullscreen = () =>
    document.fullscreenElement ? document.exitFullscreen() : reader.current.requestFullscreen?.()

  const pick = (i) => { go(i); if (innerWidth <= 900) setSide(false) }

  const swipe = (e) => {
    const [x, y] = touch.current
    const dx = e.changedTouches[0].clientX - x
    const dy = e.changedTouches[0].clientY - y
    if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(dy)) go(index - Math.sign(dx))
  }

  return (
    <div className="app" ref={reader}>
      <header className="top">
        <div className="brand"><span className="logo">≋</span><span>Boston English Center</span></div>
        <nav aria-label="Previous and next">
          <button onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous slide">‹ <span className="label">Previous</span></button>
          <span className="count">{pad(index + 1)} / {slides.length}</span>
          <button className="next" onClick={() => go(index + 1)} disabled={index === last} aria-label="Next slide"><span className="label">Next slide</span> ›</button>
        </nav>
        <div className="right">
          <a className="btn orange school" href="https://bostonenglishcenter.com/teaching-material?source=free-36-lessons" target="_blank" rel="noreferrer">Start Your School</a>
          <button onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="More options">⋯</button>
          {menu && (
            <div className="menu" onClick={() => setMenu(false)}>
              <button onClick={() => setSide(!side)}>Slide navigation</button>
              <button onClick={() => setCue(!cue)}>Teacher cue</button>
              <button onClick={fullscreen}>Full screen</button>
            </div>
          )}
        </div>
      </header>
      <div className="body">
        <main>
          <div className="heading">
            <p className="crumbs"><a href="https://bostonenglishcenter.com">Home</a> › <a href="https://bostonenglishcenter.com/free-english-materials">Free English Materials</a> › U4 - Restaurant Complaints</p>
            <h1>Restaurant Complaints: English for Common Problems</h1>
          </div>
          {cue && <aside className="cue">{slides[index].cue}</aside>}
          <div className="stage" onTouchStart={(e) => (touch.current = [e.touches[0].clientX, e.touches[0].clientY])} onTouchEnd={swipe}>
            {slides.map((s, i) => <Slide key={i} slide={s} active={i === index} onStart={() => go(1)} onWatch={() => go(slides.findIndex((x) => x.type === 'dialogue'))} />)}
          </div>
        </main>
        {side && (
          <aside className="side">
            <div className="side-head">
              <button onClick={() => setSide(false)} aria-label="Close slide navigation">⇥</button>
              <div><span className="level">Level A2 Advanced</span><strong>Slide Navigation</strong></div>
            </div>
            <ol>
              {slides.map((s, i) => (
                <li key={i}>
                  <button aria-current={i === index ? 'step' : undefined} onClick={() => pick(i)}>
                    <b>{pad(i + 1)}</b><span><small>Slide {i + 1}</small>{s.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </aside>
        )}
      </div>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)

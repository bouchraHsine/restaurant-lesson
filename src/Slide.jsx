import { useEffect, useState } from 'react'
import { Sort, Choose, Quiz, Unjumble, Writing } from './Activities.jsx'
import { speak, stop } from './speech.js'

const colors = ['#4f46e5', '#059669', '#d97706', '#db2777', '#0284c7']
const labels = ['Problems', 'Politeness', 'Solutions', 'Vocabulary', 'Role-play']
const icons = { undercooked: '🥩', dish: '🍝', kitchen: '🍳', chef: '👨‍🍳', patience: '⏳', offer: '🤝', 'free drink': '🥤', bill: '🧾', 'remove from the bill': '💸', 'make sure': '✅', medium: '🥩', rare: '🔪', apologize: '🙏', appreciate: '💛', 'fresh fries': '🍟', certainly: '👍', sorted: '🛠️', 'right away': '⚡', 'as quickly as possible': '🚀' }

function List({ items, title }) {
  const goals = title.startsWith('Learning')
  return (
    <ol className="objectives">
      {items.map((x, i) => (
        <li key={x} className="panel" style={{ '--c': colors[i % 5] }}>
          <b>{String(i + 1).padStart(2, '0')}</b>
          <div><small>{goals ? labels[i] : 'Question'}</small><strong>{x}</strong></div>
        </li>
      ))}
    </ol>
  )
}

function Vocab({ words, active }) {
  const [current, setCurrent] = useState(null)
  const [at, setAt] = useState(-1)
  useEffect(() => { if (!active) setCurrent(null) }, [active])
  const play = (w, m) => { setCurrent(`${w}: ${m}.`); setAt(-1); speak(`${w}: ${m}.`, { onWord: setAt }) }
  return (
    <>
      <div className="cards">
        {words.map(([w, m]) => <button key={w} className="card" onClick={() => play(w, m)}><i aria-hidden="true">{icons[w] || '🍽️'}</i>{w} 🔊</button>)}
      </div>
      {current && <p className="panel caption" aria-live="polite">{current.split(' ').map((t, i) => <span key={i}>{i === at ? <mark>{t}</mark> : t} </span>)}</p>}
    </>
  )
}

// Plays an .mp4 file or a YouTube link inside the page; without either, an audio scene with subtitles.
function Video({ source, active, line, playing, onToggle }) {
  const id = source.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/)?.[1]
  if (source.endsWith('.mp4')) return active ? <video className="video" src={source} controls playsInline /> : null
  if (id) return active ? <iframe className={`video ${source.includes('shorts') ? 'short' : ''}`} title="Lesson video" src={`https://www.youtube-nocookie.com/embed/${id}?playsinline=1&rel=0`} allow="autoplay; encrypted-media; fullscreen" allowFullScreen /> : null
  return (
    <button className="video scene" onClick={onToggle} aria-label={playing ? 'Pause the scene' : 'Play the scene'}>
      <img src="/cover.jpg" alt="" />
      <span className="subtitle">{playing ? `${line.who}: ${line.text}` : '▶ Play the conversation'}</span>
    </button>
  )
}

function Dialogue({ lines, youtube = '', listening, questions, active }) {
  const [tab, setTab] = useState('Script')
  const [show, setShow] = useState(true)
  const [role, setRole] = useState('')
  const [at, setAt] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => { if (!active) setPlaying(false) }, [active])
  useEffect(() => {
    if (!playing) return
    speak(lines[at].text, { onEnd: () => (at < lines.length - 1 ? setAt(at + 1) : setPlaying(false)) })
    return stop
  }, [playing, at, lines])

  const toggle = () => { if (!playing && at === lines.length - 1) setAt(0); setPlaying(!playing) }

  return (
    <>
      {!listening && <Video source={youtube} active={active} line={lines[at]} playing={playing} onToggle={toggle} />}
      <div className="panel player">
        <button className="play" onClick={toggle} aria-label={playing ? 'Pause' : 'Play conversation'}>{playing ? '❚❚' : '▶'}</button>
        <div className="bar"><span style={{ width: `${((at + 1) / lines.length) * 100}%` }} /></div>
        <button onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'} transcript</button>
      </div>
      {questions && <div className="row tabs" role="tablist">{['Script', 'Quiz'].map((t) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>{t}</button>)}</div>}
      <div hidden={tab !== 'Script'}>
        {!listening && <p className="row">{['Customer', 'Waiter'].map((r) => <button key={r} aria-selected={role === r} onClick={() => setRole(role === r ? '' : r)}>Role-play: I am the {r}</button>)}</p>}
        {show && (
          <div className="panel">
            {lines.map((l, i) => (
              <button key={i} className={`bubble ${l.who} ${playing && at === i ? 'now' : ''} ${role === l.who ? 'veil' : ''}`} onClick={() => { setPlaying(false); setAt(i); speak(l.text) }}>
                <small>{l.who}</small><span>{l.text}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      {questions && <div hidden={tab !== 'Quiz'}><Quiz questions={questions} active={active && tab === 'Quiz'} /></div>}
    </>
  )
}

function Phrases({ columns }) {
  return (
    <div className="columns">
      {columns.map(([title, list], i) => (
        <div key={title} className="panel" style={{ '--c': ['#b91c1c', '#3f6b2a', '#5b2a7a'][i] }}>
          <h3>{title}</h3>
          {list.map((p) => <button key={p} onClick={() => speak(p)}>🔊 {p}</button>)}
        </div>
      ))}
    </div>
  )
}

function Cover({ title, sub, lesson, onStart, onWatch }) {
  return (
    <>
      <div className="hero">{lesson && <span className="badge">{lesson}</span>}<h2>{title}</h2></div>
      <p>{sub}</p>
      {lesson && (
        <>
          <img className="blob" src="/cover.jpg" alt="A waitress apologizing to a customer" />
          <div className="actions">
            <button className="primary" onClick={onStart}>Start Session →</button>
            <button className="btn" onClick={onWatch}><span className="yt">▶</span> Watch the video</button>
          </div>
          <div className="banner">
            <div><strong>Want to practice English with a real teacher?</strong><p>Join a live online class and use what you learned in this lesson.</p></div>
            <a className="btn orange" href="https://bostonenglishcenter.com/bookTrial" target="_blank" rel="noreferrer">Book your free trial class →</a>
          </div>
        </>
      )}
    </>
  )
}

function Thanks({ title, sub }) {
  return (
    <div className="thanks">
      <span className="complete"><i>✓</i> Lesson Complete</span>
      <h2>{title}</h2>
      <p className="question">{sub}</p>
      <div className="frame"><img src="/thanks.jpg" alt="A customer accepting a waitress’s apology" /></div>
      <button type="button" className="next-lesson">Next lesson <i>›</i></button>
    </div>
  )
}

const views = { thanks: Thanks, cover: Cover, list: List, vocab: Vocab, dialogue: Dialogue, phrases: Phrases, sort: Sort, choose: Choose, quiz: Quiz, unjumble: Unjumble, writing: Writing }

export default function Slide({ slide, active, onStart, onWatch }) {
  const View = views[slide.type]
  return (
    <section className={`slide ${slide.type}`} hidden={!active}>
      {!['cover', 'thanks'].includes(slide.type) && <h2>{slide.title}</h2>}
      {slide.intro && <p className="intro">{slide.intro}</p>}
      <View {...slide} active={active} onStart={onStart} onWatch={onWatch} />
    </section>
  )
}

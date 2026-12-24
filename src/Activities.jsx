import { useEffect, useState } from 'react'

const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((p) => p[1])
const palette = ['#1d9bf0', '#d7263d', '#f97316', '#15803d', '#a855f7', '#1d4ed8', '#0f9f6e', '#c2410c', '#7c3aed']
const clock = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

function useTimer(running) {
  const [time, setTime] = useState(0)
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setTime((t) => t + 1), 1000)
    return () => clearInterval(id)
  }, [running])
  return [time, () => setTime(0)]
}

function Stats({ done, total, correct, mistakes, time }) {
  return (
    <div className="panel stats">
      {[['Progress', `${done}/${total}`], ['✓ Correct', correct], ['✕ Mistakes', mistakes], ['⏱ Time', clock(time)]].map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}
    </div>
  )
}

const Feedback = ({ ok }) => (ok === null ? null : <p className={`feedback ${ok ? 'ok' : 'bad'}`} role="status">{ok ? '✓ Correct! Well done.' : '✕ Wrong answer.'}</p>)

// Drag and drop (mouse) or tap then tap (touch and keyboard).
export function Sort({ groups, active, layout }) {
  const make = () => shuffle(groups.flatMap(([, ...items], g) => items.map((text) => ({ text, g }))))
  const total = groups.reduce((n, g) => n + g.length - 1, 0)
  const [bank, setBank] = useState(make)
  const [picked, setPicked] = useState(null)
  const [mistakes, setMistakes] = useState(0)
  const [wrong, setWrong] = useState(null)
  const done = total - bank.length
  const [time, resetTime] = useTimer(active && bank.length > 0)
  const [ok, setOk] = useState(null)

  const place = (g) => {
    if (!picked) return
    if (picked.g === g) setBank((b) => b.filter((i) => i !== picked))
    else setMistakes((m) => m + 1)
    setWrong(picked.g === g ? null : g)
    setOk(picked.g === g)
    setPicked(null)
  }
  const reset = () => { setBank(make()); setMistakes(0); resetTime(); setWrong(null); setOk(null) }

  const all = groups.flatMap(([, ...items]) => items)
  const color = (text) => palette[all.indexOf(text) % palette.length]
  const match = layout === 'match'
  const slots = match ? 1 : Math.max(...groups.map((g) => g.length - 1))

  const tile = (i) => (
    <button key={i.text} className="tile" style={{ background: color(i.text) }} draggable aria-pressed={picked === i}
      onDragStart={(e) => { e.dataTransfer.setData('text', i.text); setPicked(i) }} onClick={() => setPicked(i)}>{i.text}</button>
  )
  const zone = (title, items, g) => {
    const placed = items.filter((t) => !bank.some((b) => b.text === t))
    return (
      <button className={`slots ${wrong === g ? 'bad' : ''}`} aria-label={`Drop an answer for: ${title}`}
        onClick={() => place(g)} onDragOver={(e) => e.preventDefault()} onDrop={() => place(g)}>
        {placed.map((t) => <span key={t} className="tile" style={{ background: color(t) }}>{t} ✓</span>)}
        {Array.from({ length: slots - placed.length }, (_, k) => <span key={k} className="empty" />)}
      </button>
    )
  }

  return (
    <>
      <Stats done={done} total={total} correct={done} mistakes={mistakes} time={time} />
      <Feedback ok={ok} />
      {!bank.length && <p className="intro" role="status">Well done! All answers are correct. 🎉</p>}
      {match ? (
        <div className="panel match">
          <div className="bank">{bank.map(tile)}</div>
          <div>{groups.map(([title, ...items], g) => <div key={title} className="pair">{zone(title, items, g)}<p>Neighbour: {title}</p></div>)}</div>
        </div>
      ) : (
        <div className="panel">
          <div className="row">{bank.map(tile)}</div>
          <div className="boards">{groups.map(([title, ...items], g) => <div key={title}><h3>{title}</h3>{zone(title, items, g)}</div>)}</div>
        </div>
      )}
      <div className="row"><button onClick={() => setBank([])}>Show answers</button><button onClick={reset}>Reset</button></div>
    </>
  )
}

export function Choose({ groups, active }) {
  const [words] = useState(() => shuffle(groups.map((g) => g[0])))
  const [n, setN] = useState(0)
  const [wrong, setWrong] = useState('')
  const [mistakes, setMistakes] = useState(0)
  const [ok, setOk] = useState(null)
  const [time, resetTime] = useTimer(active && n < groups.length)
  const stats = <Stats done={n} total={groups.length} correct={n} mistakes={mistakes} time={time} />
  const answerWith = (w) => {
    const right = w === groups[n][0]
    setOk(right)
    setWrong(right ? '' : w)
    if (right) setN(n + 1)
    else setMistakes(mistakes + 1)
  }
  const restart = () => { setN(0); setMistakes(0); setOk(null); resetTime() }
  if (n === groups.length) return <>{stats}<div className="panel prompt">All done! 🎉 <button onClick={restart}>Play again</button></div></>
  const [, definition] = groups[n]
  return (
    <>
      {stats}
      <Feedback ok={ok} />
      <div className="panel prompt" aria-live="polite">{definition}</div>
      <div className="pictures">
        {words.map((w) => (
          <button key={w} className={wrong === w ? 'bad' : ''} onClick={() => answerWith(w)}>
            <img src={`/words/${w}.svg`} alt="" /><span>{w}</span>
          </button>
        ))}
      </div>
    </>
  )
}

export function Quiz({ questions, active }) {
  const [n, setN] = useState(0)
  const [answers, setAnswers] = useState({})
  const score = questions.filter((x, i) => answers[i] === x.answer).length
  const done = Object.keys(answers).length
  const [time, resetTime] = useTimer(active && done < questions.length)
  const stats = <Stats done={done} total={questions.length} correct={score} mistakes={done - score} time={time} />
  if (n === questions.length) {
    return <>{stats}<div className="panel prompt">Your score: {score} / {questions.length} <button onClick={() => { setN(0); setAnswers({}); resetTime() }}>Try again</button></div></>
  }
  const q = questions[n]
  const picked = answers[n]
  return (
    <>
    {stats}
    <div className="panel">
      <div className="player"><strong>{n + 1}/{questions.length}</strong><div className="bar"><span style={{ width: `${((n + 1) / questions.length) * 100}%` }} /></div></div>
      <h3>{q.question}</h3>
      <div className="options">
        {q.options.map((o, j) => (
          <button key={o} disabled={picked !== undefined} className={picked === undefined ? '' : j === q.answer ? 'ok' : j === picked ? 'bad' : ''} onClick={() => setAnswers({ ...answers, [n]: j })}>{String.fromCharCode(65 + j)}. {o}</button>
        ))}
      </div>
      <Feedback ok={picked === undefined ? null : picked === q.answer} />
      <p className="row"><button onClick={() => setN(n - 1)} disabled={!n}>Back</button><button onClick={() => setN(n + 1)} disabled={picked === undefined}>Next question</button></p>
    </div>
    </>
  )
}

function Sentence({ text, onResult, onNext }) {
  const target = text.split(' ')
  const [words] = useState(() => shuffle(target.map((w, id) => ({ w, id }))))
  const [built, setBuilt] = useState([])
  const full = built.length === target.length
  const right = full && built.map((b) => b.w).join(' ') === text
  const add = (word) => {
    const next = [...built, word]
    setBuilt(next)
    if (next.length === target.length) onResult(next.map((b) => b.w).join(' ') === text)
  }
  return (
    <div className="panel">
      <div className={`zone row ${full ? (right ? 'ok' : 'bad') : ''}`}>
        {built.map((b) => <button key={b.id} className="chip" disabled={right} onClick={() => setBuilt(built.filter((x) => x !== b))}>{b.w}</button>)}
      </div>
      <p className="row">{words.filter((w) => !built.includes(w)).map((w) => <button key={w.id} className="chip" onClick={() => add(w)}>{w.w}</button>)}</p>
      <Feedback ok={full ? right : null} />
      <p className="row">{full && !right && 'Tap a word to remove it.'}<button onClick={onNext}>{right ? 'Next sentence' : 'Skip'}</button></p>
    </div>
  )
}

export function Unjumble({ sentences, active }) {
  const [n, setN] = useState(0)
  const [solved, setSolved] = useState([])
  const [mistakes, setMistakes] = useState(0)
  const [time] = useTimer(active && solved.length < sentences.length)
  const result = (ok) => {
    if (!ok) setMistakes((m) => m + 1)
    else if (!solved.includes(n)) setSolved([...solved, n])
  }
  return (
    <>
      <Stats done={solved.length} total={sentences.length} correct={solved.length} mistakes={mistakes} time={time} />
      <p className="intro">Sentence {n + 1} of {sentences.length}: put the words in order.</p>
      <Sentence key={n} text={sentences[n]} onResult={result} onNext={() => setN((n + 1) % sentences.length)} />
    </>
  )
}

export function Writing({ include, starters }) {
  const read = () => { try { return localStorage.getItem('draft') || '' } catch { return '' } }
  const [text, setText] = useState(read)
  const [sent, setSent] = useState(false)
  const count = text.trim() ? text.trim().split(/\s+/).length : 0
  const ready = count >= 40 && count <= 60
  const save = (v) => { setText(v); setSent(false); try { localStorage.setItem('draft', v) } catch { /* storage blocked */ } }
  return (
    <div className="split">
      <div className="panel guide">
        <strong>Include:</strong>
        <ul>{include.map((x) => <li key={x}>{x}</li>)}</ul>
        <strong>Useful expressions (tap to add):</strong>
        <p className="row">{starters.map((s) => <button key={s} className="chip" onClick={() => save(`${text} ${s.replace('…', ' ')}`.trimStart())}>{s}</button>)}</p>
      </div>
      <div className="panel">
        <strong>🎓 Your email</strong>
        <textarea rows="8" value={text} onChange={(e) => save(e.target.value)} aria-label="Your email" placeholder="Dear Manager," />
        <p>{count} words (40–60)</p>
        <button className="wide" disabled={!ready} onClick={() => setSent(true)}>Submit answer</button>
        {sent && <p role="status">✅ Saved on this device. Now check the four points with your teacher.</p>}
      </div>
    </div>
  )
}

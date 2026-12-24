export const stop = () => window.speechSynthesis?.cancel()

export function speak(text, { onEnd, onWord } = {}) {
  if (!window.speechSynthesis) return
  stop()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'en-US'
  u.rate = 0.9
  if (onEnd) u.onend = onEnd
  if (onWord) u.onboundary = (e) => onWord(text.slice(0, e.charIndex).split(' ').length - 1)
  window.speechSynthesis.speak(u)
}

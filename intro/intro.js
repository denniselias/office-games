/* Ultimate Pudding's opening. It plays once each time the app is opened, over whatever page was
   opened first; a tap, a key or a pad button skips it. A classic script at the top of <body>, so it
   is on screen before the page behind it. Office Games' build copies this folder too. */
(() => {
  const KEY = 'pudding.seen'
  try {
    if (sessionStorage.getItem(KEY)) return
    sessionStorage.setItem(KEY, '1')
  } catch { /* private mode: it plays each time */ }

  const here = document.currentScript.src
  const file = (name) => new URL(name, here).href
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

  const style = document.createElement('style')
  style.textContent = `#pudding{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;overflow:hidden;background:#f3f0e1;cursor:pointer;touch-action:none;transition:opacity .35s ease-in}
#pudding.out{opacity:0}
#pudding>*{grid-area:1/1;width:min(100vw,81.8vh,720px);width:min(100vw,81.8dvh,720px);aspect-ratio:720/880;pointer-events:none;
  -webkit-mask:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent),linear-gradient(transparent,#000 4%,#000 96%,transparent);-webkit-mask-composite:source-in;
  mask:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent),linear-gradient(transparent,#000 4%,#000 96%,transparent);mask-composite:intersect}`
  document.head.append(style)

  const card = document.createElement('div')
  card.id = 'pudding'
  card.setAttribute('role', 'img')
  card.setAttribute('aria-label', 'Ultimate Pudding')
  document.body.prepend(card)

  let gone = false, timer = 0
  const later = (fn, ms) => { clearTimeout(timer); timer = setTimeout(fn, ms) }

  // while it is up, keys and pads are its own: the page behind must not act on the press that skips it
  const keys = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.key === 'Tab' || /^F\d+$/.test(e.key)) return
    e.stopImmediatePropagation()
    e.preventDefault()
    if (e.type === 'keydown' && !e.repeat) leave()
  }
  addEventListener('keydown', keys, true)
  const realPads = navigator.getGamepads?.bind(navigator)
  if (realPads) {
    navigator.getGamepads = () => []
    let held = true // a button already down when the page opened is not a skip
    const watch = () => {
      const down = [...realPads()].some((pad) => pad?.buttons.some((b) => b.pressed))
      if (down && !held) leave()
      held = down
      // hand the pads back only once the skipping button is let go
      if (gone && !down) navigator.getGamepads = realPads
      else requestAnimationFrame(watch)
    }
    watch()
  }

  function leave() {
    if (gone) return
    gone = true
    card.classList.add('out')
    later(() => {
      card.remove()
      style.remove()
      removeEventListener('keydown', keys, true)
    }, 380)
  }
  card.addEventListener('click', leave)

  // the finished mark, held for a moment: for reduced motion, or when the video will not play
  function still() {
    if (gone || card.querySelector('img')) return
    const img = document.createElement('img')
    img.alt = ''
    img.src = file('pudding.webp')
    card.replaceChildren(img)
    later(leave, 1500)
  }

  if (calm) return still()
  const video = document.createElement('video')
  video.muted = true // browsers only start a video by itself when it is silent
  video.playsInline = true
  video.preload = 'auto'
  video.src = file('pudding.mp4')
  video.addEventListener('playing', () => later(leave, 7000), { once: true }) // never left lying over the game
  video.addEventListener('ended', () => later(leave, 150))
  video.addEventListener('error', still)
  card.append(video)
  later(still, 2500) // too slow to start
  video.play().catch(() => { if (!gone) still() })
})()

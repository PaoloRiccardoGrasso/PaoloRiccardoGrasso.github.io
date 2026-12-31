(() => {
  const button = document.querySelector('.motion-switch')
  const track = document.querySelector('.tech-track')
  const canvas = document.querySelector('#network')
  const ctx = canvas.getContext('2d')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  let paused = reduce.matches
  try { paused ||= localStorage.getItem('network-motion') === 'off' } catch {}
  if (track) {
    const copy = track.firstElementChild.cloneNode(true)
    copy.setAttribute('aria-hidden', 'true')
    track.append(copy)
    track.classList.add('running')
  }

  let width, height, points, edges, frame, last = 0, time = 0
  const tokens = ['</>', '{ }', '0x1F', '=>', '[ ]', '::', '01']
  function resize() {
    width = innerWidth
    height = innerHeight
    const scale = Math.min(devicePixelRatio, 2)
    canvas.width = width * scale
    canvas.height = height * scale
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    const step = Math.max(width < 600 ? 108 : 152, Math.sqrt(width * height / 105))
    const columns = Math.ceil(width / step) + 2
    const rows = Math.ceil(height / step) + 2
    points = []
    edges = []
    // Stable positions keep the network from jumping on small resizes.
    const jitter = i => Math.sin(i * 83.17) * .32
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < columns; x++) {
        const i = points.length
        points.push({cx: (x - .45 + jitter(i)) * step, cy: (y - .45 + jitter(i + 23)) * step})
        if (x && i % 4) edges.push([i-1,i])
        if (y && i % 5) edges.push([i-columns,i])
        if (x && y && i % 3 === 1) edges.push([i-columns-1,i])
      }
    }
    draw()
  }
  function draw() {
    const dark = document.body.classList.contains('dark-theme')
    ctx.clearRect(0,0,width,height)
    ctx.fillStyle = ctx.strokeStyle = dark ? '#efdfc6' : '#242527'
    ctx.lineWidth = .85
    ctx.font = 'bold ' + (width < 600 ? 12 : 15) + 'px monospace'
    points.forEach((p,i) => {
      p.x = p.cx + 17 * Math.cos(time * .31 + i)
      p.y = p.cy + 18 * Math.sin(time * .28 + i * 5)
    })
    ctx.globalAlpha = dark ? .13 : .105
    ctx.beginPath()
    for (const [a,b] of edges) {
      ctx.moveTo(points[a].x,points[a].y)
      ctx.lineTo(points[b].x,points[b].y)
    }
    ctx.stroke()
    function dot(x,y,r) {
      ctx.beginPath()
      ctx.arc(x,y,r,0,Math.PI*2)
      ctx.fill()
    }
    ctx.globalAlpha = dark ? .28 : .23
    points.forEach((p,i) => {
      dot(p.x,p.y,i%3 ? 2.4 : 3.8)
      if (i%5 === 2) ctx.fillText(tokens[i%tokens.length],p.x+9,p.y-9)
    })
    ctx.globalAlpha = dark ? .65 : .46
    edges.forEach(([a,b],i) => {
      if (i%7) return
      const t = (time * .17 + i*.27) % 1
      dot(points[a].x*(1-t)+points[b].x*t,points[a].y*(1-t)+points[b].y*t,2.25)
    })
  }
  function tick(now) {
    if (now-last >= 40) {
      time += Math.min(now-last,80)/1000
      last = now
      draw()
    }
    frame = requestAnimationFrame(tick)
  }
  function sync() {
    cancelAnimationFrame(frame)
    document.body.classList.toggle('motion-off',paused)
    button.title = paused ? 'Avvia rete e loghi' : 'Pausa rete e loghi'
    button.setAttribute('aria-label', button.title)
    button.hidden = reduce.matches
    if (track) {
      track.parentElement.tabIndex = paused ? 0 : -1
    }
    if (!ctx || document.hidden) return
    draw()
    if (!paused) frame = requestAnimationFrame(tick)
  }
  button.addEventListener('click', () => {
    paused = !paused
    try { localStorage.setItem('network-motion', paused ? 'off' : 'on') } catch {}
    sync()
  })
  document.addEventListener('visibilitychange',sync)
  reduce.addEventListener('change', () => { paused = reduce.matches; sync() })
  if (ctx) {
    resize()
    window.addEventListener('resize',resize)
    document.querySelector('#theme-button').addEventListener('click',draw)
  }
  sync()
})()

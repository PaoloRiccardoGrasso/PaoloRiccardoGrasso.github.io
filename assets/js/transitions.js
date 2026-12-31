(() => {
  const root = document.documentElement
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const skip = () => reduced.matches || document.body.classList.contains('motion-off')
  const command = document.querySelector('.terminal span')
  let timer
  function reveal() {
    clearTimeout(timer)
    root.classList.remove('page-enter', 'page-leaving')
  }
  if (root.classList.contains('page-enter')) {
    command.textContent = location.pathname.endsWith('anilis.html') ? "render('ANILIS')" : "render('portfolio')"
    const image = document.querySelector('.project-detail__preview img, .home__img')
    const ready = image ? image.decode().catch(() => {}) : Promise.resolve()
    Promise.all([ready, new Promise(done => setTimeout(done, 520))]).then(() => {
      if (root.classList.contains('page-enter')) reveal()
    })
  }
  window.addEventListener('pageshow', event => { if (event.persisted) reveal() })
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]')
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey || link.target || link.hasAttribute('download') || skip()) return
    const url = new URL(link.href)
    if (url.origin !== location.origin || url.pathname === location.pathname || !url.pathname.endsWith('.html')) return
    event.preventDefault()
    if (root.classList.contains('page-leaving')) return
    command.textContent = url.pathname.endsWith('/anilis.html') ? "connect('ANILIS')" : "connect('portfolio')"
    root.classList.remove('page-enter')
    root.classList.add('page-leaving')
    setTimeout(() => {
      try { sessionStorage.setItem('portfolio-destination', url.href) } catch {}
      location.assign(url.href)
    }, 420)
    timer = setTimeout(reveal, 4000)
  })
})()

(() => {
  const root = document.documentElement
  if (!root.classList.contains('page-enter')) return
  const reveal = () => root.classList.remove('page-enter')
  const image = document.querySelector('.project-detail__preview img, .home__img')
  const ready = image ? image.decode().catch(() => {}) : Promise.resolve()
  Promise.all([ready, new Promise(done => setTimeout(done, 650))]).then(reveal)
  window.addEventListener('pagehide', reveal, { once: true })
})()

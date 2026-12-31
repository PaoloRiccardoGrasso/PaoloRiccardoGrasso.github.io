(() => {
  const view = document.querySelector('#showcase-view')
  const preview = view.querySelector('img')
  const tabs = view.querySelectorAll('[data-screen]')
  const art = document.querySelector('.showcase-art')
  function select(mode) {
    const mobile = mode === 'mobile'
    const source = art.querySelector(mobile ? '.showcase-phone' : '.showcase-screen img')
    preview.src = source.src
    preview.alt = source.alt
    tabs.forEach(tab => tab.setAttribute('aria-pressed', tab.dataset.screen === mode))
  }
  tabs.forEach(tab => tab.addEventListener('click', () => select(tab.dataset.screen)))
  art.addEventListener('click', event => {
    select(event.target.matches('.showcase-phone') || window.innerWidth < 600 ? 'mobile' : 'desktop')
    view.showModal()
  })
  view.addEventListener('click', event => {
    if (event.target === view) view.close()
  })
})()

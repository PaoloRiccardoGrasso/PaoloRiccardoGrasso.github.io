(() => {
  const view = document.querySelector('#showcase-view')
  const tabs = view.querySelectorAll('[data-screen]')
  const images = view.querySelectorAll('.showcase-stage img')
  const pointers = document.querySelectorAll('.cursor')
  function select(mode) {
    view.dataset.mode = mode
    tabs.forEach((tab, i) => {
      const active = tab.dataset.screen === mode
      tab.setAttribute('aria-pressed', active)
      images[i].setAttribute('aria-hidden', !active)
    })
  }
  tabs.forEach(tab => tab.addEventListener('click', () => select(tab.dataset.screen)))
  document.querySelector('.showcase-art').addEventListener('click', event => {
    select(event.target.matches('.showcase-phone') || window.innerWidth < 600 ? 'mobile' : 'desktop')
    // Native dialogs render above every element outside their top layer.
    view.append(...pointers)
    view.showModal()
  })
  view.addEventListener('close', () => {
    document.body.append(...pointers)
    pointers.forEach(point => point.classList.remove('hover'))
  })
  view.addEventListener('click', event => {
    if (event.target === view) view.close()
  })
})()

/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
    navToggle = document.getElementById('nav-toggle'),
    navClose = document.getElementById('nav-close')

/*=============== MENU SHOW ===============*/
/* Validate if constant exists */
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu')
        navToggle.setAttribute('aria-expanded','true')
        navClose.focus()
    })
}

/*=============== MENU HIDDEN ===============*/
/* Validate if constant exists */
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu')
    navToggle.setAttribute('aria-expanded','false')
    })
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')


const linkAction = () => {
    const navMenu = document.getElementById('nav-menu')
    navMenu.classList.remove('show-menu')
    navToggle.setAttribute('aria-expanded','false')
}
navLink.forEach(n => n.addEventListener('click', linkAction))


/*=============== SHADOW HEADER ===============*/
const shadowHeader = () => {
    const header = document.getElementById('header')
    this.scrollY >= 100 ? header.classList.add('shadow-header') : header.classList.remove('shadow-header')
}
window.addEventListener('scroll', shadowHeader)

/*=============== EMAIL JS ===============*/
const contactForm = document.getElementById('contact-form'),
    contactMessage = document.getElementById('contact-message')

if (contactForm) {
const fields = contactForm.elements
const submitButton = contactForm.querySelector('button[type="submit"]')
function updateRequest() {
    const quote = fields.tipo.value === 'Preventivo'
    submitButton.querySelector('span').textContent = quote ? 'Richiedi preventivo' : 'Invia messaggio'
    fields.messaggio.placeholder = quote ? 'Descrivi il tuo progetto' : 'Scrivi il tuo messaggio'
    contactMessage.textContent = ''
}
contactForm.addEventListener('change', updateRequest)
document.getElementById('quote-site')?.addEventListener('click', () => {
    fields.tipo.value = 'Preventivo'
    fields.categoria.value = 'Sito web'
    updateRequest()
})
const requestParams = new URLSearchParams(location.search)
if (requestParams.get('tipo') === 'Preventivo' && requestParams.get('categoria') === 'Sito web') {
    fields.tipo.value = 'Preventivo'
    fields.categoria.value = 'Sito web'
}
updateRequest()
contactForm.addEventListener('submit', async event => {
    event.preventDefault()
    if (submitButton.disabled) return
    fields.user_oggetto.value = fields.tipo.value + ' | ' + fields.categoria.value
    submitButton.disabled = true
    contactMessage.textContent = 'Invio in corso…'
    try {
        await emailjs.sendForm('service_t6tmi0i', 'template_56lyord', '#contact-form', 'nL5-KHbN8_dz12S5B')
        contactForm.reset()
        updateRequest()
        contactMessage.textContent = 'Richiesta inviata. Ti risponderò via email.'
    } catch {
        contactMessage.textContent = 'Invio non riuscito. Riprova o scrivimi sui social.'
    } finally {
        submitButton.disabled = false
    }
})

}

/*=============== SHOW SCROLL UP ===============*/
const scrollUp = () => {
    const scrollUp = document.getElementById('scroll-up')
    if (scrollUp) window.scrollY >= 350 ? scrollUp.classList.add('show-scroll') : scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp);


/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
    const scrollY = window.scrollY;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 58;
        const sectionId = current.getAttribute('id');
        const sectionClass = document.querySelector(`.nav__menu a[href*="${sectionId}"]`);


        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            sectionClass?.classList.add('active-link');
        } else {
            sectionClass?.classList.remove('active-link');
        }
    });
};

window.addEventListener('scroll', scrollActive);




/*=============== DARK LIGHT THEME ===============*/
const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'ri-sun-line'

const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'ri-moon-line' : 'ri-sun-line'

if (selectedTheme) {
    document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
    themeButton.classList[selectedIcon === 'ri-moon-line' ? 'add' : 'remove'](iconTheme)
}

themeButton.addEventListener('click', () => {
    document.body.classList.toggle(darkTheme)
    themeButton.classList.toggle(iconTheme)

    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', getCurrentIcon())
})

/*=============== SCROLL REVEAL ANIMATION ===============*/
if (typeof ScrollReveal === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 650,
    delay: 60
});

sr.reveal('.home__perfil, .about__image', { origin: 'right' });
sr.reveal('.contact__mail', { origin: 'bottom', distance: '18px' });
sr.reveal('.home__name, .home__info, .about__container .section__title-1, .about__info, .contact__social, .contact__data', { origin: 'left' });
sr.reveal('.services__card, .projects__card', { interval: 100 });
}

for (const control of [themeButton, navToggle, navClose]) {
    control.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            control.click()
        }
    })
}
navClose.addEventListener('click', () => navToggle.focus())
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navMenu.classList.contains('show-menu')) navClose.click()
})

const pointers = document.querySelectorAll('.cursor')
const desktop = matchMedia('(min-width: 1150px) and (pointer: fine)')
const hidePointer = () => document.body.classList.remove('custom-pointer')
document.addEventListener('pointermove', event => {
    if (!desktop.matches || event.pointerType !== 'mouse' || !pointers.length) return hidePointer()
    document.body.classList.add('custom-pointer')
    const interactive = !!event.target.closest('a,button,[role="button"],label,select')
    pointers.forEach(point => {
        point.style.left = event.clientX + 'px'
        point.style.top = event.clientY + 'px'
        point.classList.toggle('hover', interactive)
    })
})
document.documentElement.addEventListener('pointerleave', hidePointer)
window.addEventListener('blur', hidePointer)
desktop.addEventListener('change', hidePointer)

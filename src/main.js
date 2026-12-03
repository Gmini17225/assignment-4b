const initApp = () => {
    const hamburgerBtn = document.getElementById('hamburger-button')
    const mobileMenu = document.getElementById('mobile-menu')
    let isMenuOpen = false

    const toggleMenu = () => {
        isMenuOpen = !isMenuOpen
        hamburgerBtn.classList.toggle('toggle-btn', isMenuOpen)
        hamburgerBtn.setAttribute('aria-expanded', String(isMenuOpen))

        if (isMenuOpen) {
            mobileMenu.classList.remove('hidden', 'menu-close')
            mobileMenu.classList.add('flex', 'menu-open')
        } else {
            mobileMenu.classList.remove('menu-open')
            mobileMenu.classList.add('menu-close')
        }
    }

    hamburgerBtn.addEventListener('click', toggleMenu)
    mobileMenu.addEventListener('click', toggleMenu)
    mobileMenu.addEventListener('animationend', (event) => {
        if (event.target === mobileMenu && event.animationName === 'close-menu') {
            mobileMenu.classList.add('hidden')
            mobileMenu.classList.remove('flex', 'menu-close')
        }
    })
}

document.addEventListener('DOMContentLoaded', initApp)
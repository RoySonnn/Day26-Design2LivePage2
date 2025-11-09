document.addEventListener('DOMContentLoaded', () => {
    const hamburgerBtn = document.getElementById('hamburger-btn')
    const mainNav = document.getElementById('main-nav')
    const header = document.querySelector('.main-header')

    if (!hamburgerBtn || !mainNav) return

    hamburgerBtn.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open')
        hamburgerBtn.classList.toggle('open', isOpen)
        header.classList.toggle('expanded', isOpen)
        hamburgerBtn.setAttribute('aria-expanded', isOpen)
    })

    mainNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav.classList.contains('open')) {
                mainNav.classList.remove('open')
                hamburgerBtn.classList.remove('open')
                header.classList.remove('expanded')
                hamburgerBtn.setAttribute('aria-expanded', 'false')
            }
        })
    })

    window.addEventListener('resize', () => {
        if (window.innerWidth > 740 && mainNav.classList.contains('open')) {
            mainNav.classList.remove('open')
            hamburgerBtn.classList.remove('open')
            header.classList.remove('expanded')
            hamburgerBtn.setAttribute('aria-expanded', 'false')
        }
    })
})

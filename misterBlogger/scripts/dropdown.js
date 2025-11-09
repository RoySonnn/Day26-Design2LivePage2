document.addEventListener('DOMContentLoaded', () => {
    const isMobile = () => window.matchMedia('(max-width: 740px)').matches
    const journal = document.querySelector('.has-dropdown')
    if (!journal) return

    const link = journal.querySelector('a#journal-link')

    function closeMobileDropdown() {
        journal.classList.remove('open')
        link.setAttribute('aria-expanded', 'false')
    }

    link.addEventListener('click', (e) => {
        if (!isMobile()) return 
        e.preventDefault()
        const open = journal.classList.toggle('open')
        link.setAttribute('aria-expanded', String(open))
    })

    document.addEventListener('click', (e) => {
        if (!isMobile()) return
        if (!journal.contains(e.target)) closeMobileDropdown()
    })

    window.addEventListener('resize', () => {
        if (!isMobile()) closeMobileDropdown()
    })
})

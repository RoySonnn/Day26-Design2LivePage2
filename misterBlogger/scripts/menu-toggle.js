document.addEventListener('DOMContentLoaded', () => {
  const hamburgerBtn = document.getElementById('hamburger-btn')
  const mainNav = document.getElementById('main-nav')
  const header = document.querySelector('.main-header')

  hamburgerBtn.addEventListener('click', e => {
    const isOpen = mainNav.classList.toggle('open')
    hamburgerBtn.classList.toggle('open', isOpen)
    header.classList.toggle('expanded', isOpen)
    hamburgerBtn.setAttribute('aria-expanded', isOpen)
  })

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', e => {
      const isDropdownTrigger = link.closest('.has-dropdown')
      if (isDropdownTrigger && e.target === link) {
        e.preventDefault()
        link.classList.toggle('active')
        const dropdown = link.nextElementSibling
        dropdown.classList.toggle('show')
        return
      }

      if (mainNav.classList.contains('open')) {
        mainNav.classList.remove('open')
        hamburgerBtn.classList.remove('open')
        header.classList.remove('expanded')
        hamburgerBtn.setAttribute('aria-expanded', 'false')
      }
    })
  })
})

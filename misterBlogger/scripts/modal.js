document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('promo-modal')
    const closeBtn = document.getElementById('modal-close')
    const openBtns = document.querySelectorAll('.card-button:not(.disabled)')

    if (!modal) return

    openBtns.forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault()
            openModal()
        })
    })

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal)
    }

    modal.addEventListener('click', e => {
        if (e.target === modal) closeModal()
    })

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal()
        }
    })

    function openModal() {
        modal.classList.add('open')
        document.body.style.overflow = 'hidden'
        const focusable = modal.querySelector('input, button')
        if (focusable) focusable.focus()
    }

    function closeModal() {
        modal.classList.remove('open')
        document.body.style.overflow = ''
    }
})


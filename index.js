const toggleBtn = document.querySelectorAll('.faq_toggle');
// const faqActive = document.querySelector('.faq')
const faqBtn = document.getElementById('btn')
       

toggleBtn.forEach((btn) => {
    btn.addEventListener('click', () => {
        
        // btn.parentNode.classList.toggle('active')
        btn.closest('.faq').classList.toggle('active')
    })
})
//Navigation/
const box = document.getElementById('stretchBox');
const hamburger = document.getElementById('hamburger');

hamburger.addEventListener('click', (event) => {
                event.stopPropagation();
                box.classList.toggle('stretched');
});

const blocks = document.querySelectorAll('.block');

//Lazy scroll /
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        } else {
            
            entry.target.classList.remove('visible');
        }
    });
}, {
    threshold: 0.2 
});

blocks.forEach(block => observer.observe(block));
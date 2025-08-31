// Simple carousel functionality for anchor-based slides

document.addEventListener('DOMContentLoaded', function () {
    const slides = document.querySelectorAll('.slide');
    let current = 0;

    function showSlide(idx) {
        slides.forEach((slide, i) => {
            slide.style.display = (i === idx) ? 'block' : 'none';
        });
    }

    function nextSlide() {
        current = (current + 1) % slides.length;
        showSlide(current);
    }

    function prevSlide() {
        current = (current - 1 + slides.length) % slides.length;
        showSlide(current);
    }

    // Hide all slides except the first
    showSlide(current);

    // Add event listeners to arrows
    document.querySelectorAll('.next.arrow').forEach((el, idx) => {
        el.addEventListener('click', function (e) {
            e.preventDefault();
            nextSlide();
        });
    });
    document.querySelectorAll('.prev.arrow').forEach((el, idx) => {
        el.addEventListener('click', function (e) {
            e.preventDefault();
            prevSlide();
        });
    });

    // Optional: Auto-slide every 5 seconds
    setInterval(nextSlide, 5000);
});

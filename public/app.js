// REV Ocean Strategic Assessment — Presentation Controller

(function() {
    const slides = document.querySelectorAll('.slide');
    const currentSlideEl = document.getElementById('currentSlide');
    const totalSlidesEl = document.getElementById('totalSlides');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const keyHint = document.getElementById('keyHint');

    let current = 0;
    const total = slides.length;

    totalSlidesEl.textContent = total;

    function goTo(index) {
        if (index < 0 || index >= total) return;
        slides[current].classList.remove('active');
        current = index;
        slides[current].classList.add('active');
        currentSlideEl.textContent = current + 1;

        // Animate content in
        const content = slides[current].querySelector('.slide__content');
        if (content) {
            content.style.opacity = '0';
            content.style.transform = 'translateY(20px)';
            requestAnimationFrame(() => {
                content.style.transition = 'opacity 0.6s ease 0.15s, transform 0.6s ease 0.15s';
                content.style.opacity = '1';
                content.style.transform = 'translateY(0)';
            });
        }

        // Hide hint after first navigation
        if (keyHint && !keyHint.classList.contains('hidden')) {
            keyHint.classList.add('hidden');
        }
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            next();
        } else if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
            e.preventDefault();
            prev();
        } else if (e.key === 'Home') {
            e.preventDefault();
            goTo(0);
        } else if (e.key === 'End') {
            e.preventDefault();
            goTo(total - 1);
        }
    });

    // Button navigation
    prevBtn.addEventListener('click', prev);
    nextBtn.addEventListener('click', next);

    // Touch/swipe navigation
    let touchStartX = 0;
    let touchStartY = 0;

    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].screenX - touchStartX;
        const dy = e.changedTouches[0].screenY - touchStartY;

        // Only handle horizontal swipes (not scrolling)
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
            if (dx < 0) next();
            else prev();
        }
    }, { passive: true });

    // Click to advance (on cover slides)
    document.querySelectorAll('.slide--cover').forEach(slide => {
        slide.addEventListener('click', (e) => {
            if (e.target.closest('a, button, .sources-panel')) return;
            next();
        });
    });

    // Auto-hide hint after 5 seconds
    setTimeout(() => {
        if (keyHint) keyHint.classList.add('hidden');
    }, 5000);

    // Initialize first slide animation
    const firstContent = slides[0].querySelector('.slide__content');
    if (firstContent) {
        firstContent.style.opacity = '0';
        firstContent.style.transform = 'translateY(30px)';
        setTimeout(() => {
            firstContent.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            firstContent.style.opacity = '1';
            firstContent.style.transform = 'translateY(0)';
        }, 300);
    }
})();

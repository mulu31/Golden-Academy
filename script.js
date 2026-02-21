// script.js - Golden Academy

(function() {
    'use strict';

    // 1. Mobile navbar toggle
    const hamburger = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const expanded = hamburger.getAttribute('aria-expanded') === 'true' ? false : true;
            navLinks.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', expanded);
        });

        // Close mobile menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 2. Dark/light mode toggle
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const themeIcon = themeToggle.querySelector('i');

    // Check for saved preference
    const savedTheme = localStorage.getItem('goldenTheme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('goldenTheme', 'dark');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('goldenTheme', 'light');
        }
    });

    // 3. Auto-rotating announcements
    const announcements = [
        { date: 'March 15, 2025', text: 'Applications for Grade 9 & 11 now open. Entrance exam on April 10.' },
        { date: 'March 10, 2025', text: 'Golden Academy wins Inter-school Debate Championship!' },
        { date: 'March 5, 2025', text: 'Parent-Teacher Conference: March 25, 2025 @ 9:00 AM.' },
        { date: 'February 28, 2025', text: 'New Computer Lab inaugurated by Bishoftu Mayor.' }
    ];
    const rotator = document.getElementById('announcementRotator');
    let currentAnnouncement = 0;

    function updateAnnouncement() {
        if (rotator) {
            const ann = announcements[currentAnnouncement];
            rotator.innerHTML = `<p><strong>${ann.date}</strong> — ${ann.text}</p>`;
            currentAnnouncement = (currentAnnouncement + 1) % announcements.length;
        }
    }
    if (rotator) {
        updateAnnouncement(); // initial
        setInterval(updateAnnouncement, 5000);
    }

    // 4. Gallery modal image viewer
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const closeModal = document.getElementById('closeModal');
    const galleryThumbs = document.querySelectorAll('.gallery-thumb');

    galleryThumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            modal.style.display = 'flex';
            modalImg.src = thumb.src;
            modalImg.alt = thumb.alt;
            document.body.style.overflow = 'hidden'; // prevent scrolling
        });
    });

    function closeModalHandler() {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }

    if (closeModal) {
        closeModal.addEventListener('click', closeModalHandler);
    }
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModalHandler();
    });

    // 5. Smooth scrolling navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // 6. Contact form validation
    const contactForm = document.getElementById('contactForm');
    const formError = document.getElementById('formError');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            let errorMsg = '';

            if (!name) errorMsg = 'Name is required.';
            else if (!email) errorMsg = 'Email is required.';
            else if (!/^\S+@\S+\.\S+$/.test(email)) errorMsg = 'Enter a valid email address.';
            else if (!message) errorMsg = 'Message cannot be empty.';

            if (errorMsg) {
                formError.textContent = errorMsg;
            } else {
                formError.textContent = '';
                alert('Thank you for contacting Golden Academy. We will respond soon.');
                contactForm.reset();
            }
        });
    }

    // 7. Animated statistics counters
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    function animateCounters() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const current = parseInt(stat.innerText, 10);
            if (current < target) {
                const increment = Math.ceil(target / 50); // smooth step
                let newVal = current + increment;
                if (newVal > target) newVal = target;
                stat.innerText = newVal;
            }
        });
    }

    function startCounterAnimation() {
        if (!animated) {
            animated = true;
            const interval = setInterval(() => {
                let allDone = true;
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'), 10);
                    const current = parseInt(stat.innerText, 10);
                    if (current < target) allDone = false;
                });
                animateCounters();
                if (allDone) clearInterval(interval);
            }, 30);
        }
    }

    // Trigger counters when stats section is in view
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startCounterAnimation();
                    observer.disconnect(); // run once
                }
            });
        }, { threshold: 0.5 });
        observer.observe(statsSection);
    }

    // 8. Enroll Now button alert (demo)
    document.getElementById('enrollBtn')?.addEventListener('click', () => {
        alert('Thank you for your interest! Please visit our Contact section.');
    });

})();
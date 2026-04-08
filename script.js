// Typing Animation
const tagline = "Website Developer | Software Engineer | Music Producer";
let i = 0;
function typeEffect() {
    if (i < tagline.length) {
        document.getElementById("typing-text").innerHTML += tagline.charAt(i);
        i++;
        setTimeout(typeEffect, 100);
    }
}

// Navbar Scroll Effect
window.addEventListener("scroll", () => {
    const header = document.querySelector("#header");
    header.classList.toggle("scrolled", window.scrollY > 50);
});

// Burger Menu Toggle
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    nav.classList.toggle('active');
    
    // Animate burger
    burger.classList.toggle('toggle');
});

// Scroll Reveal Animations
ScrollReveal().reveal('.section-title', { delay: 200, origin: 'top', distance: '50px' });
ScrollReveal().reveal('.skill-card', { delay: 300, interval: 200, origin: 'bottom', distance: '50px' });
ScrollReveal().reveal('.project-card', { delay: 300, interval: 200, scale: 0.85 });

// Project Filtering
const filterBtns = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-card");

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");
        
        projects.forEach(project => {
            if (filter === "all" || project.getAttribute("data-category") === filter) {
                project.style.display = "block";
            } else {
                project.style.display = "none";
            }
        });
    });
});

// Simple Form Validation
document.getElementById("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    if(name) {
        alert(`Thanks ${name}! Your message has been sent successfully.`);
        document.getElementById("contact-form").reset();
    }
});

// Stats Counter Animation
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsSection = document.getElementById('stats');
    
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    if (isInViewport(statsSection)) {
        statNumbers.forEach((stat, index) => {
            const target = parseInt(stat.textContent);
            let current = 0;
            const increment = target / 100;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    const suffixes = ['', '+', '+', '+'];
                    stat.textContent = target.toLocaleString() + suffixes[index];
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current).toLocaleString();
                }
            }, 20);
        });
        window.removeEventListener('scroll', animateStats);
    }
}

window.addEventListener('scroll', animateStats);

// Back to Top Button
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
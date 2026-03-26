// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// Progress Bar Logic
gsap.to('.progress-bar', {
    scaleX: 1,
    transformOrigin: "left",
    ease: "none",
    scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3
    }
});

// Background Parallax
gsap.to('.blob-1', { y: 200, scrollTrigger: { scrub: true } });
gsap.to('.blob-2', { y: -200, scrollTrigger: { scrub: true } });
gsap.to('.blob-3', { x: -100, y: 100, scrollTrigger: { scrub: true } });

// Custom Cursor Logic
const cursor = document.querySelector('.cursor-glow');
document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out"
    });
});

document.addEventListener('mousedown', () => {
    gsap.to(cursor, { scale: 1.5, opacity: 0.8 });
});

document.addEventListener('mouseup', () => {
    gsap.to(cursor, { scale: 1, opacity: 0.6 });
});

// Loader Logic with Fallback
function hideLoader() {
    const loader = document.getElementById('loader');
    if (loader && loader.style.display !== 'none') {
        gsap.to(loader, {
            opacity: 0,
            duration: 1,
            onComplete: () => {
                loader.style.display = 'none';
                initHeroAnimation();
                ScrollTrigger.refresh(); // Critical: Recalculate positions after layout change
            }
        });
    }
}

// Fallback: Force hide loader after 5 seconds if window.load hasn't fired
const loaderTimeout = setTimeout(hideLoader, 5000);

window.addEventListener('load', () => {
    clearTimeout(loaderTimeout);
    hideLoader();
});

// Hero Section Animations
function initHeroAnimation() {
    const tl = gsap.timeline();
    tl.from('.subtitle', { opacity: 0, y: 20, duration: 0.8, ease: "power3.out" })
      .from('.title', { opacity: 0, y: 40, duration: 1, ease: "power4.out" }, "-=0.4")
      .from('.author', { opacity: 0, duration: 0.6 }, "-=0.5")
      .from('.btn-start', { opacity: 0, scale: 0.8, duration: 0.8, ease: "back.out(1.7)" }, "-=0.3")
      .from('.scroll-indicator', { opacity: 0, y: -20, duration: 0.5 }, "-=0.2");
}

// Empathize Section: Card Stagger (Integrated with Scroll Reveal)
function revealEmpathize() {
    gsap.from('.problem-card', {
        opacity: 0,
        y: 20,
        stagger: 0.15,
        duration: 0.6,
        ease: "power2.out"
    });
}

// Update the global reveal to call section-specific animations
panels.forEach((panel, i) => {
    if (i === 0) return; // Skip hero

    const content = panel.querySelector('.content');
    gsap.from(content, {
        scrollTrigger: {
            trigger: panel,
            start: "top 85%",
            onEnter: () => {
                if (panel.id === 'empathize') revealEmpathize();
                if (panel.id === 'test') revealTest();
            }
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power2.out"
    });
});

// Test Section: Timeline Stagger
function revealTest() {
    gsap.from('.timeline-item', {
        opacity: 0,
        x: -20,
        stagger: 0.2,
        duration: 0.6,
        ease: "power2.out"
    });
}

// Insights Section: Counter Animation (Individual Triggers)
gsap.utils.toArray('.number').forEach(num => {
    gsap.from(num, {
        scrollTrigger: {
            trigger: num,
            start: "top 95%", // Earlier trigger for better visibility
            toggleActions: "play none none none"
        },
        innerHTML: 0,
        duration: 2,
        snap: { innerHTML: 1 },
        ease: "power2.out"
    });
});

// Final Polish: Refresh ScrollTrigger after a short delay
window.addEventListener('load', () => { setTimeout(() => ScrollTrigger.refresh(), 1000); });

// Define Section: Text Reveal
const revealText = document.querySelector('.reveal-text');
if (revealText) {
    gsap.from(revealText, {
        scrollTrigger: {
            trigger: '#define',
            start: "top 70%"
        },
        opacity: 0,
        scale: 0.9,
        duration: 1.5,
        ease: "power4.out"
    });
}

// Ideate Section: Parallax Solutions
gsap.utils.toArray('.solution-card.parallax').forEach(card => {
    const depth = parseFloat(card.getAttribute('data-speed'));
    gsap.to(card, {
        scrollTrigger: {
            trigger: '#ideate',
            start: "top bottom",
            end: "bottom top",
            scrub: true
        },
        y: depth * -200,
        ease: "none"
    });
});

// Prototype Section: Flow Animation
gsap.set('.pulse-line', { scaleX: 0 }); // Initial state
gsap.timeline({
    scrollTrigger: {
        trigger: '#prototype',
        start: "top 60%"
    }
})
.from('.node', { opacity: 0, scale: 0, stagger: 0.3, duration: 0.6, ease: "back.out" })
.to('.pulse-line', { scaleX: 1, transformOrigin: "left", stagger: 0.3, duration: 1, ease: "power2.inOut" }, "-=0.6");

// Top Button Toggle
const topBtn = document.createElement('button');
topBtn.innerHTML = '↑';
topBtn.className = 'top-btn glass';
document.body.appendChild(topBtn);

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        gsap.to(topBtn, { opacity: 1, scale: 1, duration: 0.3 });
    } else {
        gsap.to(topBtn, { opacity: 0, scale: 0, duration: 0.3 });
    }
});

topBtn.addEventListener('click', () => {
    gsap.to(window, { scrollTo: 0, duration: 2, ease: "power4.inOut" });
});

// Thank You Section: Glow Pulse
gsap.to('.final-glow', {
    scale: 1.2,
    opacity: 0.3,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

// Smooth Scrolling (Optional: Simple Implementation)
// If adding a library like Lenis, it would go here.
// For now, standard native smooth scroll is handled by CSS if needed,
// but GSAP ScrollTrigger works well with standard.

// Icons and Interactive Elements
const icons = {
    overcrowded: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`,
    waiting: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
    missed: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
    tracking: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`
};

document.getElementById('icon-overcrowded').innerHTML = icons.overcrowded;
document.getElementById('icon-waiting').innerHTML = icons.waiting;
document.getElementById('icon-missed').innerHTML = icons.missed;
document.getElementById('icon-tracking').innerHTML = icons.tracking;

// Start Button Scroll
document.querySelector('.btn-start').addEventListener('click', () => {
    gsap.to(window, {
        scrollTo: '#empathize',
        duration: 1.5,
        ease: "power4.inOut"
    });
});

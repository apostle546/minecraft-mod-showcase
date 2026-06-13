// Loading Screen
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 500);
        }
    }, 1000);
});

// Back to Top
window.addEventListener('scroll', () => {
    const btn = document.getElementById('backToTop');
    if (btn) {
        btn.style.display = window.scrollY > 300 ? 'block' : 'none';
    }
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Filter Mods
function filterMods(type) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    document.querySelectorAll('.mod-card').forEach(card => {
        if (type === 'all') {
            card.style.display = 'block';
        } else {
            const tag = card.querySelector('.mod-tag');
            if (tag.classList.contains(type)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        }
    });
}

// Search Mods
function searchMods() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    document.querySelectorAll('.mod-card').forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const desc = card.querySelector('p').textContent.toLowerCase();
        if (title.includes(input) || desc.includes(input)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Dark/Light Mode Toggle
function toggleTheme() {
    document.body.classList.toggle('light');
    const btn = document.querySelector('.theme-toggle');
    btn.textContent = document.body.classList.contains('light') ? '☀️' : '🌙';
}

// Animated Particles in Hero
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.width = Math.random() * 6 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDuration = Math.random() * 4 + 3 + 's';
        particle.style.animationDelay = Math.random() * 3 + 's';
        hero.appendChild(particle);
    }
}
createParticles();

// Gallery Tab Switch
function switchTab(tab, btn) {
    document.querySelectorAll('.tab-content').forEach(t => {
        t.classList.remove('active');
    });
    document.querySelectorAll('.gallery-tab').forEach(t => {
        t.classList.remove('active');
    });
    document.getElementById('tab-' + tab).classList.add('active');
    btn.classList.add('active');
}

// Contact Form
function submitForm() {
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;

    if (!name || !email || !message) {
        alert('Please fill in all fields!');
        return;
    }

    document.getElementById('formSuccess').style.display = 'block';
    document.getElementById('contactName').value = '';
    document.getElementById('contactEmail').value = '';
    document.getElementById('contactMessage').value = '';
}
// Hamburger Menu
function toggleMenu() {
    const nav = document.querySelector('.nav-links');
    nav.classList.toggle('open');
}
// Close mobile menu when link clicked
function closeMenu() {
    const nav = document.querySelector('.nav-links');
    nav.classList.remove('open');
}

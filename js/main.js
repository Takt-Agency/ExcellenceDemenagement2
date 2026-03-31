/* ============================================================
   Excellence Déménagement – Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initScrollAnimations();
    initCalculator();
    initDevisForm();
    initSmoothScroll();
});

/* ===== NAVBAR SCROLL EFFECT ===== */
function initNavbar() {
    const navbar = document.querySelector('.navbar-custom');
    if (!navbar) return;

    const onScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

/* ===== SCROLL ANIMATIONS (Intersection Observer) ===== */
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

/* ===== SMOOTH SCROLL FOR ANCHOR LINKS ===== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#' || href.length < 2) return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navHeight = document.querySelector('.navbar-custom')?.offsetHeight || 0;
                const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
                window.scrollTo({ top, behavior: 'smooth' });

                // Close mobile nav
                closeMobileNav();
            }
        });
    });
}

/* ===== CLOSE MOBILE NAV ===== */
function closeMobileNav() {
    const navCollapse = document.getElementById('navbarNav');
    if (navCollapse && navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
    }
}

/* ===== VOLUME CALCULATOR ===== */
const calcItems = [
    { name: 'Canapé (2-3 places)', vol: 2.0, icon: 'bi-lamp-fill' },
    { name: 'Lit double', vol: 1.5, icon: 'bi-moon-stars-fill' },
    { name: 'Lit simple', vol: 1.0, icon: 'bi-moon-fill' },
    { name: 'Armoire / Penderie', vol: 2.5, icon: 'bi-door-closed-fill' },
    { name: 'Commode', vol: 1.0, icon: 'bi-inbox-fill' },
    { name: 'Table + 4 chaises', vol: 1.5, icon: 'bi-grid-3x3-gap-fill' },
    { name: 'Bureau', vol: 1.0, icon: 'bi-display-fill' },
    { name: 'Machine à laver', vol: 0.8, icon: 'bi-gear-wide-connected' },
    { name: 'Réfrigérateur', vol: 1.0, icon: 'bi-snow2' },
    { name: 'Cartons (lot de 10)', vol: 1.0, icon: 'bi-box-fill' },
    { name: 'Bibliothèque', vol: 1.5, icon: 'bi-book-half' },
    { name: 'Télévision', vol: 0.3, icon: 'bi-tv-fill' },
    { name: 'Fauteuil', vol: 1.0, icon: 'bi-aspect-ratio-fill' },
    { name: 'Micro-ondes / Four', vol: 0.3, icon: 'bi-fire' },
];

const counts = new Array(calcItems.length).fill(0);

function initCalculator() {
    renderCalc();
}

function renderCalc() {
    const container = document.getElementById('calc-items');
    if (!container) return;

    container.innerHTML = calcItems.map((item, i) => `
        <div class="calc-item" data-index="${i}">
            <label><i class="bi ${item.icon}"></i>${item.name}</label>
            <span class="vol">${item.vol} m³</span>
            <div class="calc-controls">
                <button type="button" onclick="updateCalc(${i}, -1)" aria-label="Moins">−</button>
                <span class="count" id="count-${i}">0</span>
                <button type="button" onclick="updateCalc(${i}, 1)" aria-label="Plus">+</button>
            </div>
        </div>
    `).join('');

    updateTotal();
}

function updateCalc(index, delta) {
    counts[index] = Math.max(0, counts[index] + delta);
    const countEl = document.getElementById('count-' + index);
    if (countEl) {
        countEl.textContent = counts[index];
        // Pulse animation
        countEl.style.transform = 'scale(1.3)';
        setTimeout(() => countEl.style.transition = 'transform 0.2s', 0);
        setTimeout(() => countEl.style.transform = 'scale(1)', 150);
    }
    updateTotal();
}

function updateTotal() {
    let total = 0;
    counts.forEach((c, i) => total += c * calcItems[i].vol);
    const el = document.getElementById('total-m3');
    if (el) el.textContent = total.toFixed(1);
}

/* ===== DEVIS FORM ===== */
function initDevisForm() {
    const form = document.getElementById('devisForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        submitDevis();
    });
}

function submitDevis() {
    const form = document.getElementById('devisForm');
    const success = document.getElementById('devisSuccess');
    if (form && success) {
        form.style.opacity = '0';
        form.style.transform = 'translateY(-10px)';
        form.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            form.style.display = 'none';
            success.style.display = 'block';
            success.style.opacity = '0';
            success.style.transform = 'translateY(10px)';
            setTimeout(() => {
                success.style.transition = 'all 0.5s ease';
                success.style.opacity = '1';
                success.style.transform = 'translateY(0)';
            }, 50);
        }, 300);
    }
}

/* ===== PAGE NAVIGATION (SPA-like) ===== */
function showPage(pageId) {
    // Navigate to the page
    if (pageId === 'accueil') {
        window.location.href = 'index.html';
    } else if (['drancy', 'paris', 'idf', 'bobigny', 'bondy', 'pantin'].includes(pageId)) {
        window.location.href = 'pages/' + pageId + '.html';
    } else if (pageId.startsWith('blog')) {
        window.location.href = 'pages/' + pageId + '.html';
    } else if (pageId === 'services') {
        window.location.href = 'pages/services.html';
    } else if (pageId === 'devis') {
        window.location.href = 'pages/devis.html';
    } else if (pageId === 'blog') {
        window.location.href = 'pages/blog.html';
    } else if (pageId === 'contact') {
        window.location.href = 'pages/contact.html';
    }
}

/* ===== COUNTER ANIMATION ===== */
function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(el => {
        const target = parseInt(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        let current = 0;
        const step = Math.ceil(target / 40);
        const interval = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(interval);
            }
            el.textContent = prefix + current + suffix;
        }, 30);
    });
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

document.addEventListener('DOMContentLoaded', () => {
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) statsObserver.observe(statsSection);
});

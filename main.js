/* ===================================================
   Zümra Tekstil – main.js
   =================================================== */

const WHATSAPP_PHONE = '905536642354';

// ---- Utility ----
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ---- Navbar scroll effect ----
const navbar = $('#navbar');
const scrollTopBtn = $('#scrollTop');

window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 30);
    scrollTopBtn.classList.toggle('visible', y > 400);
});

// ---- Burger menu ----
const burger = $('#burger');
const navLinks = $('#navLinks');

burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    navLinks.classList.toggle('open');
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        burger.classList.remove('open');
        navLinks.classList.remove('open');
    });
});

// ---- Scroll to top ----
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- Reveal on scroll ----
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

$$('.reveal').forEach((el, i) => {
    // Stagger siblings within same parent
    el.style.transitionDelay = (i % 6) * 0.08 + 's';
    revealObserver.observe(el);
});

// ---- Active nav link on scroll ----
const sections = $$('section[id]');
const navAnchor = $$('.nav-links a');

const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navAnchor.forEach((a) => {
                    a.classList.toggle('active-nav', a.getAttribute('href') === `#${id}`);
                });
            }
        });
    },
    { rootMargin: '-40% 0px -55% 0px' }
);
sections.forEach((sec) => sectionObserver.observe(sec));

// ---- Service card selection ----
const cards = $$('.service-card');
const serviceSelect = $('#selectedService');
const contactSection = $('#contact');

cards.forEach((card) => {
    card.addEventListener('click', () => {
        // Toggle active
        cards.forEach((c) => c.classList.remove('active'));
        card.classList.add('active');

        // Fill the form dropdown
        const service = card.dataset.service;
        serviceSelect.value = service;
        serviceSelect.dispatchEvent(new Event('change'));

        // Smooth scroll to contact
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Briefly highlight select
        serviceSelect.classList.add('highlight');
        setTimeout(() => serviceSelect.classList.remove('highlight'), 800);
    });
});

// Also sync: if dropdown changes manually, update card highlights
serviceSelect.addEventListener('change', () => {
    const val = serviceSelect.value;
    cards.forEach((c) => {
        c.classList.toggle('active', c.dataset.service === val);
    });
});

// ---- Contact form → WhatsApp ----
const form = $('#contactForm');
const waBtn = $('#waBtn');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const service = $('#selectedService').value;
    const name = $('#userName').value.trim();
    const phone = $('#userPhone').value.trim();
    const message = $('#userMessage').value.trim();

    let valid = true;

    // Basic validation
    if (!name) {
        $('#userName').classList.add('error');
        valid = false;
    } else {
        $('#userName').classList.remove('error');
    }

    if (!valid) {
        shakeForm();
        return;
    }

    // Build WhatsApp message
    let wa = `Merhaba Zümra Tekstil! 👋\n`;
    wa += `━━━━━━━━━━━━━━━━━━━━\n`;
    if (service) wa += `🪡 *Hizmet:* ${service}\n`;
    wa += `👤 *Ad Soyad:* ${name}\n`;
    if (phone) wa += `📞 *Telefon:* ${phone}\n`;
    if (message) wa += `📝 *Not:* ${message}\n`;
    wa += `━━━━━━━━━━━━━━━━━━━━\n`;
    wa += `Randevu almak istiyorum, bilgi verir misiniz?`;

    const encoded = encodeURIComponent(wa);
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`;

    // Animate button
    waBtn.textContent = '✓ WhatsApp açılıyor...';
    waBtn.style.background = 'linear-gradient(135deg, #20BA5A, #0F7A6A)';

    setTimeout(() => {
        window.open(url, '_blank', 'noopener,noreferrer');
        resetBtn();
    }, 600);
});

function resetBtn() {
    setTimeout(() => {
        waBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
      </svg>
      WhatsApp'a Gönder`;
        waBtn.style.background = 'linear-gradient(135deg, #25D366, #128C7E)';
    }, 2000);
}

function shakeForm() {
    form.animate(
        [
            { transform: 'translateX(0)' },
            { transform: 'translateX(-6px)' },
            { transform: 'translateX(6px)' },
            { transform: 'translateX(-6px)' },
            { transform: 'translateX(0)' },
        ],
        { duration: 350, easing: 'ease-in-out' }
    );
}

// Remove error class on input
$$('input, select, textarea').forEach((el) => {
    el.addEventListener('input', () => el.classList.remove('error'));
});

// Highlight select style (add to CSS dynamically)
const style = document.createElement('style');
style.textContent = `
  #selectedService.highlight {
    border-color: var(--gold);
    box-shadow: 0 0 0 6px rgba(200,169,110,.2);
    animation: pulse-gold 0.8s ease;
  }
  @keyframes pulse-gold {
    0%   { box-shadow: 0 0 0 0 rgba(200,169,110,.5); }
    70%  { box-shadow: 0 0 0 10px rgba(200,169,110,0); }
    100% { box-shadow: 0 0 0 0 rgba(200,169,110,0); }
  }
  .active-nav {
    color: var(--gold) !important;
  }
  .active-nav::after {
    width: 100% !important;
  }
`;
document.head.appendChild(style);

// ---- Parallax on hero shapes (subtle) ----
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 18;
    const y = (e.clientY / window.innerHeight - 0.5) * 18;
    const shapes = $$('.shape');
    shapes[0] && (shapes[0].style.transform = `translate(${x * 0.6}px, ${y * 0.6}px)`);
    shapes[1] && (shapes[1].style.transform = `translate(${-x * 0.4}px, ${-y * 0.4}px)`);
    shapes[2] && (shapes[2].style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`);
});

// ---- Smooth number counter for about stats (on scroll) ----
function animateCount(el, target, suffix = '') {
    let start = 0;
    const duration = 1400;
    const startTime = performance.now();
    const update = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(ease * target);
        el.textContent = current + suffix;
        if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
}

// Trigger counters when about section visible
const aboutSection = $('#about');
let countersRan = false;
const aboutObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !countersRan) {
        countersRan = true;
        // Counters are in SVG text elements — query by approximate content
        const svgTexts = aboutSection.querySelectorAll('text');
        svgTexts.forEach((t) => {
            const txt = t.textContent;
            if (txt.includes('10+')) { t.textContent = '10+'; }
            if (txt.includes('500+')) { t.textContent = '500+'; }
        });
        aboutObserver.disconnect();
    }
}, { threshold: 0.5 });
if (aboutSection) aboutObserver.observe(aboutSection);

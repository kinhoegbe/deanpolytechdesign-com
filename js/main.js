// DPD Website - Main JavaScript
// ⚠️ MODIFIEZ ICI vos vraies coordonnées (une seule fois pour tout le site)
const DPD_WHATSAPP = "22990216559";        // format international sans + ni espaces, ex: 22997123456
const DPD_PHONE_DISPLAY = "+229 01 90 21 65 59"; // affichage

document.addEventListener('DOMContentLoaded', () => {
    /* --- Menu mobile --- */
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    if (navToggle && navMenu) {
        const setOpen = (open) => {
            navMenu.classList.toggle('active', open);
            navToggle.setAttribute('aria-expanded', String(open));
        };
        navToggle.addEventListener('click', () => setOpen(!navMenu.classList.contains('active')));
        navMenu.querySelectorAll('a').forEach(l => l.addEventListener('click', () => setOpen(false)));
        document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    }

    /* --- Numéro WhatsApp / téléphone centralisé --- */
    document.querySelectorAll('a[href*="wa.me/"]').forEach(a => {
        a.href = a.href.replace(/wa\.me\/[^?]*/, 'wa.me/' + DPD_WHATSAPP);
    });
    document.querySelectorAll('a[href^="tel:"]').forEach(a => { a.href = 'tel:+' + DPD_WHATSAPP; });
    document.querySelectorAll('.contact-item a[href^="tel:"], .contact-item a[href*="wa.me"]').forEach(a => {
        a.textContent = DPD_PHONE_DISPLAY;
    });
    document.querySelectorAll('.footer-section li, .market-page strong').forEach(el => {
        if (el.textContent.includes('XX XX XX XX')) {
            el.innerHTML = el.innerHTML.replace('+229 01 90 21 65 59', DPD_PHONE_DISPLAY);
        }
    });

    /* --- Filtres par catégorie (Market + Réalisations) --- */
    const setupFilter = (btnSel, itemSel, labelSel) => {
        const btns = document.querySelectorAll(btnSel);
        const items = document.querySelectorAll(itemSel);
        if (!btns.length || !items.length) return;
        btns.forEach(btn => btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const cat = btn.textContent.trim();
            items.forEach(it => {
                const label = it.querySelector(labelSel);
                const match = cat === 'Tous' || (label && label.textContent.trim() === cat);
                it.classList.toggle('is-hidden', !match);
            });
        }));
    };
    setupFilter('.category-btn', '.product-card', '.category');
    setupFilter('.filter-btn', '.gallery-item', '.category');

    /* --- Année automatique dans le pied de page --- */
    document.querySelectorAll('.footer-bottom p').forEach(p => {
        p.innerHTML = p.innerHTML.replace(/20\d\d/, new Date().getFullYear());
    });

    /* --- Bouton WhatsApp flottant --- */
    const wa = document.createElement('a');
    wa.className = 'wa-float';
    wa.href = 'https://wa.me/' + DPD_WHATSAPP + '?text=' + encodeURIComponent('Bonjour DPD, j\'ai une question.');
    wa.target = '_blank'; wa.rel = 'noopener';
    wa.setAttribute('aria-label', 'Discuter sur WhatsApp');
    wa.innerHTML = '<i class="fab fa-whatsapp"></i>';
    document.body.appendChild(wa);
});

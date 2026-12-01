/**
 * YUMMYO RESTAURANT - Main Interaction Script
 * Location: Puzhakkattiri, Malappuram, Kerala
 */

document.addEventListener('DOMContentLoaded', () => {
  updateOpenStatus();
  setInterval(updateOpenStatus, 60000);
  initMobileDrawer();
  initMenuTabs();
  initGalleryLightbox();
  initEnquiryForm();
  initScrollAnimations();
});

/**
 * Live Open / Closed badge based on 9:30 AM - 11:00 PM IST
 */
function updateOpenStatus() {
  const badges = document.querySelectorAll('.live-hours-badge');
  if (!badges.length) return;

  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const ist = new Date(utc + 3600000 * 5.5);

  const mins = ist.getHours() * 60 + ist.getMinutes();
  const isOpen = mins >= (9 * 60 + 30) && mins < (23 * 60);

  badges.forEach(el => {
    if (isOpen) {
      el.className = 'status-badge status-open live-hours-badge';
      el.textContent = 'Open now • Closes at 11 PM';
    } else {
      el.className = 'status-badge status-closed live-hours-badge';
      el.textContent = 'Closed now • Opens at 9:30 AM';
    }
  });
}

/**
 * Mobile navigation drawer
 */
function initMobileDrawer() {
  const openBtn = document.querySelector('.mobile-menu-btn');
  const closeBtn = document.querySelector('.drawer-close-btn');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.drawer-backdrop');

  if (!openBtn || !drawer || !backdrop) return;

  const open = () => {
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  openBtn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) close();
  });
}

/**
 * Menu category tabs
 */
function initMenuTabs() {
  const tabs = document.querySelectorAll('.menu-tab-btn');
  const sections = document.querySelectorAll('.menu-section');

  if (!tabs.length || !sections.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const target = tab.getAttribute('data-category');
      sections.forEach(sec => {
        const cat = sec.getAttribute('data-category');
        sec.style.display = (target === 'all' || cat === target) ? 'block' : 'none';
      });
    });
  });
}

/**
 * Gallery lightbox
 */
function initGalleryLightbox() {
  const items = document.querySelectorAll('.masonry-item');
  const modal = document.querySelector('.lightbox-modal');
  if (!items.length || !modal) return;

  const imgEl = modal.querySelector('.lightbox-img');
  const capEl = modal.querySelector('.lightbox-caption');
  const closeBtn = modal.querySelector('.lightbox-close');
  const prevBtn = modal.querySelector('.lightbox-nav.prev');
  const nextBtn = modal.querySelector('.lightbox-nav.next');

  let index = 0;
  const photos = Array.from(items).map(item => ({
    src: item.getAttribute('data-src') || item.querySelector('img').src,
    title: item.getAttribute('data-title') || '',
    desc: item.getAttribute('data-desc') || ''
  }));

  const show = i => {
    index = (i + photos.length) % photos.length;
    const p = photos[index];
    imgEl.src = p.src;
    imgEl.alt = p.title;
    capEl.innerHTML = `<strong>${p.title}</strong>${p.desc ? ` — ${p.desc}` : ''}`;
  };

  const close = () => {
    modal.classList.remove('is-active');
    document.body.style.overflow = '';
  };

  items.forEach((item, i) => {
    item.addEventListener('click', () => {
      show(i);
      modal.classList.add('is-active');
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', close);
  modal.addEventListener('click', e => {
    if (e.target === modal) close();
  });

  if (prevBtn) prevBtn.addEventListener('click', e => { e.stopPropagation(); show(index - 1); });
  if (nextBtn) nextBtn.addEventListener('click', e => { e.stopPropagation(); show(index + 1); });

  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('is-active')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
}

/**
 * Table reservation / party enquiry form
 */
function initEnquiryForm() {
  const form = document.getElementById('enquiryForm');
  if (!form) return;

  const dateInput = form.querySelector('[name="date"]');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  const successBox = document.getElementById('formSuccess');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.querySelector('[name="name"]').value.trim();
    const phone = form.querySelector('[name="phone"]').value.trim();
    const type = form.querySelector('[name="type"]').value;
    const guests = form.querySelector('[name="guests"]').value;
    const date = dateInput ? dateInput.value : '';
    const time = form.querySelector('[name="time"]').value;
    const notes = form.querySelector('[name="notes"]').value.trim();

    if (!name || !phone) {
      alert('Please enter your name and phone number.');
      return;
    }

    const message = [
      'Hello Yummyo Restaurant!',
      `Enquiry: ${type}`,
      `Name: ${name}`,
      `Phone/WhatsApp: ${phone}`,
      `Guests / portions: ${guests}`,
      `Date: ${date}`,
      `Preferred time: ${time}`,
      notes ? `Notes: ${notes}` : ''
    ].filter(Boolean).join('\n');
    const waUrl = `https://wa.me/919988131372?text=${encodeURIComponent(message)}`;

    window.open(waUrl, '_blank', 'noopener,noreferrer');

    if (successBox) {
      const greeting = document.createElement('strong');
      greeting.textContent = `Thank you, ${name}!`;

      const instructions = document.createElement('p');
      instructions.textContent = 'WhatsApp is open with your enquiry ready. Tap Send there to message the restaurant.';

      const fallbackLink = document.createElement('a');
      fallbackLink.href = waUrl;
      fallbackLink.target = '_blank';
      fallbackLink.rel = 'noopener noreferrer';
      fallbackLink.className = 'btn btn-whatsapp';
      fallbackLink.textContent = 'Open WhatsApp to send';

      successBox.replaceChildren(greeting, instructions, fallbackLink);
      successBox.style.display = 'block';
    }

    form.reset();
    if (dateInput) {
      dateInput.value = new Date().toISOString().split('T')[0];
    }
  });
}

function initScrollAnimations() {
  const targets = document.querySelectorAll([
    '.page-banner .container',
    'main > section:not(.hero)',
    '.category-tile',
    '.menu-highlight-card',
    '.info-box',
    '.craft-card',
    '.gallery-photo-group',
    '.contact-grid > *'
  ].join(','));

  if (!targets.length || !('IntersectionObserver' in window)
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

  targets.forEach(target => {
    target.classList.add('scroll-reveal');
    observer.observe(target);
  });
}

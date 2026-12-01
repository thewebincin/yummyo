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

    const msg = `Hello Yummyo Restaurant!%0A*Enquiry:* ${encodeURIComponent(type)}%0A*Name:* ${encodeURIComponent(name)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Guests/Portions:* ${encodeURIComponent(guests)}%0A*Date & Time:* ${encodeURIComponent(date)} (${encodeURIComponent(time)})${notes ? `%0A*Notes:* ${encodeURIComponent(notes)}` : ''}`;
    const waUrl = `https://wa.me/919988131372?text=${msg}`;

    if (successBox) {
      successBox.innerHTML = `
        <strong>Thank you, ${name}!</strong>
        <p style="margin:0.35rem 0 0.75rem 0;font-size:0.9rem;">Your enquiry is ready. Tap below to send it directly to our restaurant desk on WhatsApp for quick confirmation:</p>
        <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp" style="padding:0.55rem 1rem;font-size:0.875rem;">Send via WhatsApp</a>
      `;
      successBox.style.display = 'block';
    }

    form.reset();
    if (dateInput) {
      dateInput.value = new Date().toISOString().split('T')[0];
    }
  });
}

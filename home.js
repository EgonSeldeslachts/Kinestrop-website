// Kine Strop — Homepage Interactiviteit

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobiel menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('active');
      mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Subtiele schaduw bij scrollen + actieve menulink
  const header = document.querySelector('.site-header');
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  const onScroll = () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 16);
    }

    const pos = window.scrollY + 140;
    let current = '';
    sections.forEach(sec => {
      if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
        current = sec.id;
      }
    });

    navItems.forEach(item => {
      const href = item.getAttribute('href');
      item.classList.toggle('active', href === `#${current}`);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 3. FAQ categorie-tabs
  const tabBtns = document.querySelectorAll('.faq-tab-btn');
  const tabPanels = document.querySelectorAll('.faq-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      tabPanels.forEach(panel => {
        panel.classList.toggle('active', panel.id === target);
      });
    });
  });

  // 4. FAQ accordeon met aria-expanded
  document.querySelectorAll('.faq-question').forEach(btn => {
    const parentItem = btn.closest('.faq-item');
    btn.setAttribute('aria-expanded', parentItem && parentItem.classList.contains('active') ? 'true' : 'false');

    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const panel = btn.closest('.faq-panel');
      const isOpen = item.classList.contains('active');

      panel.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('active');
        const q = i.querySelector('.faq-question');
        if (q) q.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 5. GDPR 2-klik Google Maps voor huisbezoek-zone
  const loadMapBtn = document.getElementById('loadMapBtn');
  const faqMapBox = document.getElementById('faqMapBox');
  if (loadMapBtn && faqMapBox) {
    loadMapBtn.addEventListener('click', () => {
      faqMapBox.style.padding = '0';
      faqMapBox.innerHTML = `
        <iframe
          src="https://www.google.com/maps/d/embed?mid=188m9L7TONj9eIHx2U1THp-Ruv6ZNaUA"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          title="Werkingsgebied huisbezoeken Kine Strop Gent">
        </iframe>
      `;
    });
  }

  // 6. Galerij lightbox
  const lightbox = document.getElementById('imageLightbox');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  if (lightbox && lightboxImg) {
    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    };

    document.querySelectorAll('.gallery-item').forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (!img) return;
        lightboxImg.src = img.src;
        lightboxCaption.textContent = img.dataset.caption || img.alt || 'Kine Strop Gent';
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
    });
  }

  // 7. Intake-modal (algemeen én per therapeut)
  const bookingModal = document.getElementById('bookingModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const cancelModalBtn = document.getElementById('cancelModalBtn');
  const confirmBookingBtn = document.getElementById('confirmBookingBtn');
  const therapistNote = document.getElementById('modalTherapistNote');

  const closeModal = () => {
    if (!bookingModal) return;
    bookingModal.classList.remove('active');
    bookingModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const openModal = (therapist) => {
    if (!bookingModal) return;
    if (therapistNote) {
      if (therapist) {
        therapistNote.textContent = `Je kiest zo meteen voor een afspraak bij ${therapist} in de online planner.`;
        therapistNote.style.display = 'block';
      } else {
        therapistNote.textContent = '';
        therapistNote.style.display = 'none';
      }
    }
    bookingModal.classList.add('active');
    bookingModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  document.querySelectorAll('.js-book-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      openModal(btn.dataset.therapist || '');
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (cancelModalBtn) cancelModalBtn.addEventListener('click', closeModal);
  if (confirmBookingBtn) {
    confirmBookingBtn.addEventListener('click', () => setTimeout(closeModal, 120));
  }
  if (bookingModal) {
    bookingModal.addEventListener('click', e => {
      if (e.target === bookingModal) closeModal();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && bookingModal && bookingModal.classList.contains('active')) closeModal();
  });

  // 8. GDPR-veilig contactformulier (directe e-mailkoppeling + kopieerknop als vangnet)
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const first = (document.getElementById('firstName')?.value || '').trim();
      const last = (document.getElementById('lastName')?.value || '').trim();
      const email = (document.getElementById('email')?.value || '').trim();
      const message = (document.getElementById('message')?.value || '').trim();
      const fullName = `${first} ${last}`.trim();

      const plainBody = `Naam: ${fullName}\nE-mail: ${email}\n\n${message}`;
      const mailtoUrl = `mailto:info@kinestrop.be?subject=${encodeURIComponent(`Vraag via kinestrop.be — ${fullName}`)}&body=${encodeURIComponent(plainBody)}`;

      window.location.href = mailtoUrl;

      formFeedback.innerHTML = `
        <strong>Je e-mailprogramma wordt geopend</strong> met je bericht aan <strong>info@kinestrop.be</strong>. Klik daar nog even op verzenden.
        <div class="form-feedback-actions">
          <a href="${mailtoUrl}" class="btn btn-primary btn-sm">Open e-mail opnieuw</a>
          <button type="button" class="btn btn-secondary btn-sm" id="copyMsgBtn">Kopieer je bericht</button>
        </div>
      `;
      formFeedback.classList.add('visible');

      const copyBtn = document.getElementById('copyMsgBtn');
      if (copyBtn && navigator.clipboard) {
        copyBtn.addEventListener('click', () => {
          navigator.clipboard.writeText(plainBody).then(() => {
            copyBtn.textContent = 'Gekopieerd! Plak in een mail naar info@kinestrop.be';
          }).catch(() => {
            copyBtn.textContent = 'Mail rechtstreeks naar info@kinestrop.be';
          });
        });
      }
    });
  }
});

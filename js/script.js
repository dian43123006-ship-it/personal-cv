/**
 * Personal Digital CV — Dian Nur Hidayah
 * Vanilla JavaScript untuk interaktivitas, manajemen data terstruktur,
 * modal detail proyek & sertifikat, navigasi aktif, dan aksesibilitas.
 */

'use strict';

/* ==========================================================================
   1. KONFIGURASI DATA TERVERIFIKASI
   Semua data di bawah ini bersumber langsung dari CV dan dokumen resmi
   yang dilampirkan. Mudah diperbarui tanpa mengubah struktur HTML.
   ========================================================================== */

const SITE_CONFIG = {
  // Pengaturan privasi kontak opsional (ubah ke true jika ingin menampilkan nomor telepon)
  showOptionalPhone: false,
  phoneDisplay: '088221497828',
  phoneHref: 'tel:+6288221497828',

  // Pengaturan visibilitas section Sertifikat (otomatis tersembunyi jika array certificates kosong)
  enableCertificatesSection: true
};

const PROJECTS_DATA = [
  {
    id: 'bestalk-djarum',
    category: 'Reportase Video',
    title: 'Reportase Video "Bestalk Beasiswa Djarum Plus 2025"',
    shortTitle: 'Bestalk Beasiswa Djarum Plus 2025',
    location: 'Politeknik Negeri Semarang',
    date: 'Mei 2025',
    layoutClass: 'project-card--wide',
    thumbClass: 'thumb-reportage',
    thumbDisplay: 'Bestalk 2025',
    thumbNote: 'Liputan Video • Kampus Polines',
    // Masukkan path foto asli jika sudah tersedia
    image: null
  },
  {
    id: 'mimpi-tanpa-batas',
    category: 'Talkshow',
    title: 'Talkshow "Mimpi Tanpa Batas"',
    shortTitle: 'Mimpi Tanpa Batas',
    location: 'Politeknik Negeri Semarang',
    date: 'April 2025',
    layoutClass: 'project-card--wide',
    thumbClass: 'thumb-talkshow',
    thumbDisplay: 'Mimpi Tanpa Batas',
    thumbNote: 'Program Talkshow • Polines',
    // Masukkan path foto asli jika sudah tersedia
    image: null
  }
];

const SKILLS_DATA = [
  {
    index: '01',
    name: 'Public Speaking',
    tag: 'Komunikasi & Presentasi',
    context: 'Kemampuan komunikasi verbal yang tercantum pada CV serta selaras dengan keterlibatan sebagai LO Pembicara, LO Moderator, dan proyek Talkshow serta Reportase Video.'
  },
  {
    index: '02',
    name: 'Teamwork',
    tag: 'Kolaborasi Tim',
    // context: 'Kemampuan bekerja sama dalam tim yang tercantum pada CV, mendukung peran organisasi di HMJ Teknik Elektro, kepanitiaan, dan proyek produksi media.'
  },
  {
    index: '03',
    name: 'Problem Solving',
    tag: 'Pemecahan Masalah',
    // context: 'Kemampuan analisis dan penyelesaian masalah yang tercantum pada CV dalam mendukung studi D4 Teknik Telekomunikasi dan koordinasi kegiatan.'
  }
  /*
   * Struktur opsional untuk menambahkan Technical Skills di masa mendatang:
   * ,{ index: '04', name: 'Nama Kemampuan Teknis', tag: 'Technical Skill', context: 'Keterangan terverifikasi.' }
   */
];

const CERTIFICATES_DATA = [
  {
    id: 'tvri-praktik-kerja',
    title: 'Sertifikat Praktik Kerja (Magang)',
    issuer: 'LPP TVRI Stasiun Jawa Tengah',
    organizer: 'Program Praktik Kerja — Tim Teknik',
    roleLabel: 'Penandatangan',
    instructor: 'Sanny Damanik (Kepala TVRI Stasiun Jawa Tengah)',
    completionDate: '31 Jul 2026',
    period: '02 Maret – 02 Agustus 2026',
    predicate: 'Sangat Baik',
    certIdLabel: 'Nomor Sertifikat',
    certId: '949/HM.00.16/II.3/VII/2026',
    imagePath: 'assets/certificates/sertifikat-magang-tvri.png',
    pdfPath: null
  },
  {
    id: 'ccna-ensa',
    title: 'CCNA: Enterprise Networking, Security, and Automation',
    issuer: 'Cisco Networking Academy',
    organizer: 'Semarang State Polytechnic',
    instructor: 'Catur Budi Waluyo',
    completionDate: '24 Feb 2026',
    certId: null,
    pdfPath: 'assets/certificates/ccna-enterprise-networking.pdf'
  },
  {
    id: 'ccna-srwe',
    title: 'CCNA: Switching, Routing, and Wireless Essentials',
    issuer: 'Cisco Networking Academy',
    organizer: 'Semarang State Polytechnic',
    instructor: 'Ari Sriyanto Nugroho',
    completionDate: '26 Jun 2025',
    certId: null,
    pdfPath: 'assets/certificates/ccna-switching-routing-wireless.pdf'
  },
  {
    id: 'linux-unhatched',
    title: 'Linux Unhatched',
    issuer: 'Cisco Networking Academy & NDG',
    organizer: 'Semarang State Polytechnic',
    instructor: 'Muhammad Anif',
    completionDate: '24 Apr 2025',
    certId: 'e1cff542-fa76-433c-8109-21c6929c29a5',
    pdfPath: 'assets/certificates/linux-unhatched.pdf'
  },
  {
    id: 'ccna-itn',
    title: 'CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    organizer: 'Semarang State Polytechnic',
    instructor: 'Catur Budi Waluyo',
    completionDate: '03 Feb 2025',
    certId: null,
    pdfPath: 'assets/certificates/ccna-introduction-to-networks.pdf'
  },
  {
    id: 'os-basics',
    title: 'Operating Systems Basics',
    issuer: 'Cisco Networking Academy',
    organizer: 'Semarang State Polytechnic',
    instructor: 'Muhammad Anif',
    completionDate: '22 Nov 2024',
    certId: null,
    pdfPath: 'assets/certificates/operating-systems-basics.pdf'
  }
];

/* ==========================================================================
   2. HELPER UTILITIES
   ========================================================================== */

function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getThumbVisualMarkup(project) {
  if (project.id === 'lawang-sewu') {
    return `
      <div class="thumb-arch-set" aria-hidden="true">
        <span class="thumb-arch"></span>
        <span class="thumb-arch"></span>
        <span class="thumb-arch"></span>
      </div>
    `;
  }
  if (project.id === 'bestalk-djarum') {
    return `
      <div class="thumb-waveform" aria-hidden="true">
        <span class="wave-bar"></span>
        <span class="wave-bar"></span>
        <span class="wave-bar"></span>
        <span class="wave-bar"></span>
        <span class="wave-bar"></span>
        <span class="wave-bar"></span>
      </div>
    `;
  }
  return `<div class="thumb-stage-rings" aria-hidden="true"></div>`;
}

/* ==========================================================================
   3. RENDER DINAMIS (PROJECTS, SKILLS, CERTIFICATES, KONTAK OPSIONAL)
   ========================================================================== */

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  grid.innerHTML = PROJECTS_DATA.map((project) => {
    const mediaMarkup = project.image
      ? `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" class="project-real-img" loading="lazy">`
      : `
        <div class="thumb-top-bar">
          <span>${escapeHtml(project.thumbCode)}</span>
          <span>${escapeHtml(project.date)}</span>
        </div>
        <div class="thumb-graphic">
          <span class="thumb-display-word">${escapeHtml(project.thumbDisplay)}</span>
          ${getThumbVisualMarkup(project)}
        </div>
        <div class="thumb-bottom-note">${escapeHtml(project.thumbNote)}</div>
      `;

    return `
      <button
        type="button"
        class="project-card ${escapeHtml(project.layoutClass)} reveal"
        data-project-id="${escapeHtml(project.id)}"
        aria-label="Lihat detail ${escapeHtml(project.title)}"
      >
        <div class="project-thumb ${escapeHtml(project.thumbClass)}">
          ${mediaMarkup}
        </div>
        <div class="project-body">
          <div>
            <div class="project-meta-row">
              <span>${escapeHtml(project.category)}</span>
              <span>${escapeHtml(project.date)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-location">${escapeHtml(project.location)}</p>
      </button>
    `;
  }).join('');
}

function renderSkills() {
  const grid = document.getElementById('skills-grid');
  const noteEl = document.getElementById('skills-interactive-note');
  if (!grid) return;

  grid.innerHTML = SKILLS_DATA.map((skill, idx) => `
    <button
      type="button"
      class="skill-card${idx === 0 ? ' is-selected' : ''}"
      data-skill-index="${idx}"
      role="listitem"
      aria-pressed="${idx === 0 ? 'true' : 'false'}"
    >
      <span class="skill-index">${escapeHtml(skill.index)}</span>
      <div>
        <h3 class="skill-name">${escapeHtml(skill.name)}</h3>
        <span class="skill-tag">${escapeHtml(skill.tag)}</span>
      </div>
    </button>
  `).join('');

  if (noteEl && SKILLS_DATA.length > 0) {
    noteEl.textContent = `${SKILLS_DATA[0].name}: ${SKILLS_DATA[0].context}`;
  }

  grid.addEventListener('click', (event) => {
    const card = event.target.closest('.skill-card');
    if (!card) return;

    const index = Number(card.dataset.skillIndex);
    const skill = SKILLS_DATA[index];
    if (!skill) return;

    grid.querySelectorAll('.skill-card').forEach((btn) => {
      btn.classList.remove('is-selected');
      btn.setAttribute('aria-pressed', 'false');
    });

    card.classList.add('is-selected');
    card.setAttribute('aria-pressed', 'true');

    if (noteEl) {
      noteEl.textContent = `${skill.name}: ${skill.context}`;
    }
  });
}

function renderCertificates() {
  const section = document.getElementById('certificates');
  const grid = document.getElementById('certificates-grid');
  const navItem = document.getElementById('nav-certificates-item');
  const mobileNavItem = document.getElementById('mobile-nav-certificates-item');

  const hasCertificates =
    SITE_CONFIG.enableCertificatesSection &&
    Array.isArray(CERTIFICATES_DATA) &&
    CERTIFICATES_DATA.length > 0;

  if (!section || !hasCertificates) {
    if (section) section.hidden = true;
    if (navItem) navItem.hidden = true;
    if (mobileNavItem) mobileNavItem.hidden = true;
    return;
  }

  section.hidden = false;
  if (navItem) navItem.hidden = false;
  if (mobileNavItem) mobileNavItem.hidden = false;

  if (!grid) return;

  grid.innerHTML = CERTIFICATES_DATA.map((cert) => `
    <button
      type="button"
      class="cert-card reveal"
      data-cert-id="${escapeHtml(cert.id)}"
      aria-label="Lihat detail sertifikat ${escapeHtml(cert.title)}"
    >
      <div>
        <div class="cert-top">
          <span class="cert-issuer">${escapeHtml(cert.issuer)}</span>
          <span class="cert-date">${escapeHtml(cert.completionDate)}</span>
        </div>
        <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
        <p class="cert-org">${escapeHtml(cert.organizer)}</p>
      </div>
      <span class="cert-action">Detail Sertifikat <span aria-hidden="true">&rarr;</span></span>
    </button>
  `).join('');
}

function applyOptionalContactConfig() {
  const phoneItem = document.getElementById('optional-phone-item');
  const phoneLink = document.getElementById('optional-phone-link');
  if (!phoneItem || !phoneLink) return;

  if (SITE_CONFIG.showOptionalPhone && SITE_CONFIG.phoneDisplay) {
    phoneLink.textContent = SITE_CONFIG.phoneDisplay;
    phoneLink.href = SITE_CONFIG.phoneHref;
    phoneItem.hidden = false;
  } else {
    phoneItem.hidden = true;
  }
}

/* ==========================================================================
   4. MODAL DETAIL (PROJECTS & CERTIFICATES)
   ========================================================================== */

function setupModal() {
  const modal = document.getElementById('detail-modal');
  const modalBody = document.getElementById('modal-body');
  const closeBtn = document.getElementById('modal-close-btn');
  if (!modal || !modalBody || !closeBtn) return;

  let lastTrigger = null;

  function openModal(htmlContent, triggerEl) {
    lastTrigger = triggerEl || document.activeElement;
    modalBody.innerHTML = htmlContent;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    closeBtn.focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  function showProjectModal(projectId, triggerEl) {
    const project = PROJECTS_DATA.find((item) => item.id === projectId);
    if (!project) return;

    const imageSection = project.image
      ? `
        <div class="modal-photo-frame">
          <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}">
        </div>
      `
      : `
      `;

    const html = `
      <p class="modal-eyebrow">${escapeHtml(project.category)}</p>
      <h2 class="modal-title" id="modal-title">${escapeHtml(project.title)}</h2>
      <div class="modal-meta-grid">
        <div>
          <span class="modal-meta-label">Lokasi</span>
          <span class="modal-meta-value">${escapeHtml(project.location)}</span>
        </div>
        <div>
          <span class="modal-meta-label">Waktu Pelaksanaan</span>
          <span class="modal-meta-value">${escapeHtml(project.date)}</span>
        </div>
      </div>
      ${imageSection}
    `;

    openModal(html, triggerEl);
  }

  function showCertificateModal(certId, triggerEl) {
    const cert = CERTIFICATES_DATA.find((item) => item.id === certId);
    if (!cert) return;

    const roleLabel = cert.roleLabel || 'Instruktur';
    const certIdLabel = cert.certIdLabel || 'ID Sertifikat';

    const periodBlock = cert.period
      ? `
        <div>
          <span class="modal-meta-label">Periode</span>
          <span class="modal-meta-value">${escapeHtml(cert.period)}</span>
        </div>
      `
      : '';

    const predicateBlock = cert.predicate
      ? `
        <div>
          <span class="modal-meta-label">Predikat</span>
          <span class="modal-meta-value">${escapeHtml(cert.predicate)}</span>
        </div>
      `
      : '';

    const certIdBlock = cert.certId
      ? `
        <div>
          <span class="modal-meta-label">${escapeHtml(certIdLabel)}</span>
          <span class="modal-meta-value">${escapeHtml(cert.certId)}</span>
        </div>
      `
      : '';

    const previewBlock = cert.imagePath
      ? `
        <div class="modal-photo-frame">
          <img src="${escapeHtml(cert.imagePath)}" alt="${escapeHtml(cert.title)} - ${escapeHtml(cert.issuer)}">
        </div>
      `
      : '';

    const actionHref = cert.pdfPath || cert.imagePath;
    const actionLabel = cert.pdfPath
      ? 'Buka File Sertifikat (PDF)'
      : 'Buka Gambar Sertifikat';

    const fileAction = actionHref
      ? `
        <div class="modal-actions">
          <a href="${escapeHtml(actionHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark">
            ${actionLabel} &nearr;
          </a>
        </div>
      `
      : '';

    const html = `
      <p class="modal-eyebrow">${escapeHtml(cert.issuer)}</p>
      <h2 class="modal-title" id="modal-title">${escapeHtml(cert.title)}</h2>
      ${previewBlock}
      <div class="modal-meta-grid">
        <div>
          <span class="modal-meta-label">Penerima</span>
          <span class="modal-meta-value">Dian Nur Hidayah</span>
        </div>
        <div>
          <span class="modal-meta-label">Tanggal Terbit</span>
          <span class="modal-meta-value">${escapeHtml(cert.completionDate)}</span>
        </div>
        <div>
          <span class="modal-meta-label">Penyelenggara</span>
          <span class="modal-meta-value">${escapeHtml(cert.organizer)}</span>
        </div>
        <div>
          <span class="modal-meta-label">${escapeHtml(roleLabel)}</span>
          <span class="modal-meta-value">${escapeHtml(cert.instructor)}</span>
        </div>
        ${periodBlock}
        ${predicateBlock}
        ${certIdBlock}
      </div>
      ${fileAction}
    `;

    openModal(html, triggerEl);
  }

  // Event delegation for Project & Certificate cards
  document.addEventListener('click', (event) => {
    const projectCard = event.target.closest('.project-card');
    if (projectCard) {
      showProjectModal(projectCard.dataset.projectId, projectCard);
      return;
    }

    const certCard = event.target.closest('.cert-card');
    if (certCard) {
      showCertificateModal(certCard.dataset.certId, certCard);
    }
  });

  // Close via X button
  closeBtn.addEventListener('click', closeModal);

  // Close via clicking outside modal dialog
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  // Close via Escape key
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

/* ==========================================================================
   5. NAVIGASI MOBILE, ACTIVE SECTION, SCROLL & BACK TO TOP
   ========================================================================== */

function setupNavigation() {
  const header = document.getElementById('site-header');
  const toggleBtn = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const floatingTopBtn = document.getElementById('floating-top-btn');
  const contactTopBtn = document.getElementById('back-to-top-btn');

  function setMenuState(isOpen) {
    if (!toggleBtn || !drawer) return;
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    drawer.classList.toggle('is-open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    document.body.classList.toggle('menu-open', isOpen);
  }

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuState(!expanded);
    });

    drawer.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        setMenuState(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 980 && drawer.classList.contains('is-open')) {
        setMenuState(false);
      }
    });
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (floatingTopBtn) {
    floatingTopBtn.addEventListener('click', scrollToTop);
  }

  if (contactTopBtn) {
    contactTopBtn.addEventListener('click', scrollToTop);
  }

  function handleScrollUI() {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 24);
    }
    if (floatingTopBtn) {
      floatingTopBtn.classList.toggle('is-visible', scrollY > 420);
    }
  }

  window.addEventListener('scroll', handleScrollUI, { passive: true });
  handleScrollUI();

  // Active Navigation Highlight via IntersectionObserver
  const navLinks = Array.from(document.querySelectorAll('.nav-link, .mobile-nav-link'));
  const sections = Array.from(document.querySelectorAll('main > section[id]')).filter(
    (section) => !section.hidden
  );

  function setActiveNav(sectionId) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${sectionId}`;
      link.classList.toggle('is-active', isMatch);
    });
  }

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-38% 0px -52% 0px',
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));
  }
}

/* ==========================================================================
   6. ANIMASI MUNCUL SAAT SCROLL & SALIN EMAIL
   ========================================================================== */

function setupScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length === 0) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealEls.forEach((el) => revealObserver.observe(el));
}

function setupEmailCopy() {
  const copyBtn = document.getElementById('copy-email-btn');
  const feedbackEl = document.getElementById('copy-feedback');
  const email = 'diannurhidayah29@gmail.com';
  if (!copyBtn || !feedbackEl) return;

  copyBtn.addEventListener('click', async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        tempInput.remove();
      }
      feedbackEl.textContent = 'Alamat email berhasil disalin.';
    } catch {
      feedbackEl.textContent = 'Silakan salin email secara manual: ' + email;
    }

    window.setTimeout(() => {
      feedbackEl.textContent = '';
    }, 3200);
  });
}

/* ==========================================================================
   7. INISIALISASI APLIKASI
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  renderSkills();
  renderCertificates();
  applyOptionalContactConfig();
  setupModal();
  setupNavigation();
  setupScrollReveal();
  setupEmailCopy();
});

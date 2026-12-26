/* ==========================================================================
   Shastha Gowda K.C. — Portfolio Interactivity
   ========================================================================== */

const PROJECT_DETAILS = {
  femishield: {
    tag: '2025 · HEALTHTECH & ML',
    title: 'FemiShield: AI-Based Health Screening Web App',
    subtitle:
      'A full-stack Flask web application designed for accessible early risk screening of PCOS/PCOD and breast cancer using clinical health and symptom data.',
    bullets: [
      'Built an end-to-end full-stack Flask web app enabling symptom and health metric intake.',
      'Integrated trained Scikit-learn classification models for dual risk screening workflows.',
      'Achieved 92% accuracy on 36 evaluated records while keeping the UI clear and approachable.'
    ],
    stack: ['Python', 'Flask', 'Scikit-learn', 'HTML', 'CSS']
  },
  refugee: {
    tag: '2024 · HUMANITARIAN NLP',
    title: 'AI-Based Refugee Assistance System',
    subtitle:
      'A multilingual conversational assistant engineered to help displaced individuals navigate critical information and emergency queries seamlessly.',
    bullets: [
      'Developed a multilingual chatbot tailored for refugee support and urgent situational queries.',
      'Implemented emergency-intent detection to prioritize critical requests over general questions.',
      'Built structured backend response routing across Python Flask / Node.js services.'
    ],
    stack: ['Python', 'Flask / Node.js', 'Machine Learning', 'Intent Routing']
  },
  artisan: {
    tag: 'FULL-STACK · AI COMMERCE',
    title: 'AI Marketplace for Local Artisans',
    subtitle:
      'An AI-enabled digital storefront connecting local artisans with broader audiences through a responsive React interface and clean RESTful services.',
    bullets: [
      'Built the interactive React.js front end focused on discoverability for local craftspeople.',
      'Engineered backend REST APIs to connect frontend views seamlessly with marketplace data and services.',
      'Designed modular API contracts supporting scalable product listing and AI-driven discovery.'
    ],
    stack: ['React.js', 'REST APIs', 'Frontend Engineering']
  },
  smartspecs: {
    tag: 'IDEATHON · WEARABLE ACCESSIBILITY',
    title: 'Smart Specs: Live Captioning Glasses for Deaf Users',
    subtitle:
      'An assistive wearable hardware concept empowering deaf and hard-of-hearing users to follow natural spoken conversations in real time.',
    bullets: [
      'Designed an unobtrusive eyewear concept delivering real-time live captions directly in view.',
      'Proposed integrated audio sensors for speech capture paired with compact OLED displays on the lenses.',
      'Focused on practical, human-centered accessibility for everyday face-to-face communication.'
    ],
    stack: ['Audio Sensors', 'OLED Display', 'Assistive Wearable Concept']
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const toastEl = document.getElementById('toast');

  // 1. Sticky Navbar Scroll Effect & Active Section Highlighting
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const handleScroll = () => {
    if (window.scrollY > 24) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let currentId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 140;
      if (window.scrollY >= top) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 2. Mobile Drawer Toggle
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Scroll Reveal Animations
  const revealItems = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );
  revealItems.forEach((el) => observer.observe(el));

  // 4. Subtle Hero Beam & Portrait Parallax on Desktop Pointer Move
  const beamPrimary = document.querySelector('.beam-primary');
  const portraitFrame = document.getElementById('portraitFrame');
  if (window.matchMedia('(pointer: fine)').matches && beamPrimary && portraitFrame) {
    window.addEventListener(
      'mousemove',
      (e) => {
        const rx = (e.clientX / window.innerWidth - 0.5) * 14;
        const ry = (e.clientY / window.innerHeight - 0.5) * 14;
        beamPrimary.style.transform = `translate(${rx}px, ${ry}px) rotate(-32deg)`;
        portraitFrame.style.transform = `translate(${-rx * 0.35}px, ${-ry * 0.35}px)`;
      },
      { passive: true }
    );
  }

  // 5. Project Category Filtering
  const filterBtns = document.querySelectorAll('.filter-pill');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      projectCards.forEach((card) => {
        const cats = (card.dataset.category || '').split(' ');
        const match = filter === 'all' || cats.includes(filter);
        card.classList.toggle('hidden', !match);
        if (match) {
          card.classList.add('visible');
        }
      });
    });
  });

  // 6. Case Study Modal
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalDismissBtn = document.getElementById('modalDismissBtn');
  const modalDiscussBtn = document.getElementById('modalDiscussBtn');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalBullets = document.getElementById('modalBullets');
  const modalTags = document.getElementById('modalTags');

  const openModal = (key) => {
    const data = PROJECT_DETAILS[key];
    if (!data || !modal) return;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalSubtitle.textContent = data.subtitle;
    modalBullets.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join('');
    modalTags.innerHTML = data.stack.map((s) => `<span>${s}</span>`).join('');
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.openProject));
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener('click', closeModal);
  if (modalDiscussBtn) modalDiscussBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  // 7. Copy-to-Clipboard & Toast Helper
  let toastTimer;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  };

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied to clipboard: ${value}`);
      } catch {
        showToast(`Copy value: ${value}`);
      }
    });
  });

  // 8. Contact Form -> Mailto Composer
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const topic = document.getElementById('projectTopic').value;
      const message = document.getElementById('senderMessage').value.trim();

      const subject = encodeURIComponent(`[Portfolio Inquiry] ${topic} — ${name}`);
      const body = encodeURIComponent(
        `Hi Shastha,\n\nName: ${name}\nEmail: ${email}\nTopic: ${topic}\n\nMessage:\n${message}\n`
      );
      window.location.href = `mailto:shasthagowdakc14@gmail.com?subject=${subject}&body=${body}`;
      showToast('Opening your email app with a pre-filled message...');
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ==========================================================================
     DYNAMIC SPOTLIGHT BACKGROUND
     ========================================================================== */
  const root = document.documentElement;
  
  if (!prefersReducedMotion) {
    document.addEventListener('mousemove', (e) => {
      const x = e.clientX;
      const y = e.clientY;
      root.style.setProperty('--spotlight-x', `${x}px`);
      root.style.setProperty('--spotlight-y', `${y}px`);
    });
  }

  /* ==========================================================================
     LIGHT / DARK THEME TOGGLE
     ========================================================================== */
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;

  const currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'light') {
    body.classList.add('light-mode');
    themeToggle.textContent = '☀';
  } else {
    themeToggle.textContent = '☽';
  }

  themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    if (body.classList.contains('light-mode')) {
      localStorage.setItem('theme', 'light');
      themeToggle.textContent = '☀';
    } else {
      localStorage.setItem('theme', 'dark');
      themeToggle.textContent = '☽';
    }
  });

  /* ==========================================================================
     ADVANCED CUSTOM CURSOR WITH LABELS
     ========================================================================== */
  const cursorRing = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorRing.style.opacity = '0.7';
    });

    document.addEventListener('mouseleave', () => {
      cursorRing.style.opacity = '0';
    });

    const animateCursor = () => {
      const dx = mouseX - cursorX;
      const dy = mouseY - cursorY;
      // High responsiveness easing
      cursorX += dx * 0.18;
      cursorY += dy * 0.18;

      cursorRing.style.left = `${cursorX}px`;
      cursorRing.style.top = `${cursorY}px`;

      requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // Dynamically retrieve data-cursor-label for hover badges
    const hoverElements = document.querySelectorAll('a, button, input, textarea, .project-card, .filter-pill, .cert-card');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorRing.classList.add('hover');
        const customLabel = el.getAttribute('data-cursor-label');
        if (customLabel) {
          cursorRing.setAttribute('data-label', customLabel);
        } else {
          // Default context labels
          if (el.tagName === 'A' && el.getAttribute('href').startsWith('#')) {
            cursorRing.setAttribute('data-label', '[NAV]');
          } else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            cursorRing.setAttribute('data-label', '[TYPE]');
          } else {
            cursorRing.setAttribute('data-label', '[SELECT]');
          }
        }
      });
      el.addEventListener('mouseleave', () => {
        cursorRing.classList.remove('hover');
        cursorRing.setAttribute('data-label', '');
      });
    });
  } else {
    if (cursorRing) cursorRing.style.display = 'none';
  }

  /* ==========================================================================
     SCROLL PROGRESS & SCROLL STYLING & BACK TO TOP
     ========================================================================== */
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${scrolled}%`;
    }

    if (scrollTop > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (scrollTop > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ==========================================================================
     MOBILE NAVIGATION MENU
     ========================================================================== */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const mobileOverlay = document.getElementById('mobileOverlay');

  const toggleMobileNav = () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('open');
    mobileOverlay.classList.toggle('open');
  };

  hamburger.addEventListener('click', toggleMobileNav);
  mobileOverlay.addEventListener('click', toggleMobileNav);

  const mobileLinks = mobileNav.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNav.classList.contains('open')) {
        toggleMobileNav();
      }
    });
  });

  /* ==========================================================================
     TYPEWRITER NAME ANIMATION
     ========================================================================== */
  const heroNameEl = document.getElementById('heroName');
  const nameText = 'Ranjith V';
  
  if (heroNameEl) {
    if (prefersReducedMotion) {
      heroNameEl.innerHTML = `${nameText}<span class="typewriter-cursor"></span>`;
    } else {
      let charIndex = 0;
      heroNameEl.innerHTML = '<span class="typewriter-cursor"></span>';
      
      const type = () => {
        if (charIndex < nameText.length) {
          heroNameEl.innerHTML = nameText.substring(0, charIndex + 1) + '<span class="typewriter-cursor"></span>';
          charIndex++;
          setTimeout(type, 110);
        }
      };
      setTimeout(type, 300);
    }
  }

  /* ==========================================================================
     STAGGERED SCROLL REVEAL OBSERVER
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ==========================================================================
     STATS COUNTERUP ANIMATION
     ========================================================================== */
  const countUp = (el) => {
    const target = parseFloat(el.getAttribute('data-target'));
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const duration = 1200;
    const frameRate = 1000 / 60;
    const totalFrames = Math.round(duration / frameRate);
    let frame = 0;

    const animate = () => {
      frame++;
      const progress = frame / totalFrames;
      const currentVal = target * (1 - Math.pow(1 - progress, 2)); // Ease-out quad
      
      el.textContent = currentVal.toFixed(decimals);

      if (frame < totalFrames) {
        requestAnimationFrame(animate);
      } else {
        el.textContent = target.toFixed(decimals);
      }
    };

    if (prefersReducedMotion) {
      el.textContent = target.toFixed(decimals);
    } else {
      animate();
    }
  };

  const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const stats = entry.target.querySelectorAll('.stat-number');
        stats.forEach(stat => countUp(stat));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  const statsGrid = document.querySelector('.stats-grid');
  if (statsGrid) statsObserver.observe(statsGrid);

  /* ==========================================================================
     MODAL EVENT HANDLERS
     ========================================================================== */
  const projectCards = document.querySelectorAll('.project-card');
  const modalOverlays = document.querySelectorAll('.modal-overlay');

  projectCards.forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.btn-ghost')) return; // Do not trigger on click link

      const modalId = card.getAttribute('data-modal');
      const targetModal = document.getElementById(modalId);
      if (targetModal) {
        targetModal.style.display = 'flex';
        setTimeout(() => targetModal.classList.add('active'), 10);
        document.body.style.overflow = 'hidden';
      }
    });
  });

  const closeModal = (modal) => {
    modal.classList.remove('active');
    setTimeout(() => {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }, 300);
  };

  modalOverlays.forEach(modal => {
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => closeModal(modal));
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const activeModal = document.querySelector('.modal-overlay.active');
      if (activeModal) closeModal(activeModal);
    }
  });

  /* ==========================================================================
     SKILLS FILTER CONTROLLER
     ========================================================================== */
  const filterPills = document.querySelectorAll('.filter-pill');
  const skillGroups = document.querySelectorAll('.skill-group');

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const filterVal = pill.getAttribute('data-filter');

      skillGroups.forEach(group => {
        const groupCat = group.getAttribute('data-category');
        const groupItems = group.querySelectorAll('.skill-item');
        let visibleCount = 0;

        groupItems.forEach(item => {
          const itemCat = item.getAttribute('data-category');
          if (filterVal === 'all' || itemCat === filterVal) {
            item.classList.remove('hidden');
            visibleCount++;
          } else {
            item.classList.add('hidden');
          }
        });

        // Hide section columns if nothing matches
        if (visibleCount === 0) {
          group.style.display = 'none';
        } else {
          group.style.display = 'block';
        }
      });
    });
  });

  /* ==========================================================================
     CERTIFICATIONS NAV SLIDER
     ========================================================================== */
  const certsScroll = document.getElementById('certsScroll');
  const certLeft = document.getElementById('certLeft');
  const certRight = document.getElementById('certRight');

  if (certsScroll && certLeft && certRight) {
    const scrollAmount = 320;

    certLeft.addEventListener('click', () => {
      certsScroll.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    certRight.addEventListener('click', () => {
      certsScroll.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
  }

  /* ==========================================================================
     INTERACTIVE COMMAND TERMINAL
     ========================================================================== */
  const whoamiResponse = document.getElementById('whoamiResponse');
  const terminalOutput = document.getElementById('terminalOutput');
  const terminalInput = document.getElementById('terminalInput');
  const whoamiText = 'Ranjith V — cyber security student, Pudukkottai, TN, India';

  if (whoamiResponse) {
    if (prefersReducedMotion) {
      whoamiResponse.textContent = whoamiText;
    } else {
      let idx = 0;
      const typeWhoami = () => {
        if (idx < whoamiText.length) {
          whoamiResponse.textContent += whoamiText[idx];
          idx++;
          setTimeout(typeWhoami, 40);
        }
      };
      setTimeout(typeWhoami, 800);
    }
  }

  const commands = {
    help: 'Available commands: help, about, skills, contact, clear',
    about: 'I am a final year Cyber Security student interested in Linux, networking, and systems security.',
    skills: 'Security: Networking, Linux Admin, Shell scripting\nProgramming: Python, Java\nTools: Photoshop',
    contact: 'Email: ranjkavi05@gmail.com | Phone: +91 96774 75647\nLinkedIn: linkedin.com/in/ranjith-velaiah-33a1543b6',
  };

  if (terminalInput) {
    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const inputVal = terminalInput.value.trim().toLowerCase();
        terminalInput.value = '';

        if (!inputVal) return;

        // Print input
        const echoLine = document.createElement('div');
        echoLine.className = 'terminal-line';
        echoLine.innerHTML = `<span class="prompt">guest@rv:~$ </span>${inputVal}`;
        terminalOutput.appendChild(echoLine);

        if (inputVal === 'clear') {
          terminalOutput.innerHTML = `
            <div class="terminal-line"><span class="prompt">guest@rv:~$ </span>whoami</div>
            <div class="terminal-line"><span class="response">${whoamiText}</span></div>
          `;
        } else {
          const respLine = document.createElement('div');
          respLine.className = 'terminal-line';
          
          if (commands[inputVal]) {
            const formatted = commands[inputVal].replace(/\n/g, '<br>');
            respLine.innerHTML = `<span class="response">${formatted}</span>`;
          } else {
            respLine.innerHTML = `<span class="response">Command not found: '${inputVal}'. Type 'help' for available commands.</span>`;
          }
          terminalOutput.appendChild(respLine);
        }

        terminalOutput.scrollTop = terminalOutput.scrollHeight;
      }
    });
  }

  /* ==========================================================================
     CONTACT SUBMIT CONTROLLER
     ========================================================================== */
  const contactForm = document.getElementById('contactForm');
  const formConfirm = document.getElementById('formConfirm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('formName').value;
      const email = document.getElementById('formEmail').value;
      const message = document.getElementById('formMessage').value;

      const recipient = 'ranjkavi05@gmail.com';
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const bodyText = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      const mailtoLink = `mailto:${recipient}?subject=${subject}&body=${bodyText}`;

      if (formConfirm) {
        formConfirm.classList.add('show');
      }

      setTimeout(() => {
        window.location.href = mailtoLink;
        if (formConfirm) formConfirm.classList.remove('show');
        contactForm.reset();
      }, 750);
    });
  }
});

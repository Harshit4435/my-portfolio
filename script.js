(() => {
  const root = document.documentElement;
  root.classList.add('js-ready');

  const themeToggle = document.getElementById('themeToggle');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navAnchors = Array.from(document.querySelectorAll('.nav-links a'));
  const filterChips = Array.from(document.querySelectorAll('.filter-chip'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const copyButtons = Array.from(document.querySelectorAll('.copy-btn'));
  const contactForm = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  const yearNow = document.getElementById('yearNow');

  if (yearNow) {
    yearNow.textContent = new Date().getFullYear();
  }

  // Persist light/dark theme preference
  const savedTheme = localStorage.getItem('my-portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  themeToggle?.addEventListener('click', () => {
    const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', nextTheme);
    localStorage.setItem('my-portfolio-theme', nextTheme);
  });

  // Mobile navigation drawer
  navToggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navAnchors.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks?.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Active nav link highlighting while scrolling
  const trackedSections = navAnchors
    .map((link) => {
      const targetId = link.getAttribute('href')?.slice(1);
      return targetId ? document.getElementById(targetId) : null;
    })
    .filter(Boolean);

  if (trackedSections.length > 0 && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = `#${entry.target.id}`;
          navAnchors.forEach((anchor) => {
            anchor.classList.toggle('active', anchor.getAttribute('href') === activeId);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    trackedSections.forEach((section) => navObserver.observe(section));
  }

  // Subtle scroll-reveal animations
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('in-view'));
  }

  // Project category filtering
  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const selected = chip.dataset.filter;

      filterChips.forEach((btn) => {
        const isCurrent = btn === chip;
        btn.classList.toggle('active', isCurrent);
        btn.setAttribute('aria-selected', String(isCurrent));
      });

      projectCards.forEach((card) => {
        const matches = selected === 'all' || card.dataset.category === selected;
        card.classList.toggle('hidden', !matches);
      });
    });
  });

  // Toast feedback
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2200);
  }

  // Clipboard copy buttons
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied ${value}`);
      } catch {
        showToast(`Contact: ${value}`);
      }
    });
  });

  // Static-friendly mailto compose form
  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('senderName')?.value.trim() || '';
    const subject = document.getElementById('messageSubject')?.value.trim() || 'Portfolio Inquiry';
    const body = document.getElementById('messageBody')?.value.trim() || '';

    const fullBody = `Hi Harshit,\n\n${body}\n\nBest,\n${name}`;
    const mailto = `mailto:tharshit2257@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;
    window.location.href = mailto;
    showToast('Opening your email client...');
  });
})();

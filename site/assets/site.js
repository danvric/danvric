(() => {
  document.documentElement.classList.add('js-ready');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progress = document.querySelector('.scroll-progress span');
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');

  let scrollQueued = false;
  const updateScroll = () => {
    if (progress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0}%`;
    }
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 36);
    scrollQueued = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollQueued) { window.requestAnimationFrame(updateScroll); scrollQueued = true; }
  }, { passive: true });
  updateScroll();

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!open));
      menuToggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
      mainNav.classList.toggle('is-open', !open);
    });
    mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      mainNav.classList.remove('is-open');
    }));
  }

  const filterButtons = [...document.querySelectorAll('.filter-button')];
  const projectCards = [...document.querySelectorAll('.project-card[data-category]')];
  const applyFilter = filter => {
    filterButtons.forEach(button => {
      const active = button.dataset.filter === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    projectCards.forEach(card => { card.hidden = filter !== 'all' && card.dataset.category !== filter; });
  };
  filterButtons.forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.filter)));
  document.querySelectorAll('[data-filter-link]').forEach(link => link.addEventListener('click', () => applyFilter(link.dataset.filterLink)));

  const interests = {
    wota: { title: 'WOTA', category: 'PERSONAL', url: 'https://x.com/danvinsmoker' },
    music: { title: 'Music', category: 'PERSONAL', url: 'https://www.youtube.com/@luomiandanvero' },
    writing: { title: 'Writing', category: 'PERSONAL', url: 'https://danvero.mataroa.blog/' }
  };
  const interestTabs = [...document.querySelectorAll('.beyond-tab')];
  const interestPanels = [...document.querySelectorAll('.beyond-panel')];
  const selectInterest = name => {
    interestTabs.forEach(tab => {
      const active = tab.dataset.interest === name;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    interestPanels.forEach(panel => {
      const active = panel.id === `panel-${name}`;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });
  };
  interestTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectInterest(tab.dataset.interest));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % interestTabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + interestTabs.length) % interestTabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = interestTabs.length - 1;
      interestTabs[next].focus();
      selectInterest(interestTabs[next].dataset.interest);
    });
  });

  const projectData = {
    dragon: { category: 'ENGINEERING & RESEARCH', title: 'DRAGON5 / DONJON', description: 'Chinese-language DRAGON5 learning notes, code walkthroughs, and a DONJON-based computational study of long-cycle CANDU-6 refuelling optimisation. The public repository documents assumptions, validation evidence, and limitations.', url: 'https://github.com/danvric/dragon-reactor-notes-cn' },
    baymax: { category: 'ENGINEERING & RESEARCH', title: 'Baymax Replica', description: 'A conceptual full-size humanoid design study with MuJoCo models, geometry assets, a bill of materials, and safety-oriented engineering documentation. This is a simulation and systems-integration study, not a completed physical robot.', url: 'https://github.com/danvric/baymax' },
    minds: { category: 'SOFTWARE & SYSTEMS', title: 'Four Minds', description: 'A research-grounded multi-perspective AI advisory Skill with optional Python runtime. It models distinct decision approaches without claiming to reproduce private thoughts.', url: 'https://github.com/danvric/four-minds' },
    gateway: { category: 'SOFTWARE & SYSTEMS', title: 'Manual API Gateway', description: 'A local, human-in-the-loop OpenAI-compatible API server. Requests are surfaced for a person to inspect and answer before the response is returned to the client.', url: 'https://github.com/danvric/manual-api-gateway' },
    bridge: { category: 'SOFTWARE & SYSTEMS', title: 'Mataroa × GitHub Bridge', description: 'A workflow for backing up a Mataroa blog to GitHub, writing Markdown drafts, and publishing new posts through GitHub Actions. Real blog content and credentials belong in a private repository.', url: 'https://github.com/danvric/mataroa-github-bridge-for-fork' },
    auditor: { category: 'SOFTWARE & SYSTEMS', title: 'NCWU Course Auditor', description: 'A local Streamlit application for searching university timetable exports, filtering courses, and identifying schedule conflicts. It uses timetable files supplied by the user rather than a bundled university database.', url: 'https://github.com/danvric/ncwu-course-auditor' }
  };
  const dialog = document.querySelector('.project-dialog');
  const dialogCategory = document.querySelector('#dialog-category');
  const dialogTitle = document.querySelector('#dialog-title');
  const dialogDescription = document.querySelector('#dialog-description');
  const dialogLink = document.querySelector('#dialog-link');
  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const data = projectData[card.dataset.project];
      if (!data || !dialog) return;
      dialogCategory.textContent = data.category;
      dialogTitle.textContent = data.title;
      dialogDescription.textContent = data.description;
      dialogLink.href = data.url;
      dialog.showModal();
    });
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    });
  });
  if (dialog) {
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && dialog.open) dialog.close(); });
  }

  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]').forEach(element => revealObserver.observe(element));

    const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => link.classList.toggle('is-current', link.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    ['work', 'games', 'beyond', 'links'].forEach(id => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });

    const hero = document.querySelector('.hero');
    const heroArt = document.querySelector('.hero-art');
    if (hero && heroArt && window.matchMedia('(pointer: fine)').matches) {
      hero.addEventListener('pointermove', event => {
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        heroArt.style.transform = `scale(1.045) translate(${x * -8}px,${y * -7}px)`;
      });
      hero.addEventListener('pointerleave', () => { heroArt.style.transform = 'scale(1.025)'; });
    }
  } else {
    document.querySelectorAll('[data-reveal]').forEach(element => element.classList.add('is-visible'));
  }
})();
const openBtn  = document.getElementById('openBtn');
  const envFlap  = document.getElementById('envFlap');
  const envSeal  = document.getElementById('envSeal');
  const innerLetter = document.getElementById('innerLetter');
  const landing  = document.getElementById('landing');
  const mainContent = document.getElementById('main-content');
  const navDots  = document.getElementById('navDots');

  openBtn.addEventListener('click', () => {
    openBtn.disabled = true;
    openBtn.style.opacity = '0.4';

    // seal disappears
    envSeal.classList.add('hidden');

    // flap opens
    setTimeout(() => envFlap.classList.add('open'), 200);

    // letter rises
    setTimeout(() => innerLetter.classList.add('visible'), 600);

    // fade landing, show main
    setTimeout(() => {
      landing.classList.add('gone');
      document.body.style.overflow = 'auto';
      mainContent.classList.add('visible');
      navDots.classList.add('visible');
      spawnAmbientHearts();
    }, 1600);
  });

  /* ── SCROLL OBSERVER ── */
  const sections = document.querySelectorAll('.section');
  const dots = document.querySelectorAll('.dot');
  const sectionIds = ['section1','section2','section3','section4'];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');

        const id = entry.target.id;
        const idx = sectionIds.indexOf(id);
        dots.forEach((d,i) => d.classList.toggle('active', i === idx));
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => observer.observe(s));

  // also observe section-4
  const s4 = document.getElementById('section4');
  const s4Observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        dots.forEach((d,i) => d.classList.toggle('active', i === 3));
      }
    });
  }, { threshold: 0.3 });
  if (s4) s4Observer.observe(s4);

  /* ── DOT NAV ── */
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const target = document.getElementById(dot.dataset.target);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ── YES BUTTON ── */
  function handleYes() {
    const msg = document.getElementById('responseMsg');
    msg.classList.add('show');
    burstHearts(30);
  }

  /* ── HEARTS ── */
  const canvas = document.getElementById('heartsCanvas');
  const heartEmojis = ['💛','🌸','✨','💗','🤍','💖'];

  function spawnHeart() {
    const h = document.createElement('span');
    h.className = 'floating-heart';
    h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    h.style.left = Math.random() * 100 + 'vw';
    h.style.fontSize = (0.8 + Math.random() * 0.8) + 'rem';
    h.style.animationDuration = (4 + Math.random() * 5) + 's';
    h.style.animationDelay = (Math.random() * 1) + 's';
    canvas.appendChild(h);
    h.addEventListener('animationend', () => h.remove());
  }

  function spawnAmbientHearts() {
    // spawn 2 hearts every 4s gently
    setInterval(() => {
      spawnHeart();
    }, 3800);
  }

  function burstHearts(count) {
    for (let i = 0; i < count; i++) {
      setTimeout(spawnHeart, i * 80);
    }
  }

  // prevent scroll on landing
  document.body.style.overflow = 'hidden';
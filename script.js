(() => {
  'use strict';

  const APPS = [
    {
      id: 'molecular-models-3d',
      title: 'Molecular Models - 3D',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'science',
      categoryLabel: '3D & Science',
      icon: 'images/molecular_models.png',
      description:
        'Explore the world of molecules in stunning 3D! Molecular Models - 3D helps you visualize and understand molecular structures interactively.',
      iosUrl: 'https://apps.apple.com/in/app/molecular-models-3d/id6753124450',
      featuredOrder: 1,
    },
    {
      id: 'flood-fill',
      title: 'Flood Fill!',
      platform: 'both',
      platformLabel: 'iOS & Android',
      category: 'games',
      categoryLabel: 'Games & Puzzles',
      icon: 'images/floodfill.png',
      description:
        'Unleash your inner artist! Flood Fill is a vibrant puzzle game that blends color and strategy. Tap and fill your way through colorful grids.',
      iosUrl: 'https://apps.apple.com/in/app/flood-fill/id6740008344',
      androidUrl:
        'https://play.google.com/store/apps/details?id=com.innovationkid.krishnarajsalim.floodfill',
      featuredOrder: 2,
    },
    {
      id: 'pdf-locker',
      title: 'PDF Locker',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'tools',
      categoryLabel: 'Utilities & Dev Tools',
      icon: 'images/pdf_locker.webp',
      description:
        'Are you looking for an app to save and secure your PDF files with a password? Then PDF Locker is here for you.',
      iosUrl: 'https://apps.apple.com/in/app/pdf-locker/id1595267349',
      featuredOrder: 3,
    },
    {
      id: 'learnopia',
      title: 'Learnopia',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'education',
      categoryLabel: 'Education & Kids',
      icon: 'images/Learnopia.webp',
      description:
        'Explore a world of interactive learning with this engaging and thoughtfully designed educational app.',
      iosUrl: 'https://apps.apple.com/in/app/learnopia/id6745454910',
      featuredOrder: 4,
    },
    {
      id: 'akshara-malayalam',
      title: 'Akshara Malayalam',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'education',
      categoryLabel: 'Education & Kids',
      icon: 'images/akshara.webp',
      description:
        'Akshara Malayalam is a fun and interactive way to learn the Malayalam alphabet!',
      iosUrl: 'https://apps.apple.com/in/app/akshara-malayalam/id6743003254',
      featuredOrder: 5,
    },
    {
      id: 'assets-maker-for-xcode',
      title: 'Assets Maker for Xcode',
      platform: 'ios',
      platformLabel: 'macOS',
      category: 'tools',
      categoryLabel: 'Utilities & Dev Tools',
      icon: 'images/assets_maker.webp',
      description:
        'Assets Maker for Xcode is a helpful utility application for iOS and macOS application developers to generate app icon asset sets quickly.',
      iosUrl: 'https://apps.apple.com/in/app/assets-maker-for-xcode/id1561328879?mt=12',
      featuredOrder: 6,
    },
    {
      id: 'pre-school',
      title: 'Pre-school',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'education',
      categoryLabel: 'Education & Kids',
      icon: 'images/preschool.webp',
      description:
        'An interactive app loaded with fun-filled puzzles and activities that help kids learn, interact, and develop motor skills, problem solving, memory, and hand-eye coordination.',
      iosUrl: 'https://apps.apple.com/in/app/pre-school/id1527898061',
      featuredOrder: 7,
    },
    {
      id: 'localization-splitter',
      title: 'Localization Splitter',
      platform: 'ios',
      platformLabel: 'macOS',
      category: 'tools',
      categoryLabel: 'Utilities & Dev Tools',
      icon: 'images/Localization Splitter.webp',
      description:
        "Are you struggling to split the keys and values from a '.strings' file and copy them to your spreadsheet? Localization Splitter separates keys and values effortlessly.",
      iosUrl: 'https://apps.apple.com/in/app/localization-splitter/id1615585252?mt=12',
      featuredOrder: 8,
    },
    {
      id: 'tap-duo',
      title: 'Tap Duo',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'games',
      categoryLabel: 'Games & Puzzles',
      icon: 'images/Tap Duo.webp',
      description:
        'Tap Duo — The Ultimate Reflex Challenge! Think fast, tap faster! A thrilling, fast-paced game that tests your reflexes, coordination, and concentration.',
      iosUrl: 'https://apps.apple.com/in/app/tap-duo/id6741735527',
      featuredOrder: 9,
    },
    {
      id: 'pop-it-ultimate',
      title: 'Pop It Ultimate',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'games',
      categoryLabel: 'Games & Puzzles',
      icon: 'images/Pop It Ultimate.webp',
      description: 'Pop It Ultimate: The Infinite Bubble-Popping Adventure!',
      iosUrl: 'https://apps.apple.com/in/app/popit-ultimate/id6467254642',
      featuredOrder: 10,
    },
    {
      id: 'tic-tac-toe-ai',
      title: 'Tic Tac Toe (with AI)',
      platform: 'both',
      platformLabel: 'iOS & Android',
      category: 'games',
      categoryLabel: 'Games & Puzzles',
      icon: 'images/Tic Tac Toe.webp',
      description:
        'Tic Tac Toe (with AI) — also known as noughts and crosses or Xs and Os — brings the classic paper-and-pencil strategy game to mobile with smart AI.',
      iosUrl: 'https://apps.apple.com/in/app/tic-tac-toe-with-ai/id1641005028',
      androidUrl:
        'https://play.google.com/store/apps/details?id=com.innovationkid.tictactoe.tictactoe',
      featuredOrder: 11,
    },
    {
      id: 'flashcards',
      title: 'Flashcards',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'education',
      categoryLabel: 'Education & Kids',
      icon: 'images/Flashcards.webp',
      description:
        'Tired of teaching kids the spelling of their favorite words? Flashcards is here to make vocabulary learning playful and effective.',
      iosUrl: 'https://apps.apple.com/in/app/kids-flashcards/id1533650221',
      featuredOrder: 12,
    },
    {
      id: 'my-alphabet-train',
      title: 'My Alphabet Train',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'education',
      categoryLabel: 'Education & Kids',
      icon: 'images/My Alphabet Train.webp',
      description:
        'My Alphabet Train - English is specially made for preschoolers to teach English alphabets, numbers, and counting in an interactive way.',
      iosUrl: 'https://apps.apple.com/in/app/my-alphabet-train-english/id920327245',
      featuredOrder: 13,
    },
    {
      id: 'brick-game-car-race',
      title: 'Brick Game Car Race',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'games',
      categoryLabel: 'Games & Puzzles',
      icon: 'images/Brick Game Car Race.webp',
      description:
        'Do you remember the classic handheld Brick games? Still want to play one? Then you are on the right track.',
      iosUrl: 'https://apps.apple.com/in/app/brick-game-car-race/id951438662',
      featuredOrder: 14,
    },
    {
      id: 'phy-stack',
      title: 'Phy-Stack',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'games',
      categoryLabel: 'Games & Puzzles',
      icon: 'images/Phy-Stack.webp',
      description: 'Phy-Stack is an engaging physics-based stacking game built for quick, satisfying sessions.',
      iosUrl: 'https://apps.apple.com/in/app/phy-stack/id949127355',
      featuredOrder: 15,
    },
    {
      id: 'tiny-dotz',
      title: 'Tiny Dotz',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'games',
      categoryLabel: 'Games & Puzzles',
      icon: 'images/Tiny Dotz.webp',
      description: 'Tiny Dotz is a clean, approachable puzzle game designed for relaxing entertainment.',
      iosUrl: 'https://apps.apple.com/in/app/tiny-dotz/id949996459',
      featuredOrder: 16,
    },
    {
      id: 'write-and-learn',
      title: 'Write & Learn: Alphabet Learning App',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'education',
      categoryLabel: 'Education & Kids',
      icon: 'images/Write_N_Learn.webp',
      description:
        'Kids Alphabet Tracing application focused on teaching children to write and learn uppercase letters, lowercase letters, and numbers.',
      iosUrl: 'https://apps.apple.com/in/app/write-learn-alphabet-tracing/id920302408',
      featuredOrder: 17,
    },
    {
      id: 'hickory-dickory-dock',
      title: 'Hickory Dickory Dock - Nursery Rhyme',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'education',
      categoryLabel: 'Education & Kids',
      icon: 'images/Hickory.webp',
      description: 'Hickory Dickory Dock - Nursery Rhyme is an interactive kids nursery rhyme app.',
      iosUrl: 'https://apps.apple.com/in/app/hickory-dickory-dock-rhyme/id919591639',
      featuredOrder: 18,
    },
    {
      id: 'bullls-and-cows',
      title: 'Bullls & Cows',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'games',
      categoryLabel: 'Games & Puzzles',
      icon: 'images/Bullls_N_Cows.webp',
      description: 'Bullls & Cows: The Ultimate Logic & Code-Breaking Puzzle Game!',
      iosUrl: 'https://apps.apple.com/in/app/bullls-cows/id6739119352',
      featuredOrder: 19,
    },
    {
      id: 'helicopter-madness',
      title: 'Helicopter Madness',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'games',
      categoryLabel: 'Games & Puzzles',
      icon: 'images/Helicopter.webp',
      description: "Want to play the classic arcade helicopter game? You've reached the right spot.",
      iosUrl: 'https://apps.apple.com/in/app/helicopter-madness/id1535625818',
      featuredOrder: 20,
    },
    {
      id: 'spellings-preschool',
      title: 'Spellings - Preschool',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'education',
      categoryLabel: 'Education & Kids',
      icon: 'images/Spellings.webp',
      description:
        'Searching for an entertaining way to teach spellings to kids? Spellings - Preschool makes early literacy playful.',
      iosUrl: 'https://apps.apple.com/in/app/spellings-preschool/id6443993772',
      featuredOrder: 21,
    },
    {
      id: 'stick-stacker',
      title: 'Stick Stacker',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'games',
      categoryLabel: 'Games & Puzzles',
      icon: 'images/Stick Stacker.webp',
      description:
        'Dive into the fun and challenging world of Stick Stacker, a game of precision, timing, and strategy!',
      iosUrl: 'https://apps.apple.com/in/app/stick-stacker/id6502540877',
      featuredOrder: 22,
    },
    {
      id: 'mirror-match',
      title: 'Mirror Match',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'games',
      categoryLabel: 'Games & Puzzles',
      icon: 'images/Mirror Match.webp',
      description:
        'Mirror Match is a fun and strategic puzzle game that challenges your focus and reflexes.',
      iosUrl: 'https://apps.apple.com/in/app/mirror-match/id919211698',
      featuredOrder: 23,
    },
    {
      id: 'logo-memory-quest',
      title: 'Logo Memory Quest',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'games',
      categoryLabel: 'Games & Puzzles',
      icon: 'images/Logo Memory Quest.webp',
      description:
        'Embark on an exciting journey of visual recall and logo recognition with Logo Memory Quest!',
      iosUrl: 'https://apps.apple.com/in/app/logo-memory-quest/id6479710092',
      featuredOrder: 24,
    },
    {
      id: 'guess-the-number',
      title: 'Guess the Number',
      platform: 'both',
      platformLabel: 'iOS & Android',
      category: 'games',
      categoryLabel: 'Games & Puzzles',
      icon: 'images/Guess The Number.webp',
      description: 'Embark on a thrilling deduction adventure of numbers with Mystery Number.',
      iosUrl: 'https://apps.apple.com/in/app/guess-the-number/id6496507541',
      androidUrl:
        'https://play.google.com/store/apps/details?id=com.innovationkid.krishnarajsalim.guessthenumber',
      featuredOrder: 25,
    },
    {
      id: 'my-study-boards',
      title: 'My Study Boards',
      platform: 'ios',
      platformLabel: 'iOS',
      category: 'education',
      categoryLabel: 'Education & Kids',
      icon: 'images/My Stydy Boards.webp',
      description:
        'My Study Boards is an educational app that helps toddlers learn numbers and early concepts in a playful way.',
      iosUrl: 'https://apps.apple.com/in/app/my-study-boards/id1563629996',
      featuredOrder: 26,
    },
    {
      id: 'tap-the-right-color',
      title: 'Tap The Right Color',
      platform: 'android',
      platformLabel: 'Android',
      category: 'games',
      categoryLabel: 'Games & Puzzles',
      icon: 'images/Tap The Right Color.webp',
      description:
        'Tap The Right Color is a fast-paced, fun, and addictive color-tapping game that challenges your reflexes and focus!',
      androidUrl:
        'https://play.google.com/store/apps/details?id=com.krishnarajsalim.taptherightcolor',
      featuredOrder: 27,
    },
  ];

  const STACK_INFO = {
    swiftui: {
      title: 'SwiftUI — Declarative Modern Interfaces',
      summary:
        'Building crisp, adaptive layouts with fluid animations, accessibility support, and clean state-driven architecture across iOS and macOS.',
      appIds: ['molecular-models-3d', 'learnopia', 'akshara-malayalam'],
    },
    uikit: {
      title: 'UIKit — Battle-Tested Production Craft',
      summary:
        '14+ years delivering smooth scrolling, custom transitions, PDF security utilities, and pixel-accurate educational experiences.',
      appIds: ['pdf-locker', 'pre-school', 'write-and-learn'],
    },
    spritekit: {
      title: 'SpriteKit — 60fps 2D Games & Physics',
      summary:
        'Crafting responsive reflex challenges, physics stackers, and tactile puzzle mechanics with tight input feel.',
      appIds: ['flood-fill', 'tap-duo', 'phy-stack', 'stick-stacker'],
    },
    scenekit: {
      title: 'SceneKit & ARKit — Interactive 3D & Spatial Apps',
      summary:
        'Rendering real-time 3D geometry, interactive camera controls, and spatial visualization for science and education.',
      appIds: ['molecular-models-3d', 'pop-it-ultimate'],
    },
    macos: {
      title: 'macOS Developer Utilities',
      summary:
        'Focused desktop tools that remove everyday friction for Apple developers—from icon asset generation to localization workflows.',
      appIds: ['assets-maker-for-xcode', 'localization-splitter'],
    },
  };

  const SPOTLIGHT_IDS = [
    'molecular-models-3d',
    'flood-fill',
    'assets-maker-for-xcode',
    'learnopia',
  ];

  const state = {
    platform: 'all',
    category: 'all',
    search: '',
    sort: 'featured',
    spotlightIndex: 0,
    filteredApps: [...APPS],
    currentModalIndex: -1,
  };

  const APPLE_SVG =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z"/></svg>';
  const ANDROID_SVG =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0001.5511-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.2439 13.8533 7.8508 12 7.8508s-3.5902.3931-5.1367 1.0989L4.841 5.4467a.4161.4161 0 00-.5677-.1521.4157.4157 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3435-4.1021-2.6892-7.5743-6.1185-9.4396"/></svg>';

  // Helpers
  const appById = id => APPS.find(app => app.id === id);

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  function buildPlatformBadges(app) {
    const badges = [];
    if (app.iosUrl) {
      const label = app.platformLabel === 'macOS' ? 'macOS' : 'iOS';
      badges.push(`<span class="platform-pill">${APPLE_SVG}<span>${label}</span></span>`);
    }
    if (app.androidUrl) {
      badges.push(`<span class="platform-pill">${ANDROID_SVG}<span>Android</span></span>`);
    }
    return badges.join('');
  }

  // Theme Toggle
  const rootEl = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = (() => {
    try {
      return localStorage.getItem('ik_theme');
    } catch {
      return null;
    }
  })();

  if (savedTheme === 'light' || savedTheme === 'dark') {
    rootEl.setAttribute('data-theme', savedTheme);
  }

  function updateThemeButtonLabel() {
    const current = rootEl.getAttribute('data-theme');
    themeToggle?.setAttribute(
      'aria-label',
      current === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
    );
  }
  updateThemeButtonLabel();

  themeToggle?.addEventListener('click', () => {
    const next = rootEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    rootEl.setAttribute('data-theme', next);
    try {
      localStorage.setItem('ik_theme', next);
    } catch {
      // ignore storage failure
    }
    updateThemeButtonLabel();
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  mobileMenuBtn?.addEventListener('click', () => {
    const isHidden = mobileDrawer.hasAttribute('hidden');
    if (isHidden) {
      mobileDrawer.removeAttribute('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
    } else {
      mobileDrawer.setAttribute('hidden', '');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  mobileDrawer?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileDrawer.setAttribute('hidden', '');
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Hero Mosaic + 3D Tilt
  const heroMosaic = document.getElementById('hero-mosaic');
  const heroShowcase = document.getElementById('hero-showcase');
  const showcaseCard = heroShowcase?.querySelector('.showcase-card');

  function renderHeroMosaic() {
    if (!heroMosaic) return;
    const sampleIds = [
      'molecular-models-3d',
      'flood-fill',
      'learnopia',
      'assets-maker-for-xcode',
      'tap-duo',
      'pdf-locker',
      'tic-tac-toe-ai',
      'akshara-malayalam',
      'stick-stacker',
    ];
    heroMosaic.replaceChildren();

    sampleIds.forEach(id => {
      const app = appById(id);
      if (!app) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mosaic-tile';
      btn.innerHTML = `
        <img src="${app.icon}" alt="${app.title}" loading="eager" />
        <span>${app.title}</span>
      `;
      btn.addEventListener('click', () => openAppModal(app));
      heroMosaic.appendChild(btn);
    });
  }

  if (heroShowcase && showcaseCard && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroShowcase.addEventListener('mousemove', e => {
      const rect = heroShowcase.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      showcaseCard.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    heroShowcase.addEventListener('mouseleave', () => {
      showcaseCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  // Interactive Hero Constellation Canvas
  const heroCanvas = document.getElementById('heroCanvas');
  if (heroCanvas) {
    const ctx = heroCanvas.getContext('2d');
    const heroSection = heroCanvas.closest('.hero');
    const pointer = { x: null, y: null };
    let particles = [];
    let rafId = null;

    function createParticles(width, height) {
      const count = Math.min(54, Math.max(24, Math.floor((width * height) / 22000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: 1.4 + Math.random() * 1.8,
      }));
    }

    function resizeHeroCanvas() {
      const rect = heroSection.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      heroCanvas.width = rect.width * dpr;
      heroCanvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles(rect.width, rect.height);
    }

    function drawFrame() {
      const dpr = window.devicePixelRatio || 1;
      const width = heroCanvas.width / dpr;
      const height = heroCanvas.height / dpr;
      const isLight = rootEl.getAttribute('data-theme') === 'light';
      const dotColor = isLight ? '37, 99, 235' : '125, 177, 255';

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.fillStyle = `rgba(${dotColor}, 0.55)`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${dotColor}, ${(1 - dist / 130) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        if (pointer.x !== null) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 160) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${dotColor}, ${(1 - dist / 160) * 0.36})`;
            ctx.lineWidth = 1.2;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(drawFrame);
    }

    resizeHeroCanvas();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      drawFrame();
    } else {
      drawFrame();
      cancelAnimationFrame(rafId);
    }

    heroSection.addEventListener('mousemove', e => {
      const rect = heroSection.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });
    heroSection.addEventListener('mouseleave', () => {
      pointer.x = null;
      pointer.y = null;
    });
    window.addEventListener('resize', resizeHeroCanvas);
  }

  // Interactive Tech Stack Explorer
  const stackPills = document.querySelectorAll('.stack-pill');
  const stackDetail = document.getElementById('stack-detail');

  function renderStackDetail(key) {
    const info = STACK_INFO[key];
    if (!info || !stackDetail) return;

    const appChips = info.appIds
      .map(appById)
      .filter(Boolean)
      .map(
        app => `
          <button type="button" class="stack-app-chip" data-open-app="${app.id}">
            <img src="${app.icon}" alt="" />
            <span>${app.title}</span>
          </button>
        `
      )
      .join('');

    stackDetail.innerHTML = `
      <h4>${info.title}</h4>
      <p>${info.summary}</p>
      <span class="stack-apps-label">Built with this stack</span>
      <div class="stack-app-chips">${appChips}</div>
    `;

    stackDetail.querySelectorAll('[data-open-app]').forEach(btn => {
      btn.addEventListener('click', () => {
        const app = appById(btn.dataset.openApp);
        if (app) openAppModal(app);
      });
    });
  }

  stackPills.forEach(pill => {
    pill.addEventListener('click', () => {
      stackPills.forEach(p => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');
      renderStackDetail(pill.dataset.stack);
    });
  });

  // Spotlight Carousel
  const spotlightStage = document.getElementById('spotlight-stage');
  const spotlightDots = document.getElementById('spotlight-dots');
  const spotlightPrev = document.getElementById('spotlight-prev');
  const spotlightNext = document.getElementById('spotlight-next');

  function renderSpotlight() {
    if (!spotlightStage || !spotlightDots) return;
    const app = appById(SPOTLIGHT_IDS[state.spotlightIndex]);
    if (!app) return;

    spotlightStage.innerHTML = `
      <div class="spotlight-icon-wrap">
        <img class="spotlight-icon" src="${app.icon}" alt="${app.title}" />
      </div>
      <div class="spotlight-body">
        <div class="spotlight-tags">
          <span class="tag-badge accent">${app.categoryLabel}</span>
          <span class="tag-badge">${app.platformLabel}</span>
        </div>
        <h3>${app.title}</h3>
        <p>${app.description}</p>
        <div class="spotlight-actions">
          <button type="button" class="btn btn-primary btn-lg" id="spotlight-inspect">
            View Details &amp; Store Links
          </button>
          ${
            app.iosUrl
              ? `<a class="btn btn-glass" href="${app.iosUrl}" target="_blank" rel="noopener noreferrer">Open App Store ↗</a>`
              : ''
          }
        </div>
      </div>
    `;

    document.getElementById('spotlight-inspect')?.addEventListener('click', () => {
      openAppModal(app);
    });

    spotlightDots.replaceChildren();
    SPOTLIGHT_IDS.forEach((id, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `spotlight-dot${index === state.spotlightIndex ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Show spotlight ${index + 1}`);
      dot.addEventListener('click', () => {
        state.spotlightIndex = index;
        renderSpotlight();
      });
      spotlightDots.appendChild(dot);
    });
  }

  spotlightPrev?.addEventListener('click', () => {
    state.spotlightIndex =
      (state.spotlightIndex - 1 + SPOTLIGHT_IDS.length) % SPOTLIGHT_IDS.length;
    renderSpotlight();
  });

  spotlightNext?.addEventListener('click', () => {
    state.spotlightIndex = (state.spotlightIndex + 1) % SPOTLIGHT_IDS.length;
    renderSpotlight();
  });

  // Catalog Rendering & Filtering
  const appsGrid = document.getElementById('apps-grid');
  const emptyState = document.getElementById('empty-state');
  const resultsSummary = document.getElementById('results-summary');
  const searchInput = document.getElementById('app-search');
  const searchClear = document.getElementById('search-clear');
  const sortSelect = document.getElementById('sort-select');
  const platformButtons = document.querySelectorAll('.filter-chip');
  const categoryButtons = document.querySelectorAll('.cat-pill');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');

  function updateStaticCounts() {
    const total = APPS.length;
    const iosCount = APPS.filter(a => a.platform === 'ios' || a.platform === 'both').length;
    const androidCount = APPS.filter(
      a => a.platform === 'android' || a.platform === 'both'
    ).length;

    const navCount = document.getElementById('nav-app-count');
    const statTotal = document.getElementById('stat-total-apps');
    const countAll = document.getElementById('count-all');
    const countIos = document.getElementById('count-ios');
    const countAndroid = document.getElementById('count-android');

    if (navCount) navCount.textContent = String(total);
    if (statTotal) statTotal.textContent = String(total);
    if (countAll) countAll.textContent = String(total);
    if (countIos) countIos.textContent = String(iosCount);
    if (countAndroid) countAndroid.textContent = String(androidCount);
  }

  function applyFiltersAndRender() {
    const q = state.search.trim().toLowerCase();

    let list = APPS.filter(app => {
      const matchesPlatform =
        state.platform === 'all' ||
        app.platform === state.platform ||
        app.platform === 'both';
      const matchesCategory =
        state.category === 'all' || app.category === state.category;
      const matchesSearch =
        !q ||
        app.title.toLowerCase().includes(q) ||
        app.description.toLowerCase().includes(q) ||
        app.categoryLabel.toLowerCase().includes(q) ||
        app.platformLabel.toLowerCase().includes(q);

      return matchesPlatform && matchesCategory && matchesSearch;
    });

    if (state.sort === 'az') {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    } else if (state.sort === 'za') {
      list = [...list].sort((a, b) => b.title.localeCompare(a.title));
    } else {
      list = [...list].sort((a, b) => a.featuredOrder - b.featuredOrder);
    }

    state.filteredApps = list;

    if (resultsSummary) {
      resultsSummary.textContent = `Showing ${list.length} ${list.length === 1 ? 'app' : 'apps'}`;
    }

    if (!appsGrid) return;
    appsGrid.replaceChildren();

    if (list.length === 0) {
      emptyState?.removeAttribute('hidden');
      return;
    }

    emptyState?.setAttribute('hidden', '');

    list.forEach(app => {
      const card = document.createElement('article');
      card.className = 'app-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Inspect ${app.title}`);
      card.innerHTML = `
        <div class="app-card-top">
          <img class="app-icon" src="${app.icon}" alt="${app.title}" loading="lazy" />
          <div class="platform-badges">${buildPlatformBadges(app)}</div>
        </div>
        <span class="app-category-label">${app.categoryLabel}</span>
        <h3>${app.title}</h3>
        <p>${app.description}</p>
        <div class="app-card-footer">
          <span class="tag-badge">${app.platformLabel}</span>
          <span class="card-cta">Inspect App →</span>
        </div>
      `;

      card.addEventListener('click', () => openAppModal(app));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openAppModal(app);
        }
      });

      appsGrid.appendChild(card);
    });
  }

  platformButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      platformButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.platform = btn.dataset.platform;
      applyFiltersAndRender();
    });
  });

  categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.category = btn.dataset.category;
      applyFiltersAndRender();
    });
  });

  searchInput?.addEventListener('input', () => {
    state.search = searchInput.value;
    if (searchClear) {
      searchClear.hidden = state.search.length === 0;
    }
    applyFiltersAndRender();
  });

  searchClear?.addEventListener('click', () => {
    if (!searchInput) return;
    searchInput.value = '';
    state.search = '';
    searchClear.hidden = true;
    applyFiltersAndRender();
    searchInput.focus();
  });

  sortSelect?.addEventListener('change', () => {
    state.sort = sortSelect.value;
    applyFiltersAndRender();
  });

  function resetAllFilters() {
    state.platform = 'all';
    state.category = 'all';
    state.search = '';
    state.sort = 'featured';
    if (searchInput) searchInput.value = '';
    if (searchClear) searchClear.hidden = true;
    if (sortSelect) sortSelect.value = 'featured';

    platformButtons.forEach(b => b.classList.toggle('active', b.dataset.platform === 'all'));
    categoryButtons.forEach(b => b.classList.toggle('active', b.dataset.category === 'all'));
    applyFiltersAndRender();
  }

  resetFiltersBtn?.addEventListener('click', resetAllFilters);

  // Modal
  const modal = document.getElementById('app-detail-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalClose = document.getElementById('modal-close');
  const modalIcon = document.getElementById('modal-app-icon');
  const modalBadges = document.getElementById('modal-badges');
  const modalTitle = document.getElementById('modal-app-title');
  const modalDescription = document.getElementById('modal-app-description');
  const modalStoreLinks = document.getElementById('modal-store-links');
  const modalPrev = document.getElementById('modal-prev');
  const modalNext = document.getElementById('modal-next');
  let lastFocusedEl = null;

  function createStoreButton(src, alt, url) {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', alt);

    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    link.appendChild(img);
    return link;
  }

  function populateModal(app) {
    modalIcon.src = app.icon;
    modalIcon.alt = app.title;
    modalTitle.textContent = app.title;
    modalDescription.textContent = app.description;
    modalBadges.innerHTML = `<span class="tag-badge accent">${app.categoryLabel}</span>${buildPlatformBadges(app)}`;

    modalStoreLinks.replaceChildren();
    if (app.iosUrl) {
      modalStoreLinks.appendChild(
        createStoreButton('images/appstore.png', 'Download on the App Store', app.iosUrl)
      );
    }
    if (app.androidUrl) {
      modalStoreLinks.appendChild(
        createStoreButton('images/playstore.png', 'Get it on Google Play', app.androidUrl)
      );
    }
  }

  function openAppModal(app) {
    if (!modal || !app) return;
    lastFocusedEl = document.activeElement;
    const pool = state.filteredApps.length > 0 ? state.filteredApps : APPS;
    const idx = pool.findIndex(item => item.id === app.id);
    state.currentModalIndex = idx >= 0 ? idx : 0;

    populateModal(app);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
  }

  function closeAppModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  function stepModal(delta) {
    const pool = state.filteredApps.length > 0 ? state.filteredApps : APPS;
    if (pool.length === 0) return;
    state.currentModalIndex = (state.currentModalIndex + delta + pool.length) % pool.length;
    populateModal(pool[state.currentModalIndex]);
  }

  modalClose?.addEventListener('click', closeAppModal);
  modalBackdrop?.addEventListener('click', closeAppModal);
  modalPrev?.addEventListener('click', () => stepModal(-1));
  modalNext?.addEventListener('click', () => stepModal(1));

  window.addEventListener('keydown', e => {
    if (modal?.classList.contains('open')) {
      if (e.key === 'Escape') closeAppModal();
      if (e.key === 'ArrowLeft') stepModal(-1);
      if (e.key === 'ArrowRight') stepModal(1);
      return;
    }

    if (
      e.key === '/' &&
      document.activeElement?.tagName !== 'INPUT' &&
      document.activeElement?.tagName !== 'TEXTAREA'
    ) {
      e.preventDefault();
      searchInput?.focus();
    }
  });

  // Mini Flood Fill Interactive Game
  const FLOOD_COLORS = [
    { name: 'Cobalt', hex: '#3b82f6' },
    { name: 'Violet', hex: '#8b5cf6' },
    { name: 'Coral', hex: '#f43f5e' },
    { name: 'Amber', hex: '#f59e0b' },
    { name: 'Emerald', hex: '#10b981' },
  ];
  const GRID_SIZE = 7;
  const MAX_MOVES = 13;

  const floodBoardEl = document.getElementById('flood-board');
  const floodPaletteEl = document.getElementById('flood-palette');
  const floodMovesEl = document.getElementById('flood-moves');
  const floodProgressEl = document.getElementById('flood-progress');
  const floodStatusEl = document.getElementById('flood-status');
  const floodResetBtn = document.getElementById('flood-reset');
  const floodOpenAppBtn = document.getElementById('flood-open-app');

  let floodGrid = [];
  let floodMoves = 0;
  let floodFinished = false;

  function getCapturedSet() {
    const targetColor = floodGrid[0][0];
    const visited = new Set(['0,0']);
    const queue = [[0, 0]];

    while (queue.length > 0) {
      const [r, c] = queue.shift();
      const neighbors = [
        [r - 1, c],
        [r + 1, c],
        [r, c - 1],
        [r, c + 1],
      ];
      for (const [nr, nc] of neighbors) {
        const key = `${nr},${nc}`;
        if (
          nr >= 0 &&
          nr < GRID_SIZE &&
          nc >= 0 &&
          nc < GRID_SIZE &&
          !visited.has(key) &&
          floodGrid[nr][nc] === targetColor
        ) {
          visited.add(key);
          queue.push([nr, nc]);
        }
      }
    }
    return visited;
  }

  function renderFloodGame() {
    if (!floodBoardEl || !floodPaletteEl) return;

    const captured = getCapturedSet();
    const total = GRID_SIZE * GRID_SIZE;
    const pct = Math.round((captured.size / total) * 100);
    const activeColor = floodGrid[0][0];

    if (floodMovesEl) floodMovesEl.textContent = `${floodMoves} / ${MAX_MOVES}`;
    if (floodProgressEl) floodProgressEl.textContent = `${pct}%`;

    floodBoardEl.replaceChildren();
    for (let r = 0; r < GRID_SIZE; r += 1) {
      for (let c = 0; c < GRID_SIZE; c += 1) {
        const cell = document.createElement('div');
        cell.className = `flood-cell${r === 0 && c === 0 ? ' origin' : ''}`;
        cell.style.backgroundColor = FLOOD_COLORS[floodGrid[r][c]].hex;
        floodBoardEl.appendChild(cell);
      }
    }

    floodPaletteEl.replaceChildren();
    FLOOD_COLORS.forEach((color, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `swatch-btn${idx === activeColor ? ' active-color' : ''}`;
      btn.style.backgroundColor = color.hex;
      btn.setAttribute('aria-label', `Flood with ${color.name}`);
      btn.disabled = idx === activeColor || floodFinished;
      btn.addEventListener('click', () => handleFloodMove(idx));
      floodPaletteEl.appendChild(btn);
    });

    if (captured.size === total) {
      floodFinished = true;
      if (floodStatusEl) {
        floodStatusEl.textContent = `Board cleared in ${floodMoves} moves! Nicely played.`;
      }
    } else if (floodMoves >= MAX_MOVES) {
      floodFinished = true;
      if (floodStatusEl) {
        floodStatusEl.textContent = `Out of moves at ${pct}% captured — try a fresh board!`;
      }
    }
  }

  function handleFloodMove(nextColor) {
    if (floodFinished) return;
    const currentColor = floodGrid[0][0];
    if (nextColor === currentColor) return;

    const captured = getCapturedSet();
    captured.forEach(key => {
      const [r, c] = key.split(',').map(Number);
      floodGrid[r][c] = nextColor;
    });

    floodMoves += 1;
    renderFloodGame();
  }

  function initFloodGame() {
    floodMoves = 0;
    floodFinished = false;
    floodGrid = Array.from({ length: GRID_SIZE }, () =>
      Array.from({ length: GRID_SIZE }, () => Math.floor(Math.random() * FLOOD_COLORS.length))
    );
    if (floodStatusEl) {
      floodStatusEl.textContent = 'Tap a color swatch to flood from the top-left corner.';
    }
    renderFloodGame();
  }

  floodResetBtn?.addEventListener('click', initFloodGame);
  floodOpenAppBtn?.addEventListener('click', () => {
    const floodApp = appById('flood-fill');
    if (floodApp) openAppModal(floodApp);
  });

  // Copy Email
  const copyEmailBtn = document.getElementById('copy-email-btn');
  copyEmailBtn?.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.copy;
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      showToast('Email copied to clipboard');
    } catch {
      showToast(email);
    }
  });

  // Scroll Reveal & Active Nav Link
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  // Initialize
  updateStaticCounts();
  renderHeroMosaic();
  renderStackDetail('swiftui');
  renderSpotlight();
  applyFiltersAndRender();
  initFloodGame();
})();

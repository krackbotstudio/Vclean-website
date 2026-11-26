// Contemporary UI Interactive Controls & India Map Explorer
document.addEventListener('DOMContentLoaded', function () {
  // India Map Regional Hub Data
  const hubData = {
    all: {
      name: 'All 12 Stores Across India',
      zone: 'Pan-India Network • 5 States',
      stores: '12 Operating Stores across Telangana (4), Maharashtra (2), Karnataka (2), Andhra Pradesh (2), Kerala & Tamil Nadu (2)',
      icon: '🏬'
    },
    hyderabad: {
      name: 'Hyderabad & Sangareddy Flagship',
      zone: 'Central Flagship • 4 Stores',
      stores: '1. Sangareddy Bypass Store (Beside MM Bakery - HQ Facility) • 2. Kukatpally Store • 3. Attapur Store • 4. Aramghar Store',
      icon: '⭐'
    },
    mangalore: {
      name: 'Puttur & Mangalore Stores',
      zone: 'Coastal Zone • 2 Stores',
      stores: '1. Mangalore City Store • 2. Puttur Store (Karnataka Coastal Network)',
      icon: '🏬'
    },
    mumbai: {
      name: 'Mumbai Metro Stores',
      zone: 'West Zone • 2 Stores',
      stores: '1. Ghatkopar Store (Central Mumbai) • 2. Chembur Store (Eastern Mumbai)',
      icon: '🏬'
    },
    trivandrum: {
      name: 'Trivandrum & Kanyakumari Stores',
      zone: 'Southern Zone • 2 Stores',
      stores: '1. Jagathy Store (Trivandrum Capital) • 2. Kulasekharam Store (Kanyakumari)',
      icon: '🏬'
    },
    andhra: {
      name: 'Andhra Pradesh Stores',
      zone: 'East Coast Zone • 2 Stores',
      stores: '1. Pendurthi Store (Vizag Port City) • 2. Vijayawada Central Store',
      icon: '🏬'
    }
  };

  const hubTitle = document.getElementById('mapHubTitle');
  const hubZone = document.getElementById('mapHubZone');
  const hubStores = document.getElementById('mapHubStores');
  const hubIcon = document.getElementById('mapHubIcon');
  const pillBtns = document.querySelectorAll('.map-pill-btn');
  const mapMarkers = document.querySelectorAll('.map-marker-group');
  const infoCards = document.querySelectorAll('.infographic-card');
  const mapPins = document.querySelectorAll('.map-pin');
  const connLines = document.querySelectorAll('.connector-line');
  const activeStates = document.querySelectorAll('.active-state');

  function selectHub(key) {
    const data = hubData[key] || hubData.all;
    if (hubTitle) hubTitle.innerText = data.name;
    if (hubZone) hubZone.innerText = data.zone;
    if (hubStores) hubStores.innerText = data.stores;
    if (hubIcon) hubIcon.innerText = data.icon;

    pillBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-hub') === key);
    });

    // Infographic Callout Cards
    infoCards.forEach(card => {
      const cardHub = card.getAttribute('data-hub');
      if (key === 'all' || cardHub === key) {
        card.classList.add('active');
        card.style.opacity = '1';
        card.style.filter = (key !== 'all' && cardHub === key)
          ? 'drop-shadow(0 14px 26px rgba(112, 59, 247, 0.35))'
          : 'url(#cardShadow)';
      } else {
        card.classList.remove('active');
        card.style.opacity = '0.35';
        card.style.filter = 'url(#cardShadow)';
      }
    });

    // Infographic 3D Map Pins
    mapPins.forEach(pin => {
      const pinHub = pin.getAttribute('data-hub');
      if (key === 'all' || pinHub === key) {
        pin.classList.add('active');
        pin.style.opacity = '1';
      } else {
        pin.classList.remove('active');
        pin.style.opacity = '0.35';
      }
    });

    // Connector Lines
    connLines.forEach(line => {
      const lineHub = line.getAttribute('data-hub');
      if (key === 'all' || lineHub === key) {
        line.style.opacity = '0.85';
        line.setAttribute('stroke-width', key === 'all' ? '1.8' : '2.4');
      } else {
        line.style.opacity = '0.15';
        line.setAttribute('stroke-width', '1.2');
      }
    });

    // Active States on Map
    activeStates.forEach(st => {
      const stHub = st.getAttribute('data-hub');
      if (key === 'all' || stHub === key) {
        st.style.opacity = '1';
        st.setAttribute('stroke-width', key === 'all' ? '1.8' : '2.5');
      } else {
        st.style.opacity = '0.45';
        st.setAttribute('stroke-width', '0.8');
      }
    });
  }

  pillBtns.forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const hubKey = this.getAttribute('data-hub');
      selectHub(hubKey);
    });
  });

  infoCards.forEach(card => {
    card.addEventListener('click', function (e) {
      e.stopPropagation();
      const hubKey = this.getAttribute('data-hub');
      selectHub(hubKey);
    });
    card.addEventListener('mouseenter', function () {
      const hubKey = this.getAttribute('data-hub');
      selectHub(hubKey);
    });
  });

  mapPins.forEach(pin => {
    pin.addEventListener('click', function (e) {
      e.stopPropagation();
      const hubKey = this.getAttribute('data-hub');
      selectHub(hubKey);
    });
    pin.addEventListener('mouseenter', function () {
      const hubKey = this.getAttribute('data-hub');
      selectHub(hubKey);
    });
  });

  activeStates.forEach(st => {
    st.addEventListener('click', function (e) {
      e.stopPropagation();
      const hubKey = this.getAttribute('data-hub');
      selectHub(hubKey);
    });
    st.addEventListener('mouseenter', function () {
      const hubKey = this.getAttribute('data-hub');
      selectHub(hubKey);
    });
  });

  // Clicking outside map or outside cards -> show all cities highlighted
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.infographic-card, .map-pin, .active-state, .map-pill-btn')) {
      selectHub('all');
    }
  });

  // Clicking or mouse-leaving map card background -> show all cities highlighted
  const mapHeroCard = document.querySelector('.contemporary-map-hero-card');
  if (mapHeroCard) {
    mapHeroCard.addEventListener('click', function (e) {
      if (!e.target.closest('.infographic-card, .map-pin, .active-state')) {
        selectHub('all');
      }
    });
    mapHeroCard.addEventListener('mouseleave', function () {
      selectHub('all');
    });
  }

  // Initialize with all cities highlighted
  selectHub('all');

  // Quick Order Estimator
  const itemInputs = document.querySelectorAll('.calc-qty-input');
  const totalAmountEl = document.getElementById('calc-total-amount');

  function updateTotal() {
    let total = 0;
    document.querySelectorAll('.calc-item-row').forEach(row => {
      const price = parseInt(row.getAttribute('data-price') || '0', 10);
      const qtyInput = row.querySelector('.calc-qty-input');
      const qty = parseInt(qtyInput ? qtyInput.value : '0', 10) || 0;
      total += price * qty;
    });
    if (totalAmountEl) {
      totalAmountEl.innerText = '₹' + total;
    }
  }

  document.querySelectorAll('.calc-btn-plus').forEach(btn => {
    btn.addEventListener('click', function () {
      const input = this.closest('.calc-item-row').querySelector('.calc-qty-input');
      if (input) {
        input.value = (parseInt(input.value || '0', 10) + 1);
        updateTotal();
      }
    });
  });

  document.querySelectorAll('.calc-btn-minus').forEach(btn => {
    btn.addEventListener('click', function () {
      const input = this.closest('.calc-item-row').querySelector('.calc-qty-input');
      if (input && parseInt(input.value || '0', 10) > 0) {
        input.value = (parseInt(input.value, 10) - 1);
        updateTotal();
      }
    });
  });

  if (itemInputs.length > 0) {
    updateTotal();
  }

  // ==========================================
  // Single-Page Smooth Scroll & Scrollspy
  // ==========================================
  const navLinks = document.querySelectorAll('.contemporary-nav-list a[href^="#"]');
  const mobileNavLinks = document.querySelectorAll('#mobile-menu a[href^="#"]');
  const sections = document.querySelectorAll('section[id]');

  // Mobile menu toggle hook
  const customMenuToggle = document.getElementById('custom-menu-toggle');
  const legacyMenuToggle = document.getElementById('tt-menu-toggle');
  const mobilePanel = document.getElementById('mobile-menu');

  if (customMenuToggle) {
    customMenuToggle.addEventListener('click', function (e) {
      e.preventDefault();
      if (legacyMenuToggle && typeof jQuery !== 'undefined') {
        jQuery(legacyMenuToggle).trigger('click');
      } else {
        document.body.classList.toggle('mm-open');
        if (mobilePanel) mobilePanel.classList.toggle('mmitemopen');
      }
    });
  }

  // Close mobile menu on anchor click
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', function () {
      document.body.classList.remove('mm-open');
      if (mobilePanel) mobilePanel.classList.remove('mmitemopen');
    });
  });

  // Scrollspy to highlight active link
  function updateScrollspy() {
    const scrollPos = window.scrollY + 100;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(a => {
          const parentLi = a.parentElement;
          if (a.getAttribute('href') === '#' + id) {
            parentLi.classList.add('active');
          } else {
            parentLi.classList.remove('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateScrollspy);

  // ========================================================================
  // STUDIO SCROLL-REVEAL & STAGGERED TRANSITION ENGINE
  // ========================================================================
  const staggerGroups = [
    '.services-minimal-grid .service-card-minimal',
    '.steps-four-grid .step-card-clean',
    '.flank-left .hero-metric-card',
    '.flank-right .hero-metric-card'
  ];

  // Assign stagger delays to grid children
  staggerGroups.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, idx) => {
      el.style.setProperty('--reveal-delay', `${idx * 80}ms`);
    });
  });

  // Reveal targets — these get animation classes
  const revealSelectors = [
    '.hero-punchline-block',
    '.hero-map-center-stage',
    '#services .section-head-center',
    '#how-it-works h2',
    '#how-it-works > div:first-child',
    '.vclean-app-banner-modern'
  ];
  const revealCardSelectors = [
    '.hero-metric-card',
    '.service-card-minimal',
    '.step-card-clean',
    '.about-modern-grid'
  ];

  const allRevealEls = document.querySelectorAll(
    [...revealSelectors, ...revealCardSelectors].join(', ')
  );

  allRevealEls.forEach(el => {
    el.classList.add('studio-reveal');
  });

  function revealEl(el) {
    el.classList.add('is-visible');
  }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealEl(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0,
      rootMargin: '0px 0px -20px 0px'
    });

    allRevealEls.forEach(el => revealObserver.observe(el));
  } else {
    allRevealEls.forEach(el => revealEl(el));
  }

  // Safety fallback: reveal everything after 1.5s in case observer misses
  setTimeout(() => {
    allRevealEls.forEach(el => revealEl(el));
  }, 1500);
});

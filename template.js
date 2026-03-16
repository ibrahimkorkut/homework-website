// ============================================================
// template.js — Tatil & Turizm Gazetesi Ortak Sayfa Bileşenleri
// ============================================================

function getMastheadHTML() {
  return `
    <header class="masthead" id="top">
      <p class="masthead-edition">2024'ten beri &bull; Türkiye Baskısı</p>
      <h1><a href="index.html" style="text-decoration:none;color:inherit;">Tatil &amp; Turizm <span>Gazetesi</span></a></h1>
      <p class="masthead-tagline">"Türkiye'yi keşfet, her haberde bir yolculuk."</p>
      <p class="masthead-date" id="mastheadDate"></p>
    </header>`;
}

function getNavHTML(activeNav) {
  const items = [
    { id: 'home', href: 'index.html', label: 'Ana Sayfa' },
    { id: 'akdeniz', href: 'akdeniz.html', label: 'Akdeniz' },
    { id: 'ege', href: 'ege.html', label: 'Ege' },
    { id: 'kultur', href: 'kultur.html', label: 'Kültür' },
    { id: 'macera', href: 'macera.html', label: 'Macera' },
    { id: 'karadeniz', href: 'karadeniz.html', label: 'Karadeniz' },
    { id: 'bulten', href: '#bulten', label: 'Bülten' }
  ];
  const lis = items.map(i =>
    `<li><a href="${i.href}" ${i.id === activeNav ? 'class="active"' : ''}>${i.label}</a></li>`
  ).join('\n');

  return `
    <nav class="nav-bar" aria-label="Ana Navigasyon">
      <button class="menu-toggle" id="menuToggle" aria-label="Menüyü aç/kapat">
        <span></span><span></span><span></span>
      </button>
      <ul id="navMenu">${lis}</ul>
    </nav>
    <div class="nav-backdrop" id="navBackdrop"></div>`;
}

function getSidebarLeftHTML(activeCategory) {
  const cats = [
    { id: 'akdeniz', href: 'akdeniz.html', icon: '🏖️', label: 'Akdeniz Tatili' },
    { id: 'ege', href: 'ege.html', icon: '🌊', label: 'Ege Kıyıları' },
    { id: 'kultur', href: 'kultur.html', icon: '🏛️', label: 'Kültür Turizmi' },
    { id: 'macera', href: 'macera.html', icon: '🧗', label: 'Macera & Doğa' },
    { id: 'karadeniz', href: 'karadeniz.html', icon: '🌿', label: 'Karadeniz Turu' },
    { id: 'kapadokya', href: 'kapadokya.html', icon: '🎈', label: 'Kapadokya' },
    { id: 'istanbul', href: 'istanbul.html', icon: '🕌', label: 'İstanbul' },
    { id: 'termal', href: 'termal.html', icon: '♨️', label: 'Termal & Spa' },
    { id: 'gastronomi', href: 'gastronomi.html', icon: '🍽️', label: 'Gastronomi Turu' }
  ];
  const lis = cats.map(c =>
    `<li><a href="${c.href}" ${c.id === activeCategory ? 'class="active"' : ''} data-category="${c.id}">
      <span class="cat-icon">${c.icon}</span> ${c.label}
    </a></li>`
  ).join('\n');

  return `
    <h2>Konular</h2>
    <ul class="category-list">${lis}</ul>
    <hr class="sidebar-divider" />
    <div class="trending-box">
      <h3>🔥 Gündemde</h3>
      <ol>
        <li>Antalya'da erken sezon patlaması</li>
        <li>Kapadokya balon turları rekor kırdı</li>
        <li>Ege'de butik oteller doldu</li>
        <li>Trabzon yaylalarına ilgi arttı</li>
        <li>Pamukkale restorasyonu tamamlandı</li>
      </ol>
    </div>`;
}

function getSidebarRightHTML() {
  return `
    <h2>Haber Tarihi</h2>
    <div class="date-widget" id="dateWidget">
      <p class="day-name" id="dayName"></p>
      <p class="day-num" id="dayNum"></p>
      <p class="month-year" id="monthYear"></p>
      <p class="time-display" id="timeDisplay"></p>
    </div>
    <h2 style="margin-top:1rem;">Son Haberler</h2>
    <div class="news-timeline">
      <div class="timeline-item">
        <span class="time-label">2 saat önce</span>
        <p><a href="istanbul.html">İstanbul, 2026'da dünyanın en çok ziyaret edilen 3. şehri seçildi</a></p>
      </div>
      <div class="timeline-item">
        <span class="time-label">5 saat önce</span>
        <p><a href="kultur.html">Pamukkale travertenleri restorasyonu başarıyla tamamlandı</a></p>
      </div>
      <div class="timeline-item">
        <span class="time-label">8 saat önce</span>
        <p><a href="kultur.html">Efes Antik Kenti ziyaretçi sayısında yeni rekor kırdı</a></p>
      </div>
      <div class="timeline-item">
        <span class="time-label">12 saat önce</span>
        <p><a href="kapadokya.html">Kapadokya'da balon turlarına yeni güvenlik standartları getirildi</a></p>
      </div>
      <div class="timeline-item">
        <span class="time-label">1 gün önce</span>
        <p><a href="termal.html">Türkiye'de termal turizm yüzde 40 büyüme gösterdi</a></p>
      </div>
    </div>
    <div class="weather-widget">
      <h3>Tatil Havası</h3>
      <div class="weather-icon">☀️</div>
      <p class="weather-temp">26°C</p>
      <p class="weather-desc">Güneşli &amp; Açık</p>
      <p class="weather-location">📍 Antalya, Türkiye</p>
    </div>
    <div class="newsletter-box" id="bulten">
      <h3>✉️ Haberdar Olun</h3>
      <p>En güncel tatil ve turizm haberlerini her sabah e-posta kutunuzda bulun.</p>
      <input type="email" placeholder="e-posta@adresiniz.com" aria-label="E-posta adresi" id="newsletterEmail" />
      <button type="button" id="newsletterBtn">Abone Ol</button>
    </div>`;
}

function getFooterHTML() {
  return `
    <footer class="footer">
      <div class="footer-links">
        <a href="index.html">Ana Sayfa</a>
        <a href="akdeniz.html">Akdeniz</a>
        <a href="istanbul.html">İstanbul</a>
        <a href="kapadokya.html">Kapadokya</a>
        <a href="#">İletişim</a>
      </div>
      <p>&copy; 2026 Tatil &amp; Turizm Gazetesi. Tüm hakları saklıdır.</p>
    </footer>`;
}

// ========== PAGE BUILDER ==========
function initPage(config) {
  const activeNav = config.activeNav || '';
  const activeCategory = config.activeCategory || '';

  // Insert shared components
  const mastheadEl = document.getElementById('masthead-container');
  const sidebarLeftEl = document.getElementById('sidebar-left-container');
  const sidebarRightEl = document.getElementById('sidebar-right-container');
  const footerEl = document.getElementById('footer-container');

  if (mastheadEl) {
    mastheadEl.outerHTML = getMastheadHTML() + getNavHTML(activeNav);
  }
  if (sidebarLeftEl) {
    sidebarLeftEl.innerHTML = getSidebarLeftHTML(activeCategory);
  }
  if (sidebarRightEl) {
    sidebarRightEl.innerHTML = getSidebarRightHTML();
  }
  if (footerEl) {
    footerEl.outerHTML = getFooterHTML();
  }

  // Initialize all interactive features
  initDateTime();
  initScrollTop();
  initMobileMenu();
  initNewsletter();
}

// ========== INTERACTIVITY ==========
function initDateTime() {
  function update() {
    const now = new Date();
    const gunler = ['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
    const aylar = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
    const el = (id) => document.getElementById(id);
    if (el('dayName')) el('dayName').textContent = gunler[now.getDay()];
    if (el('dayNum')) el('dayNum').textContent = now.getDate();
    if (el('monthYear')) el('monthYear').textContent = aylar[now.getMonth()] + ' ' + now.getFullYear();
    if (el('timeDisplay')) el('timeDisplay').textContent = now.toLocaleTimeString('tr-TR', {hour:'2-digit',minute:'2-digit',second:'2-digit'});
    if (el('mastheadDate')) el('mastheadDate').textContent = gunler[now.getDay()] + ', ' + now.getDate() + ' ' + aylar[now.getMonth()] + ' ' + now.getFullYear();
  }
  update();
  setInterval(update, 1000);
}

function initScrollTop() {
  const btn = document.getElementById('scrollTopBtn');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('navMenu');
  const backdrop = document.getElementById('navBackdrop');
  if (!toggle || !menu) return;

  function closeMenu() {
    toggle.classList.remove('active');
    menu.classList.remove('open');
    if (backdrop) backdrop.classList.remove('visible');
    document.body.style.overflow = '';
  }
  function openMenu() {
    toggle.classList.add('active');
    menu.classList.add('open');
    if (backdrop) backdrop.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }
  toggle.addEventListener('click', () => menu.classList.contains('open') ? closeMenu() : openMenu());
  if (backdrop) backdrop.addEventListener('click', closeMenu);

  document.querySelectorAll('.nav-bar a, .category-list a').forEach(a => {
    a.addEventListener('click', closeMenu);
  });
}

function initNewsletter() {
  const btn = document.getElementById('newsletterBtn');
  const input = document.getElementById('newsletterEmail');
  if (!btn || !input) return;
  btn.addEventListener('click', function () {
    const email = input.value.trim();
    if (email && email.includes('@')) {
      this.textContent = '✓ Abone Olundu!';
      this.style.background = '#2d7d46';
      input.value = '';
      setTimeout(() => { this.textContent = 'Abone Ol'; this.style.background = ''; }, 3000);
    } else {
      this.textContent = 'Geçerli e-posta girin';
      this.style.background = '#c44';
      setTimeout(() => { this.textContent = 'Abone Ol'; this.style.background = ''; }, 2000);
    }
  });
}

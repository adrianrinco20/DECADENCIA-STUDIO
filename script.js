document.addEventListener('DOMContentLoaded', () => {
  initCatalog();

  /* Línea de código del hero con efecto tipeo */
  const typedTarget = document.querySelector('.hero-code-c code');
  if (typedTarget) {
    const tokens = [
      { text: 'Studio.', cls: '' },
      { text: 'status', cls: 'code-prop' },
      { text: ' = ', cls: '' },
      { text: '"ready"', cls: 'code-str' }
    ];
    const full = tokens.map(t => t.text).join('');
    let i = 0;
    const paint = () => {
      let left = i;
      let html = '';
      for (const tok of tokens) {
        if (left <= 0) break;
        const take = Math.min(left, tok.text.length);
        const chunk = tok.text.slice(0, take);
        html += tok.cls ? `<span class="${tok.cls}">${chunk}</span>` : chunk;
        left -= take;
      }
      typedTarget.innerHTML = html + '<span class="code-cursor">|</span>';
      if (i < full.length) {
        i += 1;
        setTimeout(paint, 48);
      }
    };
    typedTarget.innerHTML = '<span class="code-cursor">|</span>';
    setTimeout(paint, 800);
  }

  if (siteConfig.robloxGameUrl) {
    document.querySelectorAll('#navRobloxLink, #footerRobloxLink').forEach(link => {
      link.href = siteConfig.robloxGameUrl;
    });
  }

  if (siteConfig.robloxIcon) {
    document.querySelectorAll('.roblox-icon').forEach(img => {
      img.src = siteConfig.robloxIcon;
    });
  }

  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const categoryCards = document.querySelectorAll('.category-card');
  let systemCards = document.querySelectorAll('.system-card');
  const modelCategories = document.querySelectorAll('.model-category');
  let modelCards = document.querySelectorAll('.model-card');
  const searchInput = document.getElementById('searchInput');
  const noResults = document.getElementById('noResults');
  const noModelResults = document.getElementById('noModelResults');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  const modalTitle = document.getElementById('modalTitle');
  const modalText = document.getElementById('modalText');
  const modalContact = document.getElementById('modalContact');
  const contactForm = document.getElementById('contactForm');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  let activeCategory = 'todos';
  let activeModelCategory = 'todos';

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  document.querySelectorAll('.nav-social a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  categoryCards.forEach(card => {
    card.addEventListener('click', () => {
      activeCategory = card.dataset.category;
      categoryCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      filterSystems();
    });
  });

  modelCategories.forEach(btn => {
    btn.addEventListener('click', () => {
      activeModelCategory = btn.dataset.modelCategory;
      modelCategories.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterModels();
    });
  });

  searchInput.addEventListener('input', filterSystems);

  function filterSystems() {
    systemCards = document.querySelectorAll('.system-card');
    const query = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    systemCards.forEach(card => {
      const category = card.dataset.category;
      const name = card.dataset.name;
      const matchesCategory = activeCategory === 'todos' || category === activeCategory;
      const matchesSearch = !query || name.includes(query);

      if (matchesCategory && matchesSearch) {
        card.classList.remove('hidden-card');
        visibleCount++;
      } else {
        card.classList.add('hidden-card');
      }
    });

    noResults.classList.toggle('hidden', visibleCount > 0);
  }

  function filterModels() {
    modelCards = document.querySelectorAll('.model-card');
    let visibleCount = 0;

    modelCards.forEach(card => {
      const category = card.dataset.modelCategory;
      const matches = activeModelCategory === 'todos' || category === activeModelCategory;

      if (matches) {
        card.classList.remove('hidden-card');
        visibleCount++;
      } else {
        card.classList.add('hidden-card');
      }
    });

    noModelResults.classList.toggle('hidden', visibleCount > 0);
  }

  function openModal(productName) {
    modalTitle.textContent = `${t('modal_interest')} ${productName}`;
    modalText.textContent = t('modal_buy_text', { product: productName });
    modalOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.add('hidden');
    if (lightbox.classList.contains('hidden')) {
      document.body.style.overflow = '';
    }
  }

  function openLightbox(src, alt, caption) {
    lightboxImage.src = src;
    lightboxImage.alt = alt;
    lightboxCaption.textContent = caption || alt;
    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.add('hidden');
    lightboxImage.src = '';
    lightboxCaption.textContent = '';
    if (modalOverlay.classList.contains('hidden')) {
      document.body.style.overflow = '';
    }
  }

  function setupImageZoom(container) {
    const img = container.querySelector('img');
    if (!img) return;

    container.classList.add('image-zoom-trigger');
    container.setAttribute('role', 'button');
    container.setAttribute('tabindex', '0');
    container.setAttribute('data-i18n-aria', 'zoom_label');

    if (!container.querySelector('.image-zoom-hint')) {
      const hint = document.createElement('span');
      hint.className = 'image-zoom-hint material-symbols-rounded';
      hint.setAttribute('aria-hidden', 'true');
      hint.textContent = 'zoom_in';
      container.appendChild(hint);
    }

    const showImage = () => {
      const card = container.closest('.system-card, .model-card');
      const title = card?.querySelector('h3')?.textContent?.trim() || img.alt;
      openLightbox(img.src, img.alt, title);
    };

    container.addEventListener('click', showImage);
    container.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showImage();
      }
    });
  }

  document.querySelectorAll('.system-image, .model-preview, .map-promo-media').forEach(setupImageZoom);

  document.querySelectorAll('.fullkit-gallery-item').forEach(item => {
    const show = () => openLightbox(item.dataset.fullkitSrc, item.dataset.fullkitLabel, item.dataset.fullkitLabel);
    item.addEventListener('click', show);
  });

  const systemsGridEl = document.getElementById('systemsGrid');
  if (systemsGridEl) {
    systemsGridEl.addEventListener('click', (e) => {
      const moreBtn = e.target.closest('.system-features-more');
      if (!moreBtn) return;
      const card = moreBtn.closest('.system-card');
      if (!card) return;
      card.classList.toggle('is-expanded');
      const label = moreBtn.querySelector('.system-features-more-label');
      if (!label) return;
      const count = label.dataset.count || moreBtn.dataset.more || '0';
      label.textContent = card.classList.contains('is-expanded')
        ? t('sys_less_features')
        : t('sys_more_features', { count });
    });
  }

  initI18n();

  function bindBuyButtons() {
    document.querySelectorAll('.buy-btn').forEach(btn => {
      btn.addEventListener('click', () => openModal(btn.dataset.product));
    });
  }

  bindBuyButtons();

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  modalContact.addEventListener('click', closeModal);

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const panel = document.getElementById('downloadPanel');
      if (panel && !panel.classList.contains('hidden')) {
        panel.classList.add('hidden');
        document.body.style.overflow = '';
      } else if (!lightbox.classList.contains('hidden')) closeLightbox();
      else if (!modalOverlay.classList.contains('hidden')) closeModal();
    }
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    modalTitle.textContent = t('modal_sent_h');
    modalText.textContent = t('modal_sent_p', { name });
    modalOverlay.classList.remove('hidden');
    contactForm.reset();
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.system-card, .benefit-card, .category-card, .model-card, .service-card, .process-step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

  /* ========== Descargas: cliente=código | admin=correo+OTP ========== */
  const DOWNLOAD_SESSION_KEY = 'decadencia_download_session_v4';
  const CODES_KEY = 'decadencia_download_codes_v3';
  const REVOKED_KEY = 'decadencia_download_revoked_v3';
  const ADMIN_OTP_KEY = 'decadencia_admin_otp';
  /* Sesiones viejas (v3) que saltaban el login */
  try {
    sessionStorage.removeItem('decadencia_download_session_v3');
    sessionStorage.removeItem('decadencia_download_session');
    sessionStorage.removeItem('decadencia_download_access');
  } catch {
    /* ignore */
  }
  const OTP_TTL_MS = 10 * 60 * 1000;
  const downloadPanel = document.getElementById('downloadPanel');
  const downloadPanelClose = document.getElementById('downloadPanelClose');
  const navDownloadLink = document.getElementById('navDownloadLink');
  const downloadGate = document.getElementById('downloadGate');
  const downloadsUnlocked = document.getElementById('downloadsUnlocked');
  const downloadAccessForm = document.getElementById('downloadAccessForm');
  const downloadAccessCode = document.getElementById('downloadAccessCode');
  const downloadGateError = document.getElementById('downloadGateError');
  const downloadGateIcon = document.getElementById('downloadGateIcon');
  const downloadGateTitle = document.getElementById('downloadGateTitle');
  const downloadGateText = document.getElementById('downloadGateText');
  const downloadAdminSwitch = document.getElementById('downloadAdminSwitch');
  const downloadClientSwitch = document.getElementById('downloadClientSwitch');
  const adminEmailForm = document.getElementById('adminEmailForm');
  const adminOtpForm = document.getElementById('adminOtpForm');
  const adminLoginEmail = document.getElementById('adminLoginEmail');
  const adminLoginOtp = document.getElementById('adminLoginOtp');
  const adminLoginError = document.getElementById('adminLoginError');
  const adminOtpError = document.getElementById('adminOtpError');
  const adminSendOtpBtn = document.getElementById('adminSendOtpBtn');
  const adminBackEmailBtn = document.getElementById('adminBackEmailBtn');
  const downloadLogoutBtn = document.getElementById('downloadLogoutBtn');
  const downloadWelcome = document.getElementById('downloadWelcome');
  const downloadClientMeta = document.getElementById('downloadClientMeta');
  const downloadAdminPanel = document.getElementById('downloadAdminPanel');
  const downloadAdminForm = document.getElementById('downloadAdminForm');
  const adminClientName = document.getElementById('adminClientName');
  const adminFilesAll = document.getElementById('adminFilesAll');
  const adminFilesList = document.getElementById('adminFilesList');
  const adminFormError = document.getElementById('adminFormError');
  const adminFormOk = document.getElementById('adminFormOk');
  const adminCodesList = document.getElementById('adminCodesList');
  const adminCodesEmpty = document.getElementById('adminCodesEmpty');
  const adminCodeBox = document.getElementById('adminCodeBox');
  const adminGeneratedCode = document.getElementById('adminGeneratedCode');
  const adminCopyCodeBtn = document.getElementById('adminCopyCodeBtn');

  let gateMode = 'client'; /* client | admin */
  let emailjsReady = false;

  function normalizeCode(code) {
    return String(code || '').trim().toUpperCase().replace(/\s+/g, '');
  }

  function normalizeEmail(email) {
    return String(email || '').trim().toLowerCase();
  }

  function showMsg(el, text) {
    if (!el) return;
    el.textContent = text || '';
    el.classList.toggle('hidden', !text);
  }

  function isEmailjsConfigured() {
    const cfg = siteConfig.emailjs || {};
    return Boolean(cfg.publicKey && cfg.serviceId && cfg.templateId && window.emailjs);
  }

  function initEmailjs() {
    if (!isEmailjsConfigured() || emailjsReady) return;
    try {
      window.emailjs.init({ publicKey: siteConfig.emailjs.publicKey });
      emailjsReady = true;
    } catch (err) {
      console.error('EmailJS init error', err);
    }
  }

  function setGateMode(mode) {
    gateMode = mode === 'admin' ? 'admin' : 'client';
    const isAdmin = gateMode === 'admin';

    if (downloadGateIcon) downloadGateIcon.textContent = isAdmin ? 'mark_email_read' : 'vpn_key';
    if (downloadGateTitle) downloadGateTitle.textContent = t(isAdmin ? 'dl_admin_gate_h' : 'dl_gate_h');
    if (downloadGateText) downloadGateText.textContent = t(isAdmin ? 'dl_admin_gate_p' : 'dl_gate_p');

    downloadAccessForm?.classList.toggle('hidden', isAdmin);
    adminEmailForm?.classList.toggle('hidden', !isAdmin);
    adminOtpForm?.classList.add('hidden');
    if (isAdmin) adminEmailForm?.classList.remove('hidden');

    showMsg(downloadGateError, '');
    showMsg(adminLoginError, '');
    showMsg(adminOtpError, '');
    downloadAdminSwitch?.classList.toggle('hidden', isAdmin);
    downloadClientSwitch?.classList.toggle('hidden', !isAdmin);

    if (isAdmin) adminLoginEmail?.focus();
    else downloadAccessCode?.focus();
  }

  function showAdminOtpStep(email) {
    adminEmailForm?.classList.add('hidden');
    adminOtpForm?.classList.remove('hidden');
    if (downloadGateText) downloadGateText.textContent = t('dl_code_sent', { email });
    showMsg(adminLoginError, '');
    showMsg(adminOtpError, '');
    adminLoginOtp?.focus();
  }

  function readCodes() {
    try {
      const raw = localStorage.getItem(CODES_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  function writeCodes(list) {
    const clean = Array.isArray(list) ? list : [];
    localStorage.setItem(CODES_KEY, JSON.stringify(clean));
    return clean;
  }

  function getActiveCodes() {
    return readCodes().filter(item => item && item.active !== false && item.code);
  }

  function readRevokedIds() {
    try {
      const raw = localStorage.getItem(REVOKED_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(list) ? list.map(normalizeCode) : []);
    } catch {
      return new Set();
    }
  }

  const REVOKED_HANDLE_DB = 'decadencia_fs';
  const REVOKED_HANDLE_STORE = 'handles';
  const REVOKED_HANDLE_KEY = 'projectDir';

  function openHandleDb() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(REVOKED_HANDLE_DB, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(REVOKED_HANDLE_STORE)) {
          db.createObjectStore(REVOKED_HANDLE_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveProjectDirHandle(handle) {
    const db = await openHandleDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(REVOKED_HANDLE_STORE, 'readwrite');
      tx.objectStore(REVOKED_HANDLE_STORE).put(handle, REVOKED_HANDLE_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  }

  async function loadProjectDirHandle() {
    try {
      const db = await openHandleDb();
      const handle = await new Promise((resolve, reject) => {
        const tx = db.transaction(REVOKED_HANDLE_STORE, 'readonly');
        const req = tx.objectStore(REVOKED_HANDLE_STORE).get(REVOKED_HANDLE_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
      db.close();
      return handle || null;
    } catch {
      return null;
    }
  }

  async function ensureProjectDirHandle(interactive) {
    let handle = await loadProjectDirHandle();
    if (handle) {
      try {
        const perm = await handle.queryPermission({ mode: 'readwrite' });
        if (perm === 'granted') return handle;
        if (interactive || perm === 'prompt') {
          const next = await handle.requestPermission({ mode: 'readwrite' });
          if (next === 'granted') return handle;
        }
      } catch {
        handle = null;
      }
    }
    if (!interactive || typeof window.showDirectoryPicker !== 'function') return null;
    try {
      handle = await window.showDirectoryPicker({
        id: 'decadencia-site',
        mode: 'readwrite'
      });
      await saveProjectDirHandle(handle);
      return handle;
    } catch {
      return null;
    }
  }

  function writeRevokedLocal(ids) {
    const arr = [...new Set(ids.map(normalizeCode).filter(Boolean))];
    localStorage.setItem(REVOKED_KEY, JSON.stringify(arr));
    try {
      localStorage.setItem(`${REVOKED_KEY}_tick`, String(Date.now()));
    } catch {
      /* ignore */
    }
    return arr;
  }

  function broadcastRevoke(id) {
    try {
      const bc = new BroadcastChannel('decadencia-downloads');
      bc.postMessage({ type: 'revoke', id: normalizeCode(id) });
      bc.close();
    } catch {
      /* ignore */
    }
  }

  async function persistRevokedFile(interactive) {
    const ids = [...readRevokedIds()];
    const content = `${JSON.stringify(ids, null, 2)}\n`;
    const dir = await ensureProjectDirHandle(Boolean(interactive));
    if (!dir) return false;
    try {
      const file = await dir.getFileHandle('revoked-codes.json', { create: true });
      const writable = await file.createWritable();
      await writable.write(content);
      await writable.close();
      return true;
    } catch {
      return false;
    }
  }

  async function syncRevokedFromFile() {
    try {
      const res = await fetch(`revoked-codes.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const remote = await res.json();
      if (!Array.isArray(remote)) return;
      const set = readRevokedIds();
      let changed = false;
      remote.forEach(id => {
        const key = normalizeCode(id);
        if (!key || set.has(key)) return;
        set.add(key);
        changed = true;
      });
      if (changed) writeRevokedLocal([...set]);
    } catch {
      /* ignore */
    }
  }

  function revokeCodeId(id) {
    const set = readRevokedIds();
    set.add(normalizeCode(id));
    writeRevokedLocal([...set]);
    broadcastRevoke(id);
    /* Escribe revoked-codes.json en la carpeta del sitio (pide permiso la 1ª vez) */
    persistRevokedFile(true);
  }

  function isCodeRevoked(id) {
    const key = normalizeCode(id);
    if (!key) return true;
    if (readRevokedIds().has(key)) return true;
    const known = readCodes().find(item => normalizeCode(item.id) === key);
    if (known && known.active === false) return true;
    return false;
  }

  function getCodeSecret() {
    return siteConfig.downloadCodeSecret || siteConfig.emailjs?.publicKey || 'decadencia';
  }

  async function hmacHex(message) {
    const key = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(getCodeSecret()),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );
    const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message));
    return Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  function randomCodeId(len = 6) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = '';
    for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  async function createSignedAccessCode({ files, name }) {
    const id = randomCodeId(6);
    const filesKey = files.includes('all') ? 'ALL' : [...files].map(f => String(f).toUpperCase()).sort().join('+');
    const payload = `${id}|${filesKey}`;
    const sig = (await hmacHex(payload)).slice(0, 8).toUpperCase();
    const code = `${id}-${filesKey}-${sig}`;
    return {
      id,
      code,
      name: (name || '').trim(),
      files: files.includes('all') ? ['all'] : [...files],
      active: true,
      createdAt: Date.now()
    };
  }

  async function verifySignedAccessCode(code) {
    await syncRevokedFromFile();

    const typed = normalizeCode(code);
    const parts = typed.split('-');
    if (parts.length !== 3) return null;

    const [id, filesKey, sig] = parts;
    if (!id || !filesKey || sig.length !== 8) return null;
    if (isCodeRevoked(id)) return null;

    const expected = (await hmacHex(`${id}|${filesKey}`)).slice(0, 8).toUpperCase();
    if (expected !== sig) return null;

    /* Si el admin lo quitó de la lista local, ya no vale */
    const known = readCodes().find(item => normalizeCode(item.id) === normalizeCode(id));
    if (known && known.active === false) return null;

    const files = filesKey === 'ALL'
      ? ['all']
      : filesKey.split('+').map(f => f.toLowerCase());

    return {
      role: 'client',
      id,
      code: typed,
      files,
      name: known?.name || id
    };
  }

  function getAdminAccount() {
    const admin = siteConfig.downloadAdmin;
    if (!admin?.email) return null;
    return {
      role: 'admin',
      name: admin.name || 'Admin',
      email: normalizeEmail(admin.email),
      files: admin.files?.length ? admin.files : ['all']
    };
  }

  async function findByAccessCode(code) {
    return verifySignedAccessCode(code);
  }

  function createOtpCode() {
    return String(Math.floor(100000 + Math.random() * 900000));
  }

  async function hashOtpCode(code) {
    const data = new TextEncoder().encode(String(code));
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  async function saveAdminOtp(email, code) {
    const codeHash = await hashOtpCode(code);
    sessionStorage.setItem(ADMIN_OTP_KEY, JSON.stringify({
      email: normalizeEmail(email),
      codeHash,
      exp: Date.now() + OTP_TTL_MS
    }));
  }

  function getAdminOtp() {
    try {
      const raw = sessionStorage.getItem(ADMIN_OTP_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data?.email || !data?.codeHash || !data?.exp) return null;
      if (Date.now() > data.exp) {
        sessionStorage.removeItem(ADMIN_OTP_KEY);
        return null;
      }
      return data;
    } catch {
      return null;
    }
  }

  function clearAdminOtp() {
    sessionStorage.removeItem(ADMIN_OTP_KEY);
  }

  async function sendAdminOtpEmail(account, code) {
    if (!isEmailjsConfigured()) throw new Error('EMAILJS_NOT_CONFIGURED');
    initEmailjs();
    await window.emailjs.send(
      siteConfig.emailjs.serviceId,
      siteConfig.emailjs.templateId,
      {
        to_email: account.email,
        otp_code: code,
        client_name: account.name || 'Admin'
      }
    );
  }

  function clearDownloadSession() {
    sessionStorage.removeItem(DOWNLOAD_SESSION_KEY);
  }

  function saveDownloadSession(account) {
    if (account.role === 'admin') {
      sessionStorage.setItem(DOWNLOAD_SESSION_KEY, JSON.stringify({
        role: 'admin',
        email: normalizeEmail(account.email),
        name: account.name,
        files: account.files || ['all']
      }));
      return;
    }
    sessionStorage.setItem(DOWNLOAD_SESSION_KEY, JSON.stringify({
      role: 'client',
      code: normalizeCode(account.code),
      name: account.name,
      files: account.files || [],
      id: account.id || null
    }));
  }

  async function getSavedDownloadSession() {
    try {
      const raw = sessionStorage.getItem(DOWNLOAD_SESSION_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);

      if (data.role === 'admin') {
        const admin = getAdminAccount();
        if (!admin || normalizeEmail(data.email) !== admin.email) {
          clearDownloadSession();
          return null;
        }
        return admin;
      }

      if (!data?.code) {
        clearDownloadSession();
        return null;
      }

      await syncRevokedFromFile();

      if (data.id && isCodeRevoked(data.id)) {
        clearDownloadSession();
        return null;
      }

      const live = await findByAccessCode(data.code);
      if (!live) {
        clearDownloadSession();
        return null;
      }
      return live;
    } catch {
      clearDownloadSession();
      return null;
    }
  }

  function getSystemLabel(sysOrId) {
    const sys = typeof sysOrId === 'string'
      ? siteConfig.systems.find(s => s.i18n === sysOrId)
      : sysOrId;
    if (!sys) return String(sysOrId || '');
    const titled = t(`${sys.i18n}_title`);
    if (titled && titled !== `${sys.i18n}_title`) return titled;
    return sys.name || sys.i18n;
  }

  function getFilesLabel(files) {
    if (!files?.length) return '—';
    if (files.includes('all')) return t('dl_admin_all');
    return files.map(id => getSystemLabel(id)).join(', ');
  }

  function refreshDownloadTexts() {
    document.querySelectorAll('.i18n-download').forEach(el => {
      el.textContent = t('btn_download');
    });
    if (typeof updatePriceLabels === 'function') updatePriceLabels();
  }

  function renderAdminFileOptions() {
    if (!adminFilesList || typeof getDownloadableSystems !== 'function') return;
    const systems = getDownloadableSystems();
    adminFilesList.innerHTML = systems.map(sys => `
      <label class="download-admin-check">
        <input type="checkbox" class="admin-file-check" value="${sys.i18n}">
        <span>${getSystemLabel(sys)}</span>
      </label>
    `).join('');
  }

  function getSelectedAdminFiles() {
    if (adminFilesAll?.checked) return ['all'];
    return Array.from(document.querySelectorAll('.admin-file-check:checked')).map(el => el.value);
  }

  function showGeneratedCode(code) {
    if (adminGeneratedCode) adminGeneratedCode.value = code || '';
    adminCodeBox?.classList.toggle('hidden', !code);
  }

  function renderAdminCodesList() {
    if (!adminCodesList) return;
    const codes = getActiveCodes();
    adminCodesEmpty?.classList.toggle('hidden', codes.length > 0);
    adminCodesList.innerHTML = codes.map(item => `
      <li data-id="${item.id}">
        <div class="download-admin-list-meta">
          <strong>${item.code}</strong>
          <span>${item.name || '—'}</span>
          <span>${t('dl_admin_files_label', { files: getFilesLabel(item.files) })}</span>
        </div>
        <div class="download-admin-list-actions">
          <button type="button" class="btn btn-outline btn-sm admin-copy-code-btn" data-code="${item.code}">${t('dl_admin_copy')}</button>
          <button type="button" class="btn btn-outline btn-sm admin-remove-code-btn" data-id="${item.id}">${t('dl_admin_remove')}</button>
        </div>
      </li>
    `).join('');
  }

  function setDownloadAccessUI(account) {
    if (!downloadGate || !downloadsUnlocked) return;
    const unlocked = Boolean(account);

    downloadGate.classList.toggle('hidden', unlocked);
    downloadsUnlocked.classList.toggle('hidden', !unlocked);

    if (unlocked) {
      if (downloadWelcome) {
        downloadWelcome.textContent = account.role === 'admin'
          ? t('dl_unlocked_admin', { name: account.name || 'Admin' })
          : t('dl_unlocked_client', { name: account.name || account.code });
      }
      if (downloadClientMeta) {
        const count = typeof getSystemsForClient === 'function'
          ? getSystemsForClient(account).length
          : 0;
        downloadClientMeta.textContent = t('dl_files_count', { count });
      }
      if (typeof renderDownloads === 'function') renderDownloads(account);
      refreshDownloadTexts();

      const isAdmin = account.role === 'admin';
      downloadAdminPanel?.classList.toggle('hidden', !isAdmin);
      if (isAdmin) {
        renderAdminFileOptions();
        renderAdminCodesList();
        showMsg(adminFormError, '');
        showMsg(adminFormOk, '');
      }
      startSessionGuard();
    } else {
      const grid = document.getElementById('downloadsGrid');
      if (grid) grid.innerHTML = '';
      if (downloadClientMeta) downloadClientMeta.textContent = '';
      downloadAdminPanel?.classList.add('hidden');
      stopSessionGuard();
    }
  }

  let sessionGuardTimer = null;

  async function kickClientSession(messageKey) {
    clearDownloadSession();
    stopSessionGuard();
    setGateMode('client');
    setDownloadAccessUI(null);
    showMsg(downloadGateError, t(messageKey || 'dl_session_revoked'));
  }

  async function enforceClientSession() {
    const raw = sessionStorage.getItem(DOWNLOAD_SESSION_KEY);
    if (!raw) return;
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      await kickClientSession('dl_session_revoked');
      return;
    }
    if (data.role === 'admin') return;

    await syncRevokedFromFile();

    if ((data.id && isCodeRevoked(data.id)) || !data.code) {
      await kickClientSession('dl_session_revoked');
      return;
    }

    const live = await getSavedDownloadSession();
    if (!live) {
      await kickClientSession('dl_session_revoked');
    }
  }

  function startSessionGuard() {
    stopSessionGuard();
    enforceClientSession();
    sessionGuardTimer = setInterval(() => {
      enforceClientSession();
    }, 1200);
  }

  function stopSessionGuard() {
    if (sessionGuardTimer) {
      clearInterval(sessionGuardTimer);
      sessionGuardTimer = null;
    }
  }

  window.addEventListener('storage', (e) => {
    if (e.key === REVOKED_KEY || e.key === CODES_KEY || e.key === `${REVOKED_KEY}_tick`) {
      enforceClientSession();
    }
  });

  window.addEventListener('pageshow', () => {
    enforceClientSession();
  });

  window.addEventListener('focus', () => {
    enforceClientSession();
  });

  try {
    const bc = new BroadcastChannel('decadencia-downloads');
    bc.onmessage = (e) => {
      if (e.data?.type === 'revoke') enforceClientSession();
    };
  } catch {
    /* ignore */
  }

  async function openDownloadPanel() {
    if (!downloadPanel) return;
    const systemsSection = document.getElementById('sistemas');
    if (systemsSection) {
      systemsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    /* Admin siempre vuelve a correo + OTP al abrir Descargas */
    let session = await getSavedDownloadSession();
    if (session?.role === 'admin') {
      clearDownloadSession();
      clearAdminOtp();
      session = null;
    }

    setDownloadAccessUI(session);
    downloadPanel.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    if (!session) {
      setGateMode('client');
      showMsg(downloadGateError, '');
      downloadAccessCode?.focus();
    }
  }

  function closeDownloadPanel() {
    if (!downloadPanel) return;
    /* Al cerrar, pide login otra vez la próxima vez */
    clearDownloadSession();
    clearAdminOtp();
    stopSessionGuard();
    setDownloadAccessUI(null);
    downloadPanel.classList.add('hidden');
    document.body.style.overflow = '';
  }

  if (navDownloadLink) {
    navDownloadLink.addEventListener('click', (e) => {
      e.preventDefault();
      openDownloadPanel();
    });
  }

  if (downloadPanelClose) {
    downloadPanelClose.addEventListener('click', closeDownloadPanel);
  }

  if (downloadPanel) {
    downloadPanel.addEventListener('click', (e) => {
      if (e.target === downloadPanel) closeDownloadPanel();
    });
  }

  if (downloadAdminSwitch) {
    downloadAdminSwitch.addEventListener('click', () => setGateMode('admin'));
  }

  if (downloadClientSwitch) {
    downloadClientSwitch.addEventListener('click', () => {
      clearAdminOtp();
      setGateMode('client');
    });
  }

  if (downloadAccessForm) {
    downloadAccessForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      showMsg(downloadGateError, '');
      const account = await findByAccessCode(downloadAccessCode?.value);

      if (!account) {
        clearDownloadSession();
        showMsg(downloadGateError, t('dl_code_invalid'));
        return;
      }

      saveDownloadSession(account);
      if (downloadAccessCode) downloadAccessCode.value = '';
      setDownloadAccessUI(account);
    });
  }

  if (adminEmailForm) {
    adminEmailForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      showMsg(adminLoginError, '');

      const admin = getAdminAccount();
      const email = normalizeEmail(adminLoginEmail?.value);

      if (!admin || email !== admin.email) {
        showMsg(adminLoginError, t('dl_admin_email_invalid'));
        return;
      }

      if (!isEmailjsConfigured()) {
        showMsg(adminLoginError, t('dl_emailjs_missing'));
        return;
      }

      const code = createOtpCode();
      if (adminSendOtpBtn) {
        adminSendOtpBtn.disabled = true;
        adminSendOtpBtn.textContent = t('dl_sending');
      }

      try {
        await sendAdminOtpEmail(admin, code);
        await saveAdminOtp(admin.email, code);
        showAdminOtpStep(admin.email);
      } catch {
        clearAdminOtp();
        showMsg(adminLoginError, t('dl_send_fail'));
      } finally {
        if (adminSendOtpBtn) {
          adminSendOtpBtn.disabled = false;
          adminSendOtpBtn.textContent = t('dl_send_code');
        }
      }
    });
  }

  if (adminOtpForm) {
    adminOtpForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      showMsg(adminOtpError, '');

      const challenge = getAdminOtp();
      const typed = String(adminLoginOtp?.value || '').trim();

      if (!challenge) {
        showMsg(adminOtpError, t('dl_code_expired'));
        setGateMode('admin');
        return;
      }

      const typedHash = await hashOtpCode(typed);
      if (typedHash !== challenge.codeHash) {
        showMsg(adminOtpError, t('dl_otp_invalid'));
        return;
      }

      const admin = getAdminAccount();
      if (!admin || admin.email !== challenge.email) {
        showMsg(adminOtpError, t('dl_admin_email_invalid'));
        return;
      }

      clearAdminOtp();
      saveDownloadSession(admin);
      if (adminLoginOtp) adminLoginOtp.value = '';
      if (adminLoginEmail) adminLoginEmail.value = '';
      setDownloadAccessUI(admin);
    });
  }

  if (adminBackEmailBtn) {
    adminBackEmailBtn.addEventListener('click', () => {
      clearAdminOtp();
      if (adminLoginOtp) adminLoginOtp.value = '';
      setGateMode('admin');
    });
  }

  if (adminFilesAll) {
    adminFilesAll.addEventListener('change', () => {
      document.querySelectorAll('.admin-file-check').forEach(el => {
        el.checked = false;
        el.disabled = adminFilesAll.checked;
      });
    });
  }

  if (downloadAdminForm) {
    downloadAdminForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      showMsg(adminFormError, '');
      showMsg(adminFormOk, '');

      const files = getSelectedAdminFiles();
      if (!files.length) {
        showMsg(adminFormError, t('dl_admin_need_files'));
        return;
      }

      const entry = await createSignedAccessCode({
        files,
        name: (adminClientName?.value || '').trim()
      });

      const list = readCodes().filter(item => normalizeCode(item.id) !== normalizeCode(entry.id));
      list.unshift(entry);
      writeCodes(list);

      showGeneratedCode(entry.code);
      showMsg(adminFormOk, t('dl_admin_generated', { code: entry.code }));
      renderAdminCodesList();

      if (adminClientName) adminClientName.value = '';
      if (adminFilesAll) adminFilesAll.checked = false;
      document.querySelectorAll('.admin-file-check').forEach(el => {
        el.checked = false;
        el.disabled = false;
      });
    });
  }

  if (adminCopyCodeBtn) {
    adminCopyCodeBtn.addEventListener('click', async () => {
      const code = adminGeneratedCode?.value;
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code);
        adminCopyCodeBtn.textContent = t('dl_admin_copied');
        setTimeout(() => { adminCopyCodeBtn.textContent = t('dl_admin_copy'); }, 1500);
      } catch {
        adminGeneratedCode?.select();
      }
    });
  }

  if (adminCodesList) {
    adminCodesList.addEventListener('click', async (e) => {
      const copyBtn = e.target.closest('.admin-copy-code-btn');
      const removeBtn = e.target.closest('.admin-remove-code-btn');

      if (copyBtn) {
        try {
          await navigator.clipboard.writeText(copyBtn.dataset.code || '');
          copyBtn.textContent = t('dl_admin_copied');
          setTimeout(() => { copyBtn.textContent = t('dl_admin_copy'); }, 1200);
        } catch {
          /* ignore */
        }
        return;
      }

      if (!removeBtn) return;
      const id = removeBtn.dataset.id;
      const next = readCodes().map(item => (
        normalizeCode(item.id) === normalizeCode(id)
          ? { ...item, active: false }
          : item
      ));
      writeCodes(next);
      revokeCodeId(id);

      /* Si este mismo navegador tenía sesión de ese cliente, ciérrala ya */
      try {
        const raw = sessionStorage.getItem(DOWNLOAD_SESSION_KEY);
        const data = raw ? JSON.parse(raw) : null;
        if (data?.role === 'client' && normalizeCode(data.id) === normalizeCode(id)) {
          await kickClientSession('dl_session_revoked');
          showMsg(adminFormOk, t('dl_admin_revoked_code'));
          return;
        }
      } catch {
        /* ignore */
      }

      const session = await getSavedDownloadSession();
      renderAdminCodesList();
      showGeneratedCode('');
      showMsg(adminFormOk, t('dl_admin_revoked_code'));
      if (session?.role === 'admin') setDownloadAccessUI(session);
      else if (!session) setDownloadAccessUI(null);
    });
  }

  if (downloadLogoutBtn) {
    downloadLogoutBtn.addEventListener('click', () => {
      clearDownloadSession();
      clearAdminOtp();
      if (downloadAccessCode) downloadAccessCode.value = '';
      if (adminLoginEmail) adminLoginEmail.value = '';
      if (adminLoginOtp) adminLoginOtp.value = '';
      showMsg(downloadGateError, '');
      setGateMode('client');
      setDownloadAccessUI(null);
    });
  }

  (async () => {
    await syncRevokedFromFile();
    const session = await getSavedDownloadSession();
    if (!session) {
      clearDownloadSession();
    } else if (session.role === 'client') {
      startSessionGuard();
    }
  })();

});

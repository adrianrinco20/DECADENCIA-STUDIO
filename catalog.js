function registerConfigTranslations() {
  const applyItem = (item) => {
    const k = item.i18n;
    if (!k || !item.name) return;
    translations.es[`${k}_title`] = item.name;
    if (item.description) translations.es[`${k}_desc`] = item.description;
    (item.features || []).forEach((f, i) => {
      translations.es[`${k}_f${i + 1}`] = f;
    });

    ['en', 'pt', 'id'].forEach(lang => {
      if (!translations[lang]) return;
      if (translations[lang][`${k}_title`] === undefined) {
        translations[lang][`${k}_title`] = item.name;
      }
      if (item.description && translations[lang][`${k}_desc`] === undefined) {
        translations[lang][`${k}_desc`] = item.description;
      }
      (item.features || []).forEach((_, i) => {
        const key = `${k}_f${i + 1}`;
        if (translations[lang][key] === undefined) {
          translations[lang][key] = translations.es[key];
        }
      });
    });
  };

  siteConfig.systems.forEach(applyItem);
  siteConfig.models.forEach(applyItem);
  (siteConfig.downloadExtras || []).forEach(applyItem);
  if (siteConfig.fullKit) applyItem(siteConfig.fullKit);
}

function buildFeaturesList(prefix, count) {
  return Array.from({ length: count }, (_, i) =>
    `<li data-i18n="${prefix}_f${i + 1}"></li>`
  ).join('');
}

function getDownloadFileName(path) {
  return decodeURIComponent(String(path || '').split('/').pop() || 'sistema.rbxm');
}

function getDownloadFolder(kind) {
  const paths = siteConfig.downloadPaths || {};
  if (kind === 'encrypted') return paths.encrypted || 'ScriptsEncritados';
  return paths.free || 'sistemas rbxm';
}

function getEncryptedFileSet() {
  return new Set(
    (siteConfig.downloadEncryptedFiles || []).map(f => String(f).trim().toUpperCase()).filter(Boolean)
  );
}

/** Busca el .rbxm encriptado real (solo si está listado en downloadEncryptedFiles) */
function findEncryptedFileName(item) {
  const available = getEncryptedFileSet();
  if (!available.size) return null;

  if (item?.downloadFileEncrypted) {
    const named = getDownloadFileName(item.downloadFileEncrypted);
    if (named && available.has(named.toUpperCase())) return named;
  }

  const freeName = getDownloadFileName(item?.downloadFile);
  if (!freeName) return null;

  if (available.has(freeName.toUpperCase())) return freeName;

  const scriptName = freeName.replace(/\.rbxm$/i, 'SCRIPT.rbxm');
  if (available.has(scriptName.toUpperCase())) return scriptName;

  return null;
}

function hasEncryptedDownload(item) {
  return Boolean(findEncryptedFileName(item));
}

/** Libre = sistemas rbxm | Encriptado = solo si existe en ScriptsEncritados */
function resolveDownloadPath(item, kind = 'free') {
  if (kind === 'encrypted') {
    const fileName = findEncryptedFileName(item);
    if (!fileName) return '';
    return `${getDownloadFolder('encrypted')}/${fileName}`;
  }
  return item?.downloadFile || '';
}

const SYSTEM_CAT_ICONS = {
  dj: 'headphones',
  baile: 'nightlife',
  economia: 'payments',
  efectos: 'auto_awesome',
  admin: 'shield_person',
  ui: 'dashboard_customize'
};

function buildSystemFeatures(prefix, features) {
  const preview = 5;
  const total = features.length;
  const items = features.map((_, i) => {
    const extra = i >= preview ? ' is-extra' : '';
    return `<li class="system-feature${extra}" data-i18n="${prefix}_f${i + 1}"></li>`;
  }).join('');

  const more = total > preview
    ? `<button type="button" class="system-features-more" data-more="${total - preview}">
        <span class="system-features-more-label" data-i18n="sys_more_features" data-count="${total - preview}">+${total - preview} más</span>
        <span class="material-symbols-rounded">expand_more</span>
      </button>`
    : '';

  return `<ul class="system-features">${items}</ul>${more}`;
}

function getSystemSale(item) {
  const pct = Number(siteConfig.systemDiscountPercent) || 0;
  const price = Number(item?.price);
  const isSaleItem = String(item?.i18n || '').startsWith('sys') || item?.i18n === 'fullkit';
  if (item?.noDiscount || !isSaleItem || pct <= 0 || !Number.isFinite(price)) return null;
  const sale = Math.round(price * (100 - pct)) / 100;
  if (sale >= price) return null;
  return { original: price, sale, pct };
}

function renderPriceBlock(item) {
  if (item.price == null) return '';
  const deal = getSystemSale(item);
  const priceClass = item.i18n === 'fullkit' ? 'system-price fullkit-price' : 'system-price';
  if (!deal) {
    return `<div class="system-price-wrap">
        <span class="system-price-label" data-i18n="sys_from">Precio</span>
        <span class="${priceClass}" data-price-usd="${item.price}"></span>
      </div>`;
  }
  return `<div class="system-price-wrap">
      <span class="system-discount-badge">−${deal.pct}%</span>
      <span class="system-price-label" data-i18n="price_before">Antes</span>
      <span class="system-price-old" data-price-usd="${deal.original}"></span>
      <span class="system-price-label system-price-label--now" data-i18n="price_now">Queda en</span>
      <span class="${priceClass}" data-price-usd="${deal.sale}"></span>
    </div>`;
}

function renderSystemCard(item) {
  const k = item.i18n;
  const tagKey = SYSTEM_TAG_KEYS[item.category] || 'tag_dj';
  const searchName = item.name.toLowerCase();
  const icon = SYSTEM_CAT_ICONS[item.category] || 'extension';
  const featCount = item.features?.length || 0;
  const badge = item.badge
    ? `<span class="system-badge system-badge--${item.badge}" data-i18n="${BADGE_KEYS[item.badge]}"></span>`
    : '';
  const priceBlock = renderPriceBlock(item);

  return `
    <article class="system-card${item.badge ? ` is-${item.badge}` : ''}" data-category="${item.category}" data-name="${searchName}">
      <div class="system-card-glow" aria-hidden="true"></div>
      <div class="system-card-shine" aria-hidden="true"></div>
      <div class="system-media">
        <div class="system-image">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
          <div class="system-image-overlay"></div>
        </div>
        <div class="system-media-top">
          <span class="system-cat">
            <span class="material-symbols-rounded">${icon}</span>
            <span data-i18n="${tagKey}"></span>
          </span>
          ${badge}
        </div>
        <div class="system-media-bottom">
          <span class="system-feat-chip">
            <span class="material-symbols-rounded">checklist</span>
            <span class="sys-feat-count" data-i18n="sys_feat_count" data-count="${featCount}">${featCount} funciones</span>
          </span>
        </div>
      </div>
      <div class="system-body">
        <div class="system-code-line" aria-hidden="true"><span>sys</span> / ${k}</div>
        <h3 data-i18n="${k}_title"></h3>
        <p class="system-desc" data-i18n="${k}_desc"></p>
        <div class="system-features-wrap">
          <div class="system-features-head">
            <span class="material-symbols-rounded">terminal</span>
            <span data-i18n="sys_includes">Incluye</span>
          </div>
          ${buildSystemFeatures(k, item.features || [])}
        </div>
        <div class="system-footer">
          ${priceBlock}
          <div class="system-footer-actions">
            <a href="${item.robloxUrl || siteConfig.robloxGameUrl}" class="btn btn-outline btn-sm roblox-card-btn" target="_blank" rel="noopener noreferrer">
              <span class="i18n-roblox-card"></span>
              <img src="${siteConfig.robloxIcon}" alt="" class="roblox-icon" width="16" height="16">
            </a>
            <button class="btn btn-primary btn-sm buy-btn" data-product="${item.productName}">
              <span class="material-symbols-rounded">shopping_bag</span>
              <span class="i18n-buy"></span>
            </button>
          </div>
        </div>
      </div>
    </article>`;
}

const MODEL_CAT_ICONS = {
  discoteca: 'nightlife',
  evento: 'celebration',
  estudio: 'music_note',
  custom: 'architecture'
};

function renderModelCard(item) {
  const k = item.i18n;
  const tagKey = item.custom ? 'tag_custom' : (MODEL_TAG_KEYS[item.category] || 'tag_club');
  const searchName = item.name.toLowerCase();
  const icon = MODEL_CAT_ICONS[item.custom ? 'custom' : item.category] || 'map';
  const featCount = item.features?.length || 0;
  const badge = item.badge
    ? `<span class="model-badge model-badge--${item.badge}" data-i18n="${BADGE_KEYS[item.badge]}"></span>`
    : '';
  const extraClass = [
    item.featured && 'featured',
    item.custom && 'custom',
    item.badge && `is-${item.badge}`
  ].filter(Boolean).join(' ');

  const preview = item.custom
    ? `<div class="model-preview custom-map">
        <div class="model-custom-art" aria-hidden="true">
          <span class="material-symbols-rounded">architecture</span>
          <span class="model-custom-code">&lt;map custom /&gt;</span>
        </div>
        <div class="model-preview-overlay"></div>
      </div>`
    : `<div class="model-preview">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        <div class="model-preview-overlay"></div>
      </div>`;

  const footer = item.custom
    ? `<div class="model-footer">
        <div class="system-price-wrap">
          <span class="system-price-label" data-i18n="sys_from">Precio</span>
          <span class="model-price i18n-quote"></span>
        </div>
        <div class="model-footer-actions">
          <a href="#contacto" class="btn btn-primary btn-sm">
            <span class="material-symbols-rounded">mail</span>
            <span class="i18n-contact"></span>
          </a>
        </div>
      </div>`
    : `<div class="model-footer">
        <div class="system-price-wrap">
          <span class="system-price-label" data-i18n="sys_from">Precio</span>
          <span class="model-price i18n-consult"></span>
        </div>
        <div class="model-footer-actions">
          <button class="btn btn-primary btn-sm buy-btn" data-product="${item.productName}">
            <span class="material-symbols-rounded">shopping_bag</span>
            <span class="i18n-buy"></span>
          </button>
        </div>
      </div>`;

  return `
    <article class="model-card ${extraClass}" data-model-category="${item.category}" data-model-name="${searchName}">
      <div class="model-card-glow" aria-hidden="true"></div>
      <div class="model-card-shine" aria-hidden="true"></div>
      <div class="model-media">
        ${preview}
        <div class="model-media-top">
          <span class="model-cat">
            <span class="material-symbols-rounded">${icon}</span>
            <span data-i18n="${tagKey}"></span>
          </span>
          ${badge}
        </div>
        <div class="model-media-bottom">
          <span class="model-feat-chip">
            <span class="material-symbols-rounded">checklist</span>
            <span data-i18n="sys_feat_count" data-count="${featCount}">${featCount} funciones</span>
          </span>
        </div>
      </div>
      <div class="model-body">
        <div class="model-code-line" aria-hidden="true"><span>map</span> / ${k}</div>
        <h3 data-i18n="${k}_title"></h3>
        <p class="model-desc" data-i18n="${k}_desc"></p>
        <div class="model-features-wrap">
          <div class="model-features-head">
            <span class="material-symbols-rounded">terminal</span>
            <span data-i18n="sys_includes">Incluye</span>
          </div>
          <ul class="model-features">${buildFeaturesList(k, featCount)}</ul>
        </div>
        ${footer}
      </div>
    </article>`;
}

function updateCategoryCounts() {
  const counts = {};
  siteConfig.systems.forEach(s => {
    counts[s.category] = (counts[s.category] || 0) + 1;
  });

  document.querySelectorAll('.category-card').forEach(card => {
    const cat = card.dataset.category;
    const countEl = card.querySelector('.category-count');
    if (!countEl) return;

    const n = cat === 'todos' ? siteConfig.systems.length : (counts[cat] ?? 0);
    countEl.dataset.count = n;
  });

  const systemsStat = document.querySelector('.hero-stats .stat:nth-child(2) .stat-number');
  const modelsStat = document.querySelector('.hero-stats .stat:nth-child(1) .stat-number');
  if (systemsStat) systemsStat.textContent = siteConfig.systems.length;
  if (modelsStat) modelsStat.textContent = `${siteConfig.models.filter(m => !m.custom).length}+`;

  updateCategoryCountLabels(localStorage.getItem('lang') || 'es');
}

function updateCategoryCountLabels(lang) {
  document.querySelectorAll('.category-count[data-count]').forEach(el => {
    const n = parseInt(el.dataset.count, 10);
    if (lang === 'en') {
      el.textContent = n === 1 ? '1 system' : `${n} systems`;
    } else if (lang === 'pt') {
      el.textContent = n === 1 ? '1 sistema' : `${n} sistemas`;
    } else if (lang === 'id') {
      el.textContent = n === 1 ? '1 sistem' : `${n} sistem`;
    } else {
      el.textContent = n === 1 ? '1 sistema' : `${n} sistemas`;
    }
  });
}

function renderFullKit() {
  const kit = siteConfig.fullKit;
  if (!kit) return '';

  const k = kit.i18n;
  const featCount = kit.features?.length || 0;
  const panelCount = kit.gallery?.length || 0;
  const features = (kit.features || []).map((_, i) =>
    `<li data-i18n="${k}_f${i + 1}"></li>`
  ).join('');

  const gallery = (kit.gallery || []).map((item, index) => {
    const n = String(index + 1).padStart(2, '0');
    return `
      <button type="button" class="fullkit-gallery-item" data-fullkit-src="${item.image}" data-fullkit-label="${item.label}">
        <span class="fullkit-gallery-glow" aria-hidden="true"></span>
        <img src="${item.image}" alt="${item.label}" loading="lazy">
        <span class="fullkit-gallery-overlay" aria-hidden="true"></span>
        <span class="fullkit-gallery-index">${n}</span>
        <span class="fullkit-gallery-zoom material-symbols-rounded" aria-hidden="true">zoom_in</span>
        <span class="fullkit-gallery-meta">
          <span class="fullkit-gallery-code">panel / ${n}</span>
          <span class="fullkit-gallery-label">${item.label}</span>
        </span>
      </button>
    `;
  }).join('');

  return `
    <div class="fullkit-showcase">
      <div class="fullkit-cover system-image">
        <span class="fullkit-cover-glow" aria-hidden="true"></span>
        <img src="${kit.cover}" alt="${kit.name}" loading="lazy">
        <div class="system-image-overlay"></div>
        <div class="fullkit-cover-top">
          <span class="fullkit-cover-badge" data-i18n="badge_complete">Completo</span>
          <span class="fullkit-cover-chip">
            <span class="material-symbols-rounded">widgets</span>
            <span data-i18n="fullkit_panels_count" data-count="${panelCount}">${panelCount} paneles</span>
          </span>
        </div>
      </div>
      <div class="fullkit-info">
        <div class="fullkit-code-line" aria-hidden="true"><span>kit</span> / full-pack</div>
        <h3 data-i18n="${k}_title">${kit.name}</h3>
        <p data-i18n="${k}_desc">${kit.description}</p>
        <div class="fullkit-features-wrap">
          <div class="fullkit-features-head">
            <span class="material-symbols-rounded">terminal</span>
            <span data-i18n="sys_includes">Incluye</span>
            <span class="fullkit-feat-count" data-i18n="sys_feat_count" data-count="${featCount}">${featCount} funciones</span>
          </div>
          <ul class="system-features fullkit-features">${features}</ul>
        </div>
        ${renderPriceBlock(kit)}
        <div class="fullkit-actions">
          <a href="${kit.robloxUrl || siteConfig.robloxGameUrl}" class="btn btn-outline btn-sm roblox-card-btn" target="_blank" rel="noopener noreferrer">
            <span class="i18n-roblox-card"></span>
            <img src="${siteConfig.robloxIcon}" alt="" class="roblox-icon" width="16" height="16">
          </a>
          <button class="btn btn-primary buy-btn" data-product="${kit.productName}">
            <span class="material-symbols-rounded">shopping_bag</span>
            <span class="i18n-buy"></span>
          </button>
        </div>
      </div>
    </div>
    <div class="fullkit-gallery-block">
      <div class="fullkit-gallery-header">
        <div>
          <span class="fullkit-gallery-tag" aria-hidden="true">// ui</span>
          <h4 data-i18n="fullkit_gallery_h">Paneles incluidos</h4>
          <p data-i18n="fullkit_gallery_p">Haz clic en cualquier imagen para verla ampliada.</p>
        </div>
        <span class="fullkit-gallery-count" data-i18n="fullkit_panels_count" data-count="${panelCount}">${panelCount} paneles</span>
      </div>
      <div class="fullkit-gallery">${gallery}</div>
    </div>
  `;
}

function isDownloadOnlyItem(item) {
  return Boolean(item?.downloadOnly) || (!item?.image && item?.downloadFile);
}

function renderDownloadCard(item, kind = 'free') {
  const k = item.i18n;
  const filePath = resolveDownloadPath(item, kind);
  const fileName = getDownloadFileName(filePath);
  const onlyFile = isDownloadOnlyItem(item);
  const typeClass = kind === 'encrypted' ? ' download-card--encrypted' : ' download-card--free';
  const typeBadge = kind === 'encrypted'
    ? `<span class="download-type-badge download-type-badge--enc" data-i18n="dl_type_enc_badge">Encriptado</span>`
    : `<span class="download-type-badge download-type-badge--free" data-i18n="dl_type_free_badge">Libre</span>`;

  if (onlyFile) {
    return `
      <article class="download-card download-card--file${typeClass}">
        <div class="download-card-placeholder" aria-hidden="true">
          <span class="material-symbols-rounded">${kind === 'encrypted' ? 'lock' : 'draft'}</span>
        </div>
        <div class="download-card-body">
          ${typeBadge}
          <h3 data-i18n="${k}_title">${item.name}</h3>
          <p class="download-file-name">${fileName}</p>
          <a href="${encodeURI(filePath)}" class="btn btn-primary btn-sm download-btn download-card-btn" download="${fileName}">
            <span class="material-symbols-rounded">download</span>
            <span class="i18n-download"></span>
          </a>
        </div>
      </article>
    `;
  }

  return `
    <article class="download-card${typeClass}">
      <div class="download-card-image">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        ${typeBadge}
      </div>
      <div class="download-card-body">
        <h3 data-i18n="${k}_title">${item.name}</h3>
        <p class="download-file-name">${fileName}</p>
        ${renderPriceBlock(item)}
        <a href="${encodeURI(filePath)}" class="btn btn-primary btn-sm download-btn download-card-btn" download="${fileName}">
          <span class="material-symbols-rounded">download</span>
          <span class="i18n-download"></span>
        </a>
      </div>
    </article>
  `;
}

function getDownloadableSystems() {
  const fromCatalog = siteConfig.systems.filter(s => s.downloadFile);
  const kit = siteConfig.fullKit?.downloadFile
    ? [{ ...siteConfig.fullKit, image: siteConfig.fullKit.image || siteConfig.fullKit.cover }]
    : [];
  const extras = (siteConfig.downloadExtras || []).filter(s => s.downloadFile);
  return [...fromCatalog, ...kit, ...extras];
}

function getSystemsForClient(client) {
  const all = getDownloadableSystems();
  if (!client) return [];
  if (client.files?.includes('all')) return all;
  const allowed = new Set((client.files || []).map(String));
  return all.filter(s => allowed.has(s.i18n));
}

function renderDownloadSection(items, kind) {
  const catalogItems = items.filter(item => !isDownloadOnlyItem(item));
  const extraItems = items.filter(item => isDownloadOnlyItem(item));
  let html = '';
  if (catalogItems.length) {
    html += `<div class="downloads-group">${catalogItems.map(item => renderDownloadCard(item, kind)).join('')}</div>`;
  }
  if (extraItems.length) {
    html += `
      <div class="downloads-extras">
        <h4 class="downloads-extras-title" data-i18n="dl_extras_h">Archivos sin publicar</h4>
        <p class="downloads-extras-p" data-i18n="dl_extras_p">Sistemas que aún no están a la venta. Cada uno en su apartado, sin imagen por ahora.</p>
        <div class="downloads-group downloads-group--files">${extraItems.map(item => renderDownloadCard(item, kind)).join('')}</div>
      </div>
    `;
  }
  if (!catalogItems.length && !extraItems.length) {
    html = `<p class="downloads-type-empty" data-i18n="${kind === 'encrypted' ? 'dl_enc_empty' : 'dl_empty'}">No hay archivos en este apartado.</p>`;
  }
  return html;
}

function renderDownloads(client) {
  const grid = document.getElementById('downloadsGrid');
  const empty = document.getElementById('downloadsEmpty');
  if (!grid) return;

  const items = getSystemsForClient(client);
  if (!items.length) {
    grid.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }

  const freeItems = items;
  const encryptedItems = items.filter(hasEncryptedDownload);

  grid.innerHTML = `
    <div class="downloads-type-tabs" role="tablist">
      <button type="button" class="downloads-type-tab is-active" data-dl-tab="free" role="tab" aria-selected="true">
        <span class="material-symbols-rounded">folder_open</span>
        <span data-i18n="dl_tab_free">Scripts libres</span>
      </button>
      <button type="button" class="downloads-type-tab" data-dl-tab="encrypted" role="tab" aria-selected="false">
        <span class="material-symbols-rounded">lock</span>
        <span data-i18n="dl_tab_encrypted">Scripts encriptados</span>
      </button>
    </div>

    <div class="downloads-type-panel is-active" data-dl-panel="free" role="tabpanel">
      <div class="downloads-type-intro">
        <h4 data-i18n="dl_free_h">Scripts libres</h4>
        <p data-i18n="dl_free_p">Versión abierta desde la carpeta sistemas rbxm.</p>
      </div>
      ${renderDownloadSection(freeItems, 'free')}
    </div>

    <div class="downloads-type-panel" data-dl-panel="encrypted" role="tabpanel" hidden>
      <div class="downloads-type-intro">
        <h4 data-i18n="dl_enc_h">Scripts encriptados</h4>
        <p data-i18n="dl_enc_p">Solo los archivos que están en ScriptsEncritados (nombre + SCRIPT).</p>
      </div>
      ${renderDownloadSection(encryptedItems, 'encrypted')}
    </div>
  `;

  if (empty) empty.classList.add('hidden');

  grid.querySelectorAll('[data-dl-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      const kind = tab.dataset.dlTab;
      grid.querySelectorAll('[data-dl-tab]').forEach(btn => {
        const on = btn.dataset.dlTab === kind;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      grid.querySelectorAll('[data-dl-panel]').forEach(panel => {
        const on = panel.dataset.dlPanel === kind;
        panel.classList.toggle('is-active', on);
        panel.hidden = !on;
      });
    });
  });

  if (typeof t === 'function') {
    grid.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val && val !== key) el.textContent = val;
    });
  }
  if (typeof updatePriceLabels === 'function') updatePriceLabels();
  document.querySelectorAll('#downloadsGrid .i18n-download').forEach(el => {
    if (typeof t === 'function') el.textContent = t('btn_download');
  });
}

function initCatalog() {
  registerConfigTranslations();

  const systemsGrid = document.getElementById('systemsGrid');
  const modelsGrid = document.getElementById('modelsGrid');
  const fullkitContent = document.getElementById('fullkitContent');

  if (systemsGrid) {
    systemsGrid.innerHTML = siteConfig.systems.map(renderSystemCard).join('');
  }
  if (modelsGrid) {
    modelsGrid.innerHTML = siteConfig.models.map(renderModelCard).join('');
  }
  if (fullkitContent) {
    fullkitContent.innerHTML = renderFullKit();
  }

  updateCategoryCounts();
}

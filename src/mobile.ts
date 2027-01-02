import {
  ELSEWHERE,
  EXPERIENCE,
  RESEARCH,
  SCOPE_LEDGER,
  STACK_GROUPS,
  SYSTEMS,
  UI,
  type Lang,
  type MobileTab,
} from './data';

export interface MobileProps {
  lang: Lang;
  renderedTheme: 'light' | 'dark';
  mobileTab: MobileTab;
  activeStudyId: string;
  showSecondary: boolean;
  mobileOpenSystemId: string | null;
  esc: (s: string) => string;
}

function renderOverview(lang: Lang, esc: (s: string) => string): string {
  const featured = RESEARCH[0];
  const scopeHtml = SCOPE_LEDGER.map(
    (item) => `
      <div>
        <span class="mob-ledger-val">${esc(item.value)}</span>
        <span class="mob-ledger-lbl">${esc(item.label[lang])}</span>
      </div>`
  ).join('');

  return `
    <section class="mob-hero">
      <p class="mob-hero-kicker">${esc(UI.subtitle[lang])}</p>
      <h1>${esc(UI.tagline[lang])}</h1>
      <p>${esc(UI.bio[lang])}</p>
    </section>

    <section class="mob-ledger-grid" aria-label="Scope summary">
      ${scopeHtml}
    </section>

    <section class="mob-block">
      <div class="mob-block-head">
        <h2>${esc(UI.headings.featured[lang])}</h2>
        <span class="mob-meta">${esc(featured.shortMetric)}</span>
      </div>
      <h3 class="mob-study-title">${esc(featured.title[lang])}</h3>
      <button
        type="button"
        class="exhibit-stage mob-stage"
        data-zoom-src="${esc(featured.image)}"
        data-zoom-cap="${esc(featured.imageCaption[lang])}"
        data-zoom-study="${featured.id}"
      >
        <img src="${esc(featured.image)}" alt="${esc(featured.imageAlt[lang])}" fetchpriority="high" decoding="async" />
      </button>
      <p class="mob-caption">${esc(UI.tapZoomHint[lang])}</p>
      <div class="mob-cta-stack">
        <button type="button" class="mob-action-btn primary" data-mob-tab="research">${esc(UI.headings.openAllResearch[lang])}</button>
        <button type="button" class="mob-action-btn" data-mob-tab="systems">${esc(UI.headings.openAllSystems[lang])}</button>
      </div>
    </section>
  `;
}

export function renderMobileStudyBody(
  lang: Lang,
  activeStudyId: string,
  showSecondary: boolean,
  esc: (s: string) => string
): string {
  const st = RESEARCH.find((r) => r.id === activeStudyId) ?? RESEARCH[0];
  const hasSec = Boolean(st.secondaryImage);
  const imgSrc = hasSec && showSecondary ? st.secondaryImage! : st.image;
  const caption =
    hasSec && showSecondary && st.secondaryCaption
      ? st.secondaryCaption[lang]
      : st.imageCaption[lang];

  const metricsHtml = st.metrics
    .map(
      (m) => `
      <div class="mob-metric-cell">
        <span class="metric-label">${esc(m.label[lang])}</span>
        <span class="metric-value">${esc(m.value)}</span>
      </div>`
    )
    .join('');

  const switchHtml = hasSec
    ? `<div class="mob-fig-switch" role="group" aria-label="Figure view">
        <button type="button" class="mob-fig-btn ${!showSecondary ? 'active' : ''}" data-fig-mode="primary" aria-pressed="${!showSecondary}">${esc(st.togglePrimaryLabel?.[lang] ?? 'Primary')}</button>
        <button type="button" class="mob-fig-btn ${showSecondary ? 'active' : ''}" data-fig-mode="secondary" aria-pressed="${showSecondary}">${esc(st.toggleSecondaryLabel?.[lang] ?? 'Audit')}</button>
      </div>`
    : '';

  const linksHtml = st.links
    .map(
      (l) =>
        `<a class="mob-link-row" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label[lang])}</a>`
    )
    .join('');

  return `
    <span class="study-meta">${esc(st.period)}</span>
    <h2 class="mob-study-title">${esc(st.title[lang])}</h2>

    <div class="mob-metric-grid">${metricsHtml}</div>

    ${switchHtml}
    <figure class="exhibit-figure">
      <button
        type="button"
        class="exhibit-stage mob-stage"
        data-zoom-src="${esc(imgSrc)}"
        data-zoom-cap="${esc(caption)}"
        data-zoom-study="${st.id}"
      >
        <img src="${esc(imgSrc)}" alt="${esc(st.imageAlt[lang])}" fetchpriority="high" decoding="async" />
      </button>
      <figcaption class="mob-caption">${esc(caption)}</figcaption>
    </figure>

    <p class="mob-prose">${esc(st.summary[lang])}</p>
    <div class="mob-status-line ${st.statusTone}">
      <span class="status-dot ${st.statusTone}" aria-hidden="true"></span>
      ${esc(st.status[lang])}
    </div>

    <div class="mob-link-list">${linksHtml}</div>
  `;
}

function renderResearch(
  lang: Lang,
  activeStudyId: string,
  showSecondary: boolean,
  esc: (s: string) => string
): string {
  const idx = Math.max(0, RESEARCH.findIndex((r) => r.id === activeStudyId));
  const st = RESEARCH[idx] ?? RESEARCH[0];

  const chipsHtml = RESEARCH.map(
    (r) =>
      `<button type="button" role="tab" aria-selected="${r.id === st.id}" class="mob-study-tab ${r.id === st.id ? 'active' : ''}" data-study-tab="${r.id}">
        <span class="status-dot ${r.statusTone}" aria-hidden="true"></span>
        ${esc(r.tab[lang])}
      </button>`
  ).join('');

  return `
    <div class="mob-section-top">
      <h1 class="mob-page-title">${esc(UI.headings.research[lang])}</h1>
      <span class="mob-counter" id="mob-study-counter">${idx + 1} / ${RESEARCH.length}</span>
    </div>

    <div class="mob-study-rail" role="tablist" aria-label="Research monographs">
      ${chipsHtml}
    </div>

    <article class="mob-study-body" id="mob-study-body" role="tabpanel">
      ${renderMobileStudyBody(lang, st.id, showSecondary, esc)}
    </article>
  `;
}

export function renderMobileSystemsList(
  lang: Lang,
  openId: string | null,
  esc: (s: string) => string
): string {
  return SYSTEMS.map((sys) => {
    const isOpen = openId === sys.id;
    const links = sys.links
      .map(
        (l) =>
          `<a class="mob-link-row" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label[lang])}</a>`
      )
      .join('');

    return `
      <div class="mob-sys-item">
        <button type="button" class="mob-sys-trigger" data-mob-sys="${sys.id}" aria-expanded="${isOpen}">
          <div class="mob-sys-head">
            <span class="sys-name">${esc(sys.name)}</span>
            <span class="mob-sys-metric">${esc(sys.metric)}</span>
          </div>
          <span class="mob-sys-summary">${esc(sys.summary[lang])}</span>
        </button>
        ${
          isOpen
            ? `<div class="mob-sys-panel">
                <button
                  type="button"
                  class="drawer-thumb ${sys.imageBg === 'dark' ? 'is-dark' : ''}"
                  data-zoom-src="${esc(sys.image)}"
                  data-zoom-cap="${esc(sys.name + ': ' + sys.domain[lang])}"
                  data-zoom-bg="${sys.imageBg === 'dark' ? 'dark' : 'light'}"
                >
                  <img src="${esc(sys.image)}" alt="${esc(sys.imageAlt[lang])}" loading="lazy" decoding="async" />
                </button>
                <p class="mob-prose">${esc(sys.detail[lang])}</p>
                <div class="drawer-stack">${esc(sys.stack)}</div>
                <div class="mob-link-list">${links}</div>
              </div>`
            : ''
        }
      </div>`;
  }).join('');
}

function renderSystems(
  lang: Lang,
  openId: string | null,
  esc: (s: string) => string
): string {
  return `
    <div class="mob-section-top">
      <h1 class="mob-page-title">${esc(UI.headings.systems[lang])}</h1>
      <span class="mob-counter">${SYSTEMS.length}</span>
    </div>
    <div class="mob-sys-list" id="mob-sys-list">${renderMobileSystemsList(lang, openId, esc)}</div>
  `;
}

function renderInfo(lang: Lang, esc: (s: string) => string): string {
  const expHtml = EXPERIENCE.map(
    (e) => `
      <div class="mob-exp-item">
        <div class="exp-period">${esc(e.period)}</div>
        <h3 class="exp-title">${esc(e.role[lang])} <span class="exp-org">/ ${esc(e.org)}</span></h3>
        <p class="mob-prose">${esc(e.detail[lang])}</p>
      </div>`
  ).join('');

  const stackHtml = STACK_GROUPS.map(
    (g) => `
      <div class="mob-kv-item">
        <div class="kv-key">${esc(g.label[lang])}</div>
        <div class="kv-val mono">${esc(g.items)}</div>
      </div>`
  ).join('');

  const contactHtml = ELSEWHERE.map(
    (e) =>
      `<a class="mob-contact-row" href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">
        <span>${esc(e.label)}</span>
        <span class="mob-contact-handle">${esc(e.handle)}</span>
      </a>`
  ).join('');

  return `
    <section class="mob-info-block">
      <div class="mob-section-top">
        <h1 class="mob-page-title">${esc(UI.headings.experience[lang])}</h1>
      </div>
      <div class="mob-exp-list">${expHtml}</div>
    </section>

    <section class="mob-info-block">
      <h2 class="mob-sub-title">${esc(UI.headings.stack[lang])}</h2>
      <div class="mob-kv-list">${stackHtml}</div>
    </section>

    <section class="mob-info-block">
      <h2 class="mob-sub-title">${esc(UI.headings.contact[lang])}</h2>
      <div class="mob-contact-list">${contactHtml}</div>
    </section>

    <footer class="mob-footer">
      <span>Muhammad Nizar, Depok</span>
      <span>${esc(UI.footer[lang])}</span>
    </footer>
  `;
}

export function renderMobile(p: MobileProps): string {
  const { lang, renderedTheme, mobileTab, activeStudyId, showSecondary, mobileOpenSystemId, esc } = p;

  let bodyHtml = '';
  if (mobileTab === 'overview') bodyHtml = renderOverview(lang, esc);
  else if (mobileTab === 'research') bodyHtml = renderResearch(lang, activeStudyId, showSecondary, esc);
  else if (mobileTab === 'systems') bodyHtml = renderSystems(lang, mobileOpenSystemId, esc);
  else bodyHtml = renderInfo(lang, esc);

  const tabs: { id: MobileTab; label: string; icon: string }[] = [
    {
      id: 'overview',
      label: UI.nav.overview[lang],
      icon: '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="11" y="3" width="6" height="6" rx="1"/><rect x="3" y="11" width="6" height="6" rx="1"/><rect x="11" y="11" width="6" height="6" rx="1"/></svg>',
    },
    {
      id: 'research',
      label: UI.nav.research[lang],
      icon: '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 15.5h14"/><path d="M4.5 12.5 8 8.5l3 2.5 4.5-6"/></svg>',
    },
    {
      id: 'systems',
      label: UI.nav.systems[lang],
      icon: '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="14" height="5" rx="1"/><rect x="3" y="11" width="14" height="5" rx="1"/></svg>',
    },
    {
      id: 'info',
      label: UI.nav.info[lang],
      icon: '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="6.5" r="3"/><path d="M4 16.5c1.2-2.7 3.5-4 6-4s4.8 1.3 6 4"/></svg>',
    },
  ];

  const bottomNavHtml = tabs
    .map(
      (t) => `
      <button type="button" class="mob-tab-btn ${mobileTab === t.id ? 'active' : ''}" data-mob-tab="${t.id}" aria-current="${mobileTab === t.id ? 'page' : 'false'}">
        ${t.icon}
        <span>${esc(t.label)}</span>
      </button>`
    )
    .join('');

  const themeNextLabel = renderedTheme === 'dark' ? UI.themeLight[lang] : UI.themeDark[lang];

  return `
    <div class="mob-shell">
      <header class="mob-header">
        <button type="button" class="mob-id" data-mob-tab="overview">
          <img class="avatar mob-avatar" src="/img/avatar.webp" alt="Muhammad Nizar" width="30" height="30" />
          <span class="mob-name">${esc(UI.brand)}</span>
        </button>
        <div class="mob-utils">
          <button type="button" class="mob-util-btn ${lang === 'en' ? 'active' : ''}" data-lang="en">EN</button>
          <button type="button" class="mob-util-btn ${lang === 'id' ? 'active' : ''}" data-lang="id">ID</button>
          <button type="button" class="mob-util-btn" id="theme-toggle" aria-label="Switch color scheme">${esc(themeNextLabel)}</button>
        </div>
      </header>

      <main class="mob-main">
        ${bodyHtml}
      </main>

      <nav class="mob-bottom-nav" aria-label="Mobile navigation">
        ${bottomNavHtml}
      </nav>
    </div>
  `;
}

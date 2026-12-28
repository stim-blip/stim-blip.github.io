import {
  ELSEWHERE,
  EXPERIENCE,
  RESEARCH,
  SCOPE_LEDGER,
  STACK_GROUPS,
  SYSTEMS,
  UI,
  type Lang,
} from './data';

export interface DesktopProps {
  lang: Lang;
  theme: 'light' | 'dark';
  activeStudyId: string;
  showSecondary: boolean;
  activeSystemId: string;
  esc: (s: string) => string;
}

export function renderDesktop(p: DesktopProps): string {
  const { lang, theme, activeStudyId, showSecondary, activeSystemId, esc } = p;
  const st = RESEARCH.find((r) => r.id === activeStudyId) ?? RESEARCH[0];
  const hasSec = Boolean(st.secondaryImage);
  const imgSrc = hasSec && showSecondary ? st.secondaryImage! : st.image;
  const caption =
    hasSec && showSecondary && st.secondaryCaption
      ? st.secondaryCaption[lang]
      : st.imageCaption[lang];

  const sys = SYSTEMS.find((s) => s.id === activeSystemId) ?? SYSTEMS[0];

  const railLinks = ELSEWHERE.map(
    (e) =>
      `<a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">${esc(e.label)}</a>`
  ).join('');

  const scopeCells = SCOPE_LEDGER.map(
    (item) => `
      <div class="desk-scope-cell">
        <span class="desk-scope-val">${esc(item.value)}</span>
        <span class="desk-scope-lbl">${esc(item.label[lang])}</span>
      </div>`
  ).join('');

  const studyListHtml = RESEARCH.map(
    (r) => `
      <button type="button" class="desk-study-item ${r.id === st.id ? 'active' : ''}" data-study-tab="${r.id}">
        <span class="desk-study-item-name">${esc(r.tab[lang])}</span>
        <span class="desk-study-item-stat">${esc(r.shortMetric)}</span>
      </button>`
  ).join('');

  const studyMetricsHtml = st.metrics
    .map(
      (m) => `
      <div class="metric-cell">
        <span class="metric-label">${esc(m.label[lang])}</span>
        <span class="metric-value">${esc(m.value)}</span>
      </div>`
    )
    .join('');

  const figSwitchHtml = hasSec
    ? `<div class="figure-switch" role="group" aria-label="Figure view">
        <button type="button" class="fig-btn ${!showSecondary ? 'active' : ''}" data-fig-mode="primary">${esc(st.togglePrimaryLabel?.[lang] ?? 'Primary')}</button>
        <button type="button" class="fig-btn ${showSecondary ? 'active' : ''}" data-fig-mode="secondary">${esc(st.toggleSecondaryLabel?.[lang] ?? 'Audit')}</button>
      </div>`
    : '';

  const studyLinksHtml = st.links
    .map(
      (l) =>
        `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label[lang])}</a>`
    )
    .join('');

  const systemsTableHtml = SYSTEMS.map(
    (item) => `
      <button type="button" class="desk-sys-row ${item.id === sys.id ? 'active' : ''}" data-sys-select="${item.id}">
        <span class="desk-sys-name">${esc(item.name)}</span>
        <span class="desk-sys-domain">${esc(item.domain[lang])}</span>
        <span class="desk-sys-metric">${esc(item.metric)}</span>
      </button>`
  ).join('');

  const sysLinksHtml = sys.links
    .map(
      (l) =>
        `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label[lang])}</a>`
    )
    .join('');

  const expHtml = EXPERIENCE.map(
    (e) => `
      <div class="exp-row">
        <div class="exp-period">${esc(e.period)}</div>
        <div>
          <h3 class="exp-title">${esc(e.role[lang])} <span class="exp-org">/ ${esc(e.org)}</span></h3>
          <p class="exp-detail">${esc(e.detail[lang])}</p>
        </div>
      </div>`
  ).join('');

  const stackHtml = STACK_GROUPS.map(
    (g) => `
      <div class="kv-row">
        <div class="kv-key">${esc(g.label[lang])}</div>
        <div class="kv-val mono">${esc(g.items)}</div>
      </div>`
  ).join('');

  const contactHtml = ELSEWHERE.map(
    (e) => `
      <div class="kv-row">
        <div class="kv-key">${esc(e.label)}</div>
        <div class="kv-val mono"><a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">${esc(e.handle)}</a></div>
      </div>`
  ).join('');

  return `
    <div class="desk-shell">
      <aside class="desk-rail" aria-label="Site navigation">
        <div class="desk-rail-top">
          <a href="#overview" class="desk-id">
            <img class="avatar" src="/img/avatar.webp" alt="Muhammad Nizar" width="40" height="40" />
            <div>
              <span class="desk-name">Muhammad Nizar</span>
              <span class="desk-loc">Depok, Indonesia</span>
            </div>
          </a>

          <nav class="desk-nav" aria-label="Sections">
            <a href="#overview">${esc(UI.nav.overview[lang])}</a>
            <a href="#research">${esc(UI.nav.research[lang])}</a>
            <a href="#systems">${esc(UI.nav.systems[lang])}</a>
            <a href="#experience">${esc(UI.nav.experience[lang])}</a>
            <a href="#contact">${esc(UI.nav.contact[lang])}</a>
          </nav>

          <div class="desk-rail-links">
            ${railLinks}
          </div>
        </div>

        <div class="desk-rail-controls">
          <div class="util-group">
            <button type="button" class="util-btn ${lang === 'en' ? 'active' : ''}" data-lang="en">EN</button>
            <button type="button" class="util-btn ${lang === 'id' ? 'active' : ''}" data-lang="id">ID</button>
          </div>
          <button type="button" class="util-btn" id="theme-toggle">${theme === 'dark' ? 'light' : 'dark'}</button>
        </div>
      </aside>

      <main class="desk-main">
        <section class="desk-hero" id="overview">
          <div class="desk-hero-copy">
            <h1>${esc(UI.tagline[lang])}</h1>
            <p>${esc(UI.bio[lang])}</p>
          </div>
          <div class="desk-scope-grid">
            ${scopeCells}
          </div>
        </section>

        <section class="desk-section" id="research">
          <div class="section-head">
            <h2>${esc(UI.headings.research[lang])}</h2>
            <p class="section-note">${esc(UI.headings.researchNote[lang])}</p>
          </div>

          <div class="desk-workbench">
            <div class="desk-study-list" role="tablist" aria-label="Research monographs">
              ${studyListHtml}
            </div>

            <article class="desk-study-canvas">
              <div class="study-header">
                <h3 class="study-title">${esc(st.title[lang])}</h3>
                <span class="study-meta">${esc(st.period)}</span>
              </div>

              <div class="metric-strip">${studyMetricsHtml}</div>

              <figure class="exhibit-figure">
                <div class="exhibit-stage" data-zoom-src="${esc(imgSrc)}" data-zoom-cap="${esc(caption)}" title="${esc(UI.zoomHint[lang])}">
                  <img src="${esc(imgSrc)}" alt="${esc(st.imageAlt[lang])}" loading="eager" />
                </div>
                <figcaption class="exhibit-bar">
                  <span class="exhibit-caption">${esc(caption)}</span>
                  ${figSwitchHtml}
                </figcaption>
              </figure>

              <p class="study-summary">${esc(st.summary[lang])}</p>

              <div class="study-links">
                ${studyLinksHtml}
                <span class="study-status">${esc(st.status[lang])}</span>
              </div>
            </article>
          </div>
        </section>

        <section class="desk-section" id="systems">
          <div class="section-head">
            <h2>${esc(UI.headings.systems[lang])}</h2>
          </div>

          <div class="desk-systems-split">
            <div class="desk-systems-list" role="listbox" aria-label="Systems index">
              ${systemsTableHtml}
            </div>

            <aside class="desk-sys-inspector">
              <div class="desk-sys-preview ${sys.imageBg === 'dark' ? 'is-dark' : ''}" data-zoom-src="${esc(sys.image)}" data-zoom-cap="${esc(sys.name + ': ' + sys.domain[lang])}" title="${esc(UI.zoomHint[lang])}">
                <img src="${esc(sys.image)}" alt="${esc(sys.imageAlt[lang])}" loading="lazy" />
              </div>
              <div class="desk-sys-head">
                <h3>${esc(sys.name)}</h3>
                <span class="desk-sys-tag">${esc(sys.metric)}</span>
              </div>
              <p class="desk-sys-detail">${esc(sys.detail[lang])}</p>
              <div class="drawer-stack">${esc(sys.stack)}</div>
              <div class="drawer-links">${sysLinksHtml}</div>
            </aside>
          </div>
        </section>

        <section class="desk-section desk-bottom-split" id="experience">
          <div>
            <div class="section-head">
              <h2>${esc(UI.headings.experience[lang])}</h2>
            </div>
            <div class="exp-list">${expHtml}</div>
          </div>

          <div id="contact">
            <div class="section-head">
              <h2>${esc(UI.headings.stack[lang])}</h2>
            </div>
            <div class="kv-table">${stackHtml}</div>

            <div class="section-head desk-subhead">
              <h2>${esc(UI.headings.contact[lang])}</h2>
            </div>
            <div class="kv-table">${contactHtml}</div>
          </div>
        </section>

        <footer class="site-footer">
          <span>Muhammad Nizar · Depok, Indonesia</span>
          <span>${esc(UI.footer[lang])}</span>
        </footer>
      </main>
    </div>
  `;
}

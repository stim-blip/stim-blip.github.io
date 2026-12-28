import './style.css';
import {
  ELSEWHERE,
  EXPERIENCE,
  RESEARCH,
  STACK_GROUPS,
  SYSTEMS,
  UI,
  type Lang,
} from './data';

const app = document.querySelector<HTMLDivElement>('#app')!;

let lang: Lang = 'en';
let activeStudyId = 'mabc';
let showSecondary = false;
let openSystemId: string | null = 'civicmetric';
let lightbox: { src: string; caption: string } | null = null;

try {
  const savedLang = localStorage.getItem('nizar_lang');
  if (savedLang === 'en' || savedLang === 'id') lang = savedLang;
} catch {
  // ignore
}

function getTheme(): 'light' | 'dark' {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function setTheme(theme: 'light' | 'dark') {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem('nizar_theme', theme);
  } catch {
    // ignore
  }
  const btn = document.querySelector<HTMLButtonElement>('#theme-toggle');
  if (btn) btn.textContent = theme === 'dark' ? 'light' : 'dark';
}

function esc(s: string): string {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderStudy(): string {
  const st = RESEARCH.find((r) => r.id === activeStudyId) ?? RESEARCH[0];
  const hasSec = Boolean(st.secondaryImage);
  const imgSrc = hasSec && showSecondary ? st.secondaryImage! : st.image;
  const caption = hasSec && showSecondary && st.secondaryCaption ? st.secondaryCaption[lang] : st.imageCaption[lang];

  const metricsHtml = st.metrics
    .map(
      (m) => `
      <div class="metric-cell">
        <span class="metric-label">${esc(m.label[lang])}</span>
        <span class="metric-value">${esc(m.value)}</span>
      </div>`
    )
    .join('');

  const switchHtml = hasSec
    ? `<div class="figure-switch" role="group" aria-label="Figure view">
        <button type="button" class="fig-btn ${!showSecondary ? 'active' : ''}" data-fig-mode="primary">${esc(st.togglePrimaryLabel?.[lang] ?? 'Primary')}</button>
        <button type="button" class="fig-btn ${showSecondary ? 'active' : ''}" data-fig-mode="secondary">${esc(st.toggleSecondaryLabel?.[lang] ?? 'Audit')}</button>
      </div>`
    : '';

  const linksHtml = st.links
    .map(
      (l) =>
        `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label[lang])}</a>`
    )
    .join('');

  return `
    <div class="study-header">
      <h3 class="study-title">${esc(st.title[lang])}</h3>
      <span class="study-meta">${esc(st.period)}</span>
    </div>
    <div class="metric-strip">${metricsHtml}</div>
    <figure class="exhibit-figure">
      <div class="exhibit-stage" data-zoom-src="${esc(imgSrc)}" data-zoom-cap="${esc(caption)}" title="${esc(UI.zoomHint[lang])}">
        <img src="${esc(imgSrc)}" alt="${esc(st.imageAlt[lang])}" loading="eager" />
      </div>
      <figcaption class="exhibit-bar">
        <span class="exhibit-caption">${esc(caption)}</span>
        ${switchHtml}
      </figcaption>
    </figure>
    <p class="study-summary">${esc(st.summary[lang])}</p>
    <div class="study-links">
      ${linksHtml}
      <span class="study-status">${esc(st.status[lang])}</span>
    </div>
  `;
}

function renderSystems(): string {
  return SYSTEMS.map((sys) => {
    const isOpen = openSystemId === sys.id;
    const links = sys.links
      .map(
        (l) =>
          `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label[lang])}</a>`
      )
      .join('');
    return `
      <div class="ledger-item">
        <button type="button" class="ledger-row" data-sys-toggle="${sys.id}" aria-expanded="${isOpen}">
          <span class="sys-name">${esc(sys.name)}</span>
          <span class="sys-summary">${esc(sys.summary[lang])}</span>
          <span class="sys-metric">${esc(sys.metric)}</span>
          <span class="sys-toggle">${esc(isOpen ? UI.hideDetails[lang] : UI.showDetails[lang])}</span>
        </button>
        ${
          isOpen
            ? `<div class="ledger-drawer">
                <div class="drawer-text">
                  <p>${esc(sys.detail[lang])}</p>
                  <div class="drawer-stack">${esc(sys.stack)}</div>
                  <div class="drawer-links">${links}</div>
                </div>
                <div class="drawer-thumb ${sys.imageBg === 'dark' ? 'is-dark' : ''}" data-zoom-src="${esc(sys.image)}" data-zoom-cap="${esc(sys.name + ' — ' + sys.domain[lang])}">
                  <img src="${esc(sys.image)}" alt="${esc(sys.imageAlt[lang])}" loading="lazy" />
                </div>
              </div>`
            : ''
        }
      </div>
    `;
  }).join('');
}

function render() {
  const theme = getTheme();
  const tabsHtml = RESEARCH.map(
    (r) =>
      `<button type="button" class="study-tab ${r.id === activeStudyId ? 'active' : ''}" data-study-tab="${r.id}">${esc(r.tab[lang])}</button>`
  ).join('');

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

  const linksHtml = ELSEWHERE.map(
    (e) => `
      <div class="kv-row">
        <div class="kv-key">${esc(e.label)}</div>
        <div class="kv-val mono"><a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">${esc(e.handle)}</a></div>
      </div>`
  ).join('');

  app.innerHTML = `
    <div class="wrap">
      <header class="site-header">
        <a href="#top" class="site-id">
          <img class="avatar" src="/img/avatar.webp" alt="Muhammad Nizar" width="34" height="34" />
          <span class="site-name">Muhammad Nizar</span>
        </a>
        <div class="header-right">
          <nav class="top-nav" aria-label="Primary">
            <a href="#research">${esc(UI.nav.research[lang])}</a>
            <a href="#systems">${esc(UI.nav.systems[lang])}</a>
            <a href="#experience">${esc(UI.nav.experience[lang])}</a>
            <a href="#contact">${esc(UI.nav.contact[lang])}</a>
          </nav>
          <div class="util-group">
            <button type="button" class="util-btn ${lang === 'en' ? 'active' : ''}" data-lang="en">EN</button>
            <button type="button" class="util-btn ${lang === 'id' ? 'active' : ''}" data-lang="id">ID</button>
            <button type="button" class="util-btn" id="theme-toggle">${theme === 'dark' ? 'light' : 'dark'}</button>
          </div>
        </div>
      </header>

      <main id="top">
        <section class="hero">
          <h1>${esc(UI.tagline[lang])}</h1>
          <p>${esc(UI.bio[lang])}</p>
          <div class="hero-links">
            <a href="https://github.com/stim-blip" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/muhammad-nizar-dev/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://pribonezz.gumroad.com" target="_blank" rel="noopener noreferrer">Gumroad</a>
            <a href="https://pypi.org/project/civicmetric/" target="_blank" rel="noopener noreferrer">PyPI</a>
            <a href="mailto:pribonezzprisai@gmail.com">Email</a>
          </div>
        </section>

        <section class="section" id="research">
          <div class="section-head">
            <h2>${esc(UI.headings.research[lang])}</h2>
            <p class="section-note">${esc(UI.headings.researchNote[lang])}</p>
          </div>
          <div class="study-tabs" role="tablist">${tabsHtml}</div>
          <div id="study-panel">${renderStudy()}</div>
        </section>

        <section class="section" id="systems">
          <div class="section-head">
            <h2>${esc(UI.headings.systems[lang])}</h2>
          </div>
          <div class="ledger" id="systems-ledger">${renderSystems()}</div>
        </section>

        <section class="section" id="experience">
          <div class="section-head">
            <h2>${esc(UI.headings.experience[lang])}</h2>
          </div>
          <div class="exp-list">${expHtml}</div>
        </section>

        <section class="section" id="stack">
          <div class="section-head">
            <h2>${esc(UI.headings.stack[lang])}</h2>
          </div>
          <div class="kv-table">${stackHtml}</div>
        </section>

        <section class="section" id="contact">
          <div class="section-head">
            <h2>${esc(UI.headings.contact[lang])}</h2>
          </div>
          <div class="kv-table">${linksHtml}</div>
        </section>
      </main>

      <footer class="site-footer">
        <span>Muhammad Nizar · Depok, Indonesia</span>
        <span>${esc(UI.footer[lang])}</span>
      </footer>
    </div>

    <div class="lightbox" id="lightbox" ${lightbox ? '' : 'hidden'} role="dialog" aria-modal="true">
      <div class="lightbox-inner">
        ${lightbox ? `<img src="${esc(lightbox.src)}" alt="${esc(lightbox.caption)}" />` : ''}
        <div class="lightbox-bar">
          <span>${lightbox ? esc(lightbox.caption) : ''}</span>
          <button type="button" class="lightbox-close" id="lightbox-close">${esc(UI.close[lang])}</button>
        </div>
      </div>
    </div>
  `;

  bindEvents();
}

function bindEvents() {
  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lang = btn.dataset.lang === 'id' ? 'id' : 'en';
      try {
        localStorage.setItem('nizar_lang', lang);
      } catch {
        // ignore
      }
      render();
    });
  });

  document.querySelector<HTMLButtonElement>('#theme-toggle')?.addEventListener('click', () => {
    setTheme(getTheme() === 'dark' ? 'light' : 'dark');
  });

  document.querySelectorAll<HTMLButtonElement>('[data-study-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStudyId = btn.dataset.studyTab || 'mabc';
      showSecondary = false;
      render();
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-fig-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showSecondary = btn.dataset.figMode === 'secondary';
      render();
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-sys-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.sysToggle || null;
      openSystemId = openSystemId === id ? null : id;
      render();
    });
  });

  document.querySelectorAll<HTMLElement>('[data-zoom-src]').forEach((el) => {
    el.addEventListener('click', () => {
      lightbox = {
        src: el.dataset.zoomSrc || '',
        caption: el.dataset.zoomCap || '',
      };
      render();
    });
  });

  document.querySelector<HTMLButtonElement>('#lightbox-close')?.addEventListener('click', () => {
    lightbox = null;
    render();
  });

  document.querySelector<HTMLDivElement>('#lightbox')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
      lightbox = null;
      render();
    }
  });
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox) {
    lightbox = null;
    render();
  }
});

render();

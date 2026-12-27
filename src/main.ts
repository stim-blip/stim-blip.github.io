import './style.css';
import {
  ELSEWHERE,
  EXPERIENCE,
  PROJECTS,
  STACK_GROUPS,
  UI,
  type Category,
  type ExpItem,
  type Lang,
  type ProjectItem,
} from './data';

type SelectableItem = { kind: 'project'; data: ProjectItem } | { kind: 'exp'; data: ExpItem };

const app = document.querySelector<HTMLDivElement>('#app')!;

let lang: Lang = 'en';
let category: Category = 'all';
let selectedId = 'mabc';
let showSecondary = false;
let mobileModalOpen = false;

try {
  const savedLang = localStorage.getItem('nizar_lang');
  if (savedLang === 'en' || savedLang === 'id') lang = savedLang;
} catch {
  // ignore storage errors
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
  if (btn) btn.innerHTML = themeIcon(theme);
}

function themeIcon(theme: 'light' | 'dark'): string {
  if (theme === 'dark') {
    return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
  }
  return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
}

function findItem(id: string): SelectableItem {
  const proj = PROJECTS.find((p) => p.id === id);
  if (proj) return { kind: 'project', data: proj };
  const exp = EXPERIENCE.find((e) => e.id === id);
  if (exp) return { kind: 'exp', data: exp };
  return { kind: 'project', data: PROJECTS[0] };
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderPreviewHtml(item: SelectableItem): string {
  const isProj = item.kind === 'project';
  const title = isProj ? item.data.title[lang] : `${item.data.org}`;
  const metric = isProj ? item.data.metric : item.data.period[lang];
  const summary = isProj ? item.data.summary[lang] : `${item.data.role[lang]}: ${item.data.detail[lang]}`;
  const hasSecondary = isProj && Boolean(item.data.secondaryImage);
  const imgSrc = hasSecondary && showSecondary ? item.data.secondaryImage! : item.data.image;
  const imgAlt = isProj ? item.data.imageAlt[lang] : `${item.data.org} visual`;
  const caption =
    hasSecondary && showSecondary && item.data.secondaryCaption ? item.data.secondaryCaption[lang] : '';
  const fitClass = item.data.imageFit === 'contain' ? 'fit-contain' : '';
  const bgClass = item.data.imageBg === 'dark' ? 'is-dark' : '';

  const tags = item.data.stack.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('');
  const links = item.data.links
    .map(
      (l) =>
        `<a class="link-action" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label[lang])}</a>`
    )
    .join('');
  const primaryToggle = isProj && item.data.togglePrimaryLabel ? item.data.togglePrimaryLabel[lang] : UI.toggleEquity[lang];
  const secondaryToggle = isProj && item.data.toggleSecondaryLabel ? item.data.toggleSecondaryLabel[lang] : UI.togglePbo[lang];
  const altBtn = hasSecondary
    ? `<button type="button" class="alt-toggle" data-alt-toggle>${escapeHtml(
        showSecondary ? primaryToggle : secondaryToggle
      )}</button>`
    : '';

  return `
    <div class="preview-stage ${fitClass} ${bgClass}">
      <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(imgAlt)}" loading="eager" />
    </div>
    <div class="preview-body">
      <div class="preview-meta">
        <h2 class="preview-title">${escapeHtml(title)}</h2>
        <span class="preview-metric">${escapeHtml(metric)}</span>
      </div>
      ${caption ? `<p class="preview-caption">${escapeHtml(caption)}</p>` : ''}
      <p class="preview-summary">${escapeHtml(summary)}</p>
      <div class="preview-stack">${tags}${altBtn}</div>
      <div class="preview-actions">${links}</div>
    </div>
  `;
}

function updatePreviewOnly() {
  const item = findItem(selectedId);
  const html = renderPreviewHtml(item);
  const desktop = document.querySelector<HTMLDivElement>('#preview-desktop');
  if (desktop) desktop.innerHTML = html;
  const mobileContent = document.querySelector<HTMLDivElement>('#preview-mobile-body');
  if (mobileContent) mobileContent.innerHTML = html;

  document.querySelectorAll<HTMLButtonElement>('[data-item-id]').forEach((el) => {
    const active = el.dataset.itemId === selectedId;
    el.classList.toggle('is-selected', active);
    el.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  bindAltToggle();
}

function bindAltToggle() {
  document.querySelectorAll<HTMLButtonElement>('[data-alt-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showSecondary = !showSecondary;
      updatePreviewOnly();
    });
  });
}

function renderSection(cat: Exclude<Category, 'all'>): string {
  const items = PROJECTS.filter((p) => p.category === cat);
  if (!items.length) return '';
  if (category !== 'all' && category !== cat) return '';

  const rows = items
    .map(
      (p) => `
      <button type="button" class="row ${selectedId === p.id ? 'is-selected' : ''}" data-item-id="${p.id}" aria-pressed="${selectedId === p.id}">
        <span class="row-main">
          <span class="row-title">${escapeHtml(p.title[lang])}</span>
          <span class="row-short">${escapeHtml(p.short[lang])}</span>
        </span>
        <span class="row-metric">${escapeHtml(p.metric)}</span>
      </button>`
    )
    .join('');

  return `
    <section class="ledger-section">
      <div class="section-label">${escapeHtml(UI.sections[cat][lang])}</div>
      <div class="rows">${rows}</div>
    </section>
  `;
}

function render() {
  document.documentElement.lang = lang;
  const currentTheme = getTheme();

  const filterButtons = (['all', 'quant', 'ai', 'apps', 'craft'] as Category[])
    .map(
      (c) =>
        `<button type="button" class="filter-btn ${category === c ? 'active' : ''}" data-cat="${c}">${escapeHtml(
          UI.filters[c][lang]
        )}</button>`
    )
    .join('');

  const expRows = EXPERIENCE.map(
    (e) => `
    <button type="button" class="row ${selectedId === e.id ? 'is-selected' : ''}" data-item-id="${e.id}" aria-pressed="${selectedId === e.id}">
      <span class="row-main">
        <span class="row-title">${escapeHtml(e.org)}</span>
        <span class="row-short">${escapeHtml(e.role[lang])}</span>
      </span>
      <span class="row-metric">${escapeHtml(e.period[lang])}</span>
    </button>`
  ).join('');

  const stackRows = STACK_GROUPS.map(
    (g) => `<div class="stack-line"><strong>${escapeHtml(g.label[lang])}:</strong>${escapeHtml(g.items)}</div>`
  ).join('');

  const elsewhereRows = ELSEWHERE.map(
    (e) => `
    <a class="elsewhere-row" href="${escapeHtml(e.url)}" ${e.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
      <span class="row-title">${escapeHtml(e.label)}</span>
      <span class="handle">${escapeHtml(e.handle)}</span>
    </a>`
  ).join('');

  const previewHtml = renderPreviewHtml(findItem(selectedId));

  app.innerHTML = `
    <div class="page">
      <header class="topbar">
        <a href="/" class="brand">
          <img src="/img/avatar.webp" alt="Muhammad Nizar" class="brand-avatar" width="30" height="30" />
          <span class="brand-name">Muhammad Nizar</span>
          <span class="brand-loc">${escapeHtml(UI.location[lang])}</span>
        </a>
        <div class="controls">
          <div class="seg" role="group" aria-label="Language">
            <button type="button" class="seg-btn ${lang === 'id' ? 'active' : ''}" data-lang="id">ID</button>
            <button type="button" class="seg-btn ${lang === 'en' ? 'active' : ''}" data-lang="en">EN</button>
          </div>
          <button type="button" id="theme-toggle" class="theme-btn" aria-label="Toggle theme">
            ${themeIcon(currentTheme)}
          </button>
        </div>
      </header>

      <main class="layout">
        <div class="ledger-col">
          <div class="intro">
            <h1>${escapeHtml(UI.role[lang])}</h1>
            <p>${escapeHtml(UI.intro[lang])}</p>
            <p class="hint">${escapeHtml(UI.introSub[lang])}</p>
          </div>

          <div class="filters" role="group" aria-label="Filter projects">
            ${filterButtons}
          </div>

          ${renderSection('quant')}
          ${renderSection('ai')}
          ${renderSection('apps')}
          ${renderSection('craft')}

          <section class="ledger-section">
            <div class="section-label">${escapeHtml(UI.sections.experience[lang])}</div>
            <div class="rows">${expRows}</div>
          </section>

          <section class="ledger-section">
            <div class="section-label">${escapeHtml(UI.sections.stack[lang])}</div>
            <div class="rows">${stackRows}</div>
          </section>

          <section class="ledger-section">
            <div class="section-label">${escapeHtml(UI.sections.elsewhere[lang])}</div>
            <div class="rows">${elsewhereRows}</div>
          </section>

          <footer class="footer">
            <span>© 2026 Muhammad Nizar</span>
            <span>${escapeHtml(UI.footer[lang])}</span>
          </footer>
        </div>

        <aside class="preview-col" aria-label="${escapeHtml(UI.previewHint[lang])}">
          <div class="preview-card" id="preview-desktop">${previewHtml}</div>
        </aside>
      </main>
    </div>

    <div class="mobile-backdrop" id="mobile-backdrop" ${mobileModalOpen ? '' : 'hidden'}>
      <div class="mobile-sheet" role="dialog" aria-modal="true">
        <div class="mobile-close-bar">
          <button type="button" class="mobile-close" id="mobile-close">${escapeHtml(UI.close[lang])}</button>
        </div>
        <div id="preview-mobile-body">${previewHtml}</div>
      </div>
    </div>
  `;

  // Language switcher
  app.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang as Lang;
      if (next !== lang) {
        lang = next;
        try {
          localStorage.setItem('nizar_lang', lang);
        } catch {
          // ignore
        }
        render();
      }
    });
  });

  // Theme toggle
  app.querySelector<HTMLButtonElement>('#theme-toggle')?.addEventListener('click', () => {
    setTheme(getTheme() === 'dark' ? 'light' : 'dark');
  });

  // Category filter
  app.querySelectorAll<HTMLButtonElement>('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      category = btn.dataset.cat as Category;
      if (category !== 'all') {
        const firstInCat = PROJECTS.find((p) => p.category === category);
        if (firstInCat) {
          selectedId = firstInCat.id;
          showSecondary = false;
        }
      }
      render();
    });
  });

  // Row interactions (hover/focus updates right panel on desktop; click opens sheet on mobile)
  app.querySelectorAll<HTMLButtonElement>('[data-item-id]').forEach((row) => {
    const id = row.dataset.itemId!;
    const select = () => {
      if (selectedId !== id) {
        selectedId = id;
        showSecondary = false;
        updatePreviewOnly();
      }
    };
    row.addEventListener('mouseenter', select);
    row.addEventListener('focus', select);
    row.addEventListener('click', () => {
      select();
      if (window.matchMedia('(max-width: 920px)').matches) {
        mobileModalOpen = true;
        const bd = document.querySelector<HTMLDivElement>('#mobile-backdrop');
        if (bd) bd.hidden = false;
      }
    });
  });

  // Mobile sheet close
  const backdrop = document.querySelector<HTMLDivElement>('#mobile-backdrop');
  const closeModal = () => {
    mobileModalOpen = false;
    if (backdrop) backdrop.hidden = true;
  };
  document.querySelector<HTMLButtonElement>('#mobile-close')?.addEventListener('click', closeModal);
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  bindAltToggle();
}

render();

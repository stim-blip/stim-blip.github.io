import './style.css';
import { UI, type Lang, type MobileTab } from './data';
import { renderDesktop } from './desktop';
import { renderMobile } from './mobile';

const app = document.querySelector<HTMLDivElement>('#app')!;
const desktopMq = window.matchMedia('(min-width: 1024px)');

let lang: Lang = 'en';
let activeStudyId = 'm1-cap';
let showSecondary = false;
let activeSystemId = 'civicmetric';
let mobileTab: MobileTab = 'overview';
const initHash = window.location.hash.replace('#', '');
if (initHash === 'research' || initHash === 'systems' || initHash === 'info') {
  mobileTab = initHash;
}
let mobileOpenSystemId: string | null = 'civicmetric';
let lightbox: { src: string; caption: string } | null = null;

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
    // ignore storage errors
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

function renderLightbox(): string {
  return `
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
}

function render() {
  const theme = getTheme();
  const shellHtml = desktopMq.matches
    ? renderDesktop({ lang, theme, activeStudyId, showSecondary, activeSystemId, esc })
    : renderMobile({ lang, theme, mobileTab, activeStudyId, showSecondary, mobileOpenSystemId, esc });

  app.innerHTML = shellHtml + renderLightbox();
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
      activeStudyId = btn.dataset.studyTab || 'm1-cap';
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

  document.querySelectorAll<HTMLButtonElement>('[data-sys-select]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSystemId = btn.dataset.sysSelect || 'civicmetric';
      render();
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-mob-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.mobTab as MobileTab | undefined;
      if (next && next !== mobileTab) {
        mobileTab = next;
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        render();
      }
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-mob-sys]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.mobSys || null;
      mobileOpenSystemId = mobileOpenSystemId === id ? null : id;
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

desktopMq.addEventListener('change', () => render());

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox) {
    lightbox = null;
    render();
  }
});

render();

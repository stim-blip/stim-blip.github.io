import './style.css';
import { RESEARCH, UI, type Lang, type MobileTab } from './data';
import {
  renderDesktop,
  renderDesktopStudyCanvas,
  renderDesktopSystemInspector,
} from './desktop';
import {
  renderMobile,
  renderMobileStudyBody,
  renderMobileSystemsList,
} from './mobile';

const app = document.querySelector<HTMLDivElement>('#app')!;
const desktopMq = window.matchMedia('(min-width: 1024px)');
const darkMq = window.matchMedia('(prefers-color-scheme: dark)');

let lang: Lang = 'en';
let activeStudyId = 'm1-cap';
let showSecondary = false;
let activeSystemId = 'civicmetric';
let mobileTab: MobileTab = 'overview';
let mobileOpenSystemId: string | null = 'civicmetric';
let scrollObserver: IntersectionObserver | null = null;
let lightboxStudyId: string | null = null;

const initHash = window.location.hash.replace('#', '');
if (initHash === 'research' || initHash === 'systems' || initHash === 'info') {
  mobileTab = initHash;
}

try {
  const savedLang = localStorage.getItem('nizar_lang');
  if (savedLang === 'en' || savedLang === 'id') lang = savedLang;
} catch {
  // ignore storage errors
}

function getSchemeMeta(): HTMLMetaElement | null {
  return document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
}

function getStoredScheme(): 'light' | 'dark' | null {
  try {
    const v = localStorage.getItem('color-scheme');
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
}

function getRenderedTheme(): 'light' | 'dark' {
  const stored = getStoredScheme();
  if (stored) return stored;
  return darkMq.matches ? 'dark' : 'light';
}

function syncThemeToggleLabel(): void {
  const btn = document.querySelector<HTMLButtonElement>('#theme-toggle');
  if (!btn) return;
  const cur = getRenderedTheme();
  btn.textContent = cur === 'dark' ? UI.themeLight[lang] : UI.themeDark[lang];
}

function toggleColorScheme(): void {
  const current = getRenderedTheme();
  const target: 'light' | 'dark' = current === 'dark' ? 'light' : 'dark';
  const systemScheme: 'light' | 'dark' = darkMq.matches ? 'dark' : 'light';
  const meta = getSchemeMeta();

  try {
    if (target === systemScheme) {
      localStorage.removeItem('color-scheme');
      if (meta) meta.content = 'light dark';
    } else {
      localStorage.setItem('color-scheme', target);
      if (meta) meta.content = target;
    }
  } catch {
    if (meta) meta.content = target;
  }
  syncThemeToggleLabel();
}

function esc(s: string): string {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/* Native <dialog> lightbox created once outside #app so re-renders never tear it down */
const lightboxDialog = document.createElement('dialog');
lightboxDialog.id = 'lightbox';
lightboxDialog.className = 'lightbox';
lightboxDialog.setAttribute('closedby', 'any');
lightboxDialog.setAttribute('aria-labelledby', 'lightbox-caption');
lightboxDialog.innerHTML = `
  <div class="lightbox-inner">
    <div class="lightbox-img-wrap" id="lightbox-img-wrap">
      <img id="lightbox-img" src="" alt="" />
    </div>
    <div class="lightbox-bar">
      <h1 class="lightbox-cap" id="lightbox-caption"></h1>
      <div class="lightbox-actions">
        <button type="button" class="lightbox-btn" id="lightbox-switch" hidden></button>
        <form method="dialog">
          <button type="submit" class="lightbox-btn" id="lightbox-close" autofocus>Close</button>
        </form>
      </div>
    </div>
  </div>
`;
document.body.appendChild(lightboxDialog);

// Progressive fallback for browsers without native <dialog closedby="any"> (Safari)
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const outside = (e: PointerEvent, dlg: HTMLDialogElement) => {
    const r = dlg.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  lightboxDialog.addEventListener('pointerdown', (e) => {
    pressedOutside = outside(e, lightboxDialog);
  });
  lightboxDialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && outside(e, lightboxDialog)) lightboxDialog.close();
  });
}

function populateLightbox(src: string, cap: string, bgDark: boolean, studyId: string | null): void {
  lightboxStudyId = studyId;
  const img = lightboxDialog.querySelector<HTMLImageElement>('#lightbox-img')!;
  const wrap = lightboxDialog.querySelector<HTMLDivElement>('#lightbox-img-wrap')!;
  const capEl = lightboxDialog.querySelector<HTMLHeadingElement>('#lightbox-caption')!;
  const closeBtn = lightboxDialog.querySelector<HTMLButtonElement>('#lightbox-close')!;
  const swBtn = lightboxDialog.querySelector<HTMLButtonElement>('#lightbox-switch')!;

  img.src = src;
  img.alt = cap;
  wrap.classList.toggle('is-dark', bgDark);
  capEl.textContent = cap;
  closeBtn.textContent = UI.close[lang];

  const st = studyId ? RESEARCH.find((r) => r.id === studyId) : null;
  if (st?.secondaryImage) {
    swBtn.hidden = false;
    swBtn.textContent = showSecondary
      ? (st.togglePrimaryLabel?.[lang] ?? 'Primary')
      : (st.toggleSecondaryLabel?.[lang] ?? 'Audit');
  } else {
    swBtn.hidden = true;
  }
}

lightboxDialog.querySelector<HTMLButtonElement>('#lightbox-switch')?.addEventListener('click', () => {
  if (!lightboxStudyId) return;
  const st = RESEARCH.find((r) => r.id === lightboxStudyId);
  if (!st?.secondaryImage) return;
  showSecondary = !showSecondary;
  const src = showSecondary ? st.secondaryImage : st.image;
  const cap = showSecondary && st.secondaryCaption ? st.secondaryCaption[lang] : st.imageCaption[lang];
  populateLightbox(src, cap, false, st.id);
  updateStudyPane();
});

function openLightbox(src: string, cap: string, bgDark: boolean, studyId: string | null): void {
  if (!src) return;
  populateLightbox(src, cap, bgDark, studyId);
  if (!lightboxDialog.open) lightboxDialog.showModal();
}

function bindZoomTriggers(scope: ParentNode): void {
  scope.querySelectorAll<HTMLElement>('[data-zoom-src]').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(
        el.dataset.zoomSrc || '',
        el.dataset.zoomCap || '',
        el.dataset.zoomBg === 'dark',
        el.dataset.zoomStudy || null
      );
    });
  });
}

function bindFigSwitch(scope: ParentNode): void {
  scope.querySelectorAll<HTMLButtonElement>('[data-fig-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.figMode === 'secondary';
      if (next !== showSecondary) {
        showSecondary = next;
        updateStudyPane();
      }
    });
  });
}

function updateStudyPane(): void {
  if (desktopMq.matches) {
    const canvas = document.querySelector<HTMLElement>('#desk-study-canvas');
    if (canvas) {
      canvas.innerHTML = renderDesktopStudyCanvas(lang, activeStudyId, showSecondary, esc);
      bindFigSwitch(canvas);
      bindZoomTriggers(canvas);
    }
    document.querySelectorAll<HTMLButtonElement>('[data-study-tab]').forEach((btn) => {
      const active = btn.dataset.studyTab === activeStudyId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  } else {
    const body = document.querySelector<HTMLElement>('#mob-study-body');
    if (body) {
      body.innerHTML = renderMobileStudyBody(lang, activeStudyId, showSecondary, esc);
      bindFigSwitch(body);
      bindZoomTriggers(body);
    }
    const idx = Math.max(0, RESEARCH.findIndex((r) => r.id === activeStudyId));
    const ctr = document.querySelector<HTMLElement>('#mob-study-counter');
    if (ctr) ctr.textContent = `${idx + 1} / ${RESEARCH.length}`;
    document.querySelectorAll<HTMLButtonElement>('[data-study-tab]').forEach((btn) => {
      const active = btn.dataset.studyTab === activeStudyId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
      if (active) btn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    });
  }
}

function updateDesktopSystemPane(): void {
  const inspector = document.querySelector<HTMLElement>('#desk-sys-inspector');
  if (inspector) {
    inspector.innerHTML = renderDesktopSystemInspector(lang, activeSystemId, esc);
    bindZoomTriggers(inspector);
  }
  document.querySelectorAll<HTMLButtonElement>('[data-sys-select]').forEach((btn) => {
    const active = btn.dataset.sysSelect === activeSystemId;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

function updateMobileSystemsPane(): void {
  const list = document.querySelector<HTMLElement>('#mob-sys-list');
  if (!list) return;
  list.innerHTML = renderMobileSystemsList(lang, mobileOpenSystemId, esc);
  bindMobileSystemTriggers(list);
  bindZoomTriggers(list);
}

function bindMobileSystemTriggers(scope: ParentNode): void {
  scope.querySelectorAll<HTMLButtonElement>('[data-mob-sys]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.mobSys || null;
      mobileOpenSystemId = mobileOpenSystemId === id ? null : id;
      updateMobileSystemsPane();
    });
  });
}

function setupScrollSpy(): void {
  scrollObserver?.disconnect();
  scrollObserver = null;
  if (!desktopMq.matches) return;

  const sections = ['overview', 'research', 'systems', 'experience', 'contact']
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => Boolean(el));

  if (!sections.length) return;
  scrollObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (!visible.length) return;
      const activeId = visible[0].target.id;
      document.querySelectorAll<HTMLAnchorElement>('[data-nav-sec]').forEach((link) => {
        if (link.dataset.navSec === activeId) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    },
    { rootMargin: '-12% 0px -65% 0px', threshold: 0 }
  );
  sections.forEach((sec) => scrollObserver!.observe(sec));
}

function render(): void {
  const renderedTheme = getRenderedTheme();
  document.documentElement.lang = lang;

  app.innerHTML = desktopMq.matches
    ? renderDesktop({ lang, renderedTheme, activeStudyId, showSecondary, activeSystemId, esc })
    : renderMobile({ lang, renderedTheme, mobileTab, activeStudyId, showSecondary, mobileOpenSystemId, esc });

  bindEvents();
  setupScrollSpy();
}

function bindEvents(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next: Lang = btn.dataset.lang === 'id' ? 'id' : 'en';
      if (next === lang) return;
      lang = next;
      try {
        localStorage.setItem('nizar_lang', lang);
      } catch {
        // ignore
      }
      render();
    });
  });

  document.querySelector<HTMLButtonElement>('#theme-toggle')?.addEventListener('click', toggleColorScheme);

  const studyTabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-study-tab]'));
  studyTabs.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const nextId = btn.dataset.studyTab || 'm1-cap';
      if (nextId === activeStudyId) return;
      activeStudyId = nextId;
      showSecondary = false;
      updateStudyPane();
    });

    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') {
        return;
      }
      e.preventDefault();
      const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1;
      const nextBtn = studyTabs[(idx + step + studyTabs.length) % studyTabs.length];
      if (!nextBtn) return;
      activeStudyId = nextBtn.dataset.studyTab || 'm1-cap';
      showSecondary = false;
      updateStudyPane();
      nextBtn.focus();
    });
  });

  bindFigSwitch(app);

  document.querySelectorAll<HTMLButtonElement>('[data-sys-select]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextId = btn.dataset.sysSelect || 'civicmetric';
      if (nextId === activeSystemId) return;
      activeSystemId = nextId;
      updateDesktopSystemPane();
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

  bindMobileSystemTriggers(app);
  bindZoomTriggers(app);
}

desktopMq.addEventListener('change', () => render());
darkMq.addEventListener('change', () => syncThemeToggleLabel());
window.addEventListener('storage', (e) => {
  if (e.key === 'color-scheme') {
    const meta = getSchemeMeta();
    if (meta) meta.content = getStoredScheme() ?? 'light dark';
    syncThemeToggleLabel();
  }
});

render();

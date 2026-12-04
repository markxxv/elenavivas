import PhotoSwipe, { type SlideData } from 'photoswipe';

const icon = (d: string) => `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
// Lucide paths
const X = icon('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>');
const L = icon('<path d="m15 18-6-6 6-6"/>');
const R = icon('<path d="m9 18 6-6-6-6"/>');
const Z = icon('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/>');

let current: PhotoSwipe | undefined;

function open(trigger: HTMLElement) {
  const es = document.documentElement.lang === 'es';
  const gallery = trigger.closest('.gallery') ?? document.body;
  const items = [...gallery.querySelectorAll<HTMLElement>('.zoom[data-src]')].filter((el) => !el.closest('[hidden]'));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const many = items.length > 1;
  const data: SlideData[] = items.map((el) => ({
    src: el.dataset.src, width: Number(el.dataset.w), height: Number(el.dataset.h),
    msrc: el.querySelector('img')?.currentSrc || el.dataset.thumb,
    alt: el.querySelector('img')?.alt, element: el,
  }));

  const pswp = new PhotoSwipe({
    dataSource: data,
    index: items.indexOf(trigger),
    bgOpacity: 1,
    showHideAnimationType: calm ? 'fade' : 'zoom',
    showAnimationDuration: 480,
    hideAnimationDuration: 380,
    easing: 'cubic-bezier(.22,1,.36,1)',
    wheelToZoom: true,
    closeSVG: X, arrowPrevSVG: L, arrowNextSVG: R, zoomSVG: Z,
    closeTitle: es ? 'Cerrar' : 'Close',
    arrowPrevTitle: es ? 'Anterior' : 'Previous',
    arrowNextTitle: es ? 'Siguiente' : 'Next',
    zoomTitle: 'Zoom',
    paddingFn: (v) => {
      const small = v.x < 700;
      return { top: small ? 76 : 88, bottom: (many ? (small ? 84 : 104) : 12) + 76, left: small ? 12 : 96, right: small ? 12 : 96 };
    },
  });
  pswp.addFilter('thumbEl', (el, d) => (d.element as HTMLElement | undefined)?.querySelector('img') ?? el!);

  pswp.on('uiRegister', () => {
    pswp.ui!.registerElement({
      name: 'caption', order: 9, isButton: false, appendTo: 'root',
      onInit: (el) => {
        pswp.on('change', () => {
          const a = pswp.currSlide?.data.element as HTMLElement | undefined;
          if (!a) return;
          const text = document.createElement('span');
          const title = document.createElement('strong');
          const meta = document.createElement('small');
          title.textContent = a.dataset.title ?? '';
          meta.textContent = a.dataset.meta ?? '';
          text.append(title, meta);
          el.replaceChildren(text);
          const href = a.dataset.href;
          if (href) {
            const link = document.createElement('button');
            link.type = 'button';
            link.innerHTML = `${es ? 'Ver ficha' : 'Details'} ${R}`;
            link.onclick = () => { location.assign(href); };
            el.append(link);
          }
        });
      },
    });
    if (!many) return;
    pswp.ui!.registerElement({
      name: 'thumbs', order: 10, isButton: false, appendTo: 'root',
      onInit: (el) => {
        const track = document.createElement('div');
        const buttons = items.map((item, i) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', item.dataset.title ?? String(i + 1));
          const img = new Image();
          img.loading = 'lazy';
          img.decoding = 'async';
          img.alt = '';
          img.src = item.dataset.thumb!;
          b.append(img);
          b.onclick = () => pswp.goTo(i);
          return b;
        });
        track.append(...buttons);
        el.append(track);
        el.addEventListener('wheel', (e) => {
          e.stopPropagation();
          e.preventDefault();
          track.scrollLeft += e.deltaX + e.deltaY;
        }, { passive: false });
        let first = true;
        const sync = () => {
          buttons.forEach((b, i) => b.setAttribute('aria-current', String(i === pswp.currIndex)));
          const b = buttons[pswp.currIndex];
          track.scrollTo({ left: b.offsetLeft - (track.clientWidth - b.offsetWidth) / 2, behavior: first || calm ? 'auto' : 'smooth' });
          first = false;
        };
        pswp.on('change', () => requestAnimationFrame(sync));
      },
    });
  });
  pswp.on('destroy', () => { if (current === pswp) current = undefined; });
  current = pswp;
  pswp.init();
}

function applyFilter(f: string) {
  document.querySelectorAll<HTMLElement>('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === f)));
  document.querySelectorAll<HTMLElement>('.card[data-category]').forEach((c) => (c.hidden = f !== 'all' && c.dataset.category !== f));
}

// Delegated: works as soon as the script runs, without waiting for images.
document.addEventListener('click', (e) => {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const target = e.target as Element;
  const zoom = target.closest<HTMLElement>('.zoom[data-src]');
  if (zoom) {
    e.preventDefault();
    if (!current) open(zoom);
    return;
  }
  const button = target.closest<HTMLElement>('[data-filter]');
  if (button) {
    const f = button.dataset.filter!;
    history.replaceState(history.state, '', f === 'all' ? location.pathname : `#${f}`);
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(() => applyFilter(f));
    else applyFilter(f);
  }
}, true);

function fromHash() {
  const f = location.hash.slice(1);
  if (f && document.querySelector(`[data-filter="${CSS.escape(f)}"]`)) applyFilter(f);
}
fromHash();
addEventListener('hashchange', fromHash);

// Gentle depth in the home hero.
const layers = [...document.querySelectorAll<HTMLElement>('.layer[data-depth]')];
if (layers.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  layers.forEach((l) => l.style.setProperty('--d', l.dataset.depth!));
  let queued = false;
  addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      document.documentElement.style.setProperty('--scroll', `${Math.min(scrollY, innerHeight)}px`);
    });
  }, { passive: true });
}

// Close the full-screen menu when leaving the page or switching to the desktop layout.
const sheet = document.getElementById('menu');
const closeMenu = () => sheet?.matches(':popover-open') && sheet.hidePopover();
addEventListener('pagehide', closeMenu);
matchMedia('(min-width: 701px)').addEventListener('change', closeMenu);

import PhotoSwipeLightbox from 'photoswipe/lightbox';
import 'photoswipe/style.css';

const icon = (d: string) => `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
// Lucide paths
const X = icon('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>');
const L = icon('<path d="m15 18-6-6 6-6"/>');
const R = icon('<path d="m9 18 6-6-6-6"/>');
const Z = icon('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/>');

let boxes: PhotoSwipeLightbox[] = [];

function lightbox(gallery: HTMLElement) {
  const es = document.documentElement.lang === 'es';
  const box = new PhotoSwipeLightbox({
    gallery,
    children: '.card:not([hidden]) a.zoom, :scope > a.zoom',
    pswpModule: () => import('photoswipe'),
    bgOpacity: 1,
    showHideAnimationType: 'zoom',
    showAnimationDuration: 480,
    hideAnimationDuration: 380,
    easing: 'cubic-bezier(.22,1,.36,1)',
    wheelToZoom: true,
    closeSVG: X, arrowPrevSVG: L, arrowNextSVG: R, zoomSVG: Z,
    closeTitle: es ? 'Cerrar' : 'Close',
    arrowPrevTitle: es ? 'Anterior' : 'Previous',
    arrowNextTitle: es ? 'Siguiente' : 'Next',
    zoomTitle: 'Zoom',
    paddingFn: (v) => (v.x < 700 ? { top: 72, bottom: 104, left: 12, right: 12 } : { top: 80, bottom: 112, left: 96, right: 96 }),
  });
  box.on('uiRegister', () => {
    box.pswp!.ui!.registerElement({
      name: 'caption', order: 9, isButton: false, appendTo: 'root',
      onInit: (el, pswp) => {
        pswp.on('change', () => {
          const a = pswp.currSlide?.data.element as HTMLElement | undefined;
          el.replaceChildren();
          if (!a) return;
          const text = document.createElement('span');
          const title = document.createElement('strong');
          const meta = document.createElement('small');
          title.textContent = a.dataset.title ?? '';
          meta.textContent = a.dataset.meta ?? '';
          text.append(title, meta);
          el.append(text);
          if (a.dataset.href) {
            const link = document.createElement('a');
            link.href = a.dataset.href;
            link.innerHTML = `${es ? 'Ver ficha' : 'Details'} ${R}`;
            link.addEventListener('click', () => pswp.destroy());
            el.append(link);
          }
        });
      },
    });
  });
  box.init();
  return box;
}

function filters() {
  const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  if (!buttons.length) return;
  const cards = [...document.querySelectorAll<HTMLElement>('.card[data-category]')];
  const apply = (f: string) => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === f)));
    cards.forEach((c) => (c.hidden = f !== 'all' && c.dataset.category !== f));
  };
  const fromHash = location.hash.slice(1);
  if (buttons.some((b) => b.dataset.filter === fromHash)) apply(fromHash);
  buttons.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.filter!;
    history.replaceState(history.state, '', f === 'all' ? location.pathname : `#${f}`);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !calm) document.startViewTransition(() => apply(f));
    else apply(f);
  }));
}

document.addEventListener('astro:page-load', () => {
  boxes = [...document.querySelectorAll<HTMLElement>('.gallery')].map(lightbox);
  filters();
});
document.addEventListener('astro:before-swap', () => {
  boxes.forEach((b) => { b.pswp?.destroy(); b.destroy(); });
});

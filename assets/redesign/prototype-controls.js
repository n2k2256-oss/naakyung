function closePrototypeMenu(detail) {
  const toggle = detail.querySelector('.prototype-menu-toggle');
  const menu = detail.querySelector('.prototype-menu');
  if (toggle && menu) { toggle.setAttribute('aria-expanded', 'false'); menu.hidden = true; }
}
function loadPrototypeNode(detail, node) {
  const frame = detail.querySelector('.live-case-study');
  const url = new URL(frame.dataset.src);
  url.searchParams.set('node-id', node);
  url.searchParams.set('starting-point-node-id', node.replace('-', ':'));
  frame.src = url.href;
  detail.querySelectorAll('[data-prototype-node]').forEach(button => {
    if (button.dataset.prototypeNode === node) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  closePrototypeMenu(detail);
}
document.querySelectorAll('.prototype-menu-toggle').forEach(toggle => {
  toggle.addEventListener('click', () => {
    const detail = toggle.closest('.detail');
    const menu = detail.querySelector('.prototype-menu');
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open)); menu.hidden = !open;
  });
});
document.querySelectorAll('[data-prototype-node]').forEach(button => {
  button.addEventListener('click', () => loadPrototypeNode(button.closest('.detail'), button.dataset.prototypeNode));
});
document.querySelectorAll('.prototype-top').forEach(button => {
  button.addEventListener('click', () => {
    const detail = button.closest('.detail');
    const localFrame=detail.querySelector('iframe');
    if(new URL(localFrame.dataset.src,location.href).origin===location.origin){localFrame.contentWindow.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return;}
    const node = new URL(localFrame.dataset.src).searchParams.get('node-id');
    loadPrototypeNode(detail, node);
  });
});
document.addEventListener('click', event => {
  document.querySelectorAll('.detail-prototype.open').forEach(detail => {
    if (!event.target.closest('.prototype-menu, .prototype-menu-toggle')) closePrototypeMenu(detail);
  });
});
document.addEventListener('keydown', event => {
  const detail = document.querySelector('.detail-prototype.open');
  const toggle = detail && detail.querySelector('.prototype-menu-toggle[aria-expanded="true"]');
  if (event.key === 'Escape' && toggle) {
    event.stopImmediatePropagation(); closePrototypeMenu(detail); toggle.focus();
  }
});

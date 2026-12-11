const clock = document.querySelector('.divider .clock');
if (clock) {
  // Carry the switch's viewport position across the two static pages, including file previews.
  const position = /^#clock-top=(-?\d+)$/.exec(location.hash);
  if (position) {
    function alignSwitch() {
      const target = scrollY + clock.getBoundingClientRect().top - Number(position[1]);
      if (target > document.documentElement.scrollHeight - innerHeight) {
        document.body.style.minHeight = `calc(100dvh + ${Math.ceil(target)}px)`;
      }
      window.scrollTo({ top: target, behavior: 'instant' });
    }
    alignSwitch();
    // Recheck once the heading font has reached its final metrics.
    document.fonts.ready.then(alignSwitch);
    history.replaceState(history.state, '', location.pathname + location.search);
    clock.querySelector('[aria-current]').focus({ preventScroll: true });
    clock.classList.add('switching');
  }

  clock.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.hasAttribute('aria-current')) return;
    const destination = new URL(link.href);
    destination.hash = 'clock-top=' + Math.round(clock.getBoundingClientRect().top);
    location.assign(destination);
  });
}

const printButton = document.querySelector('#print');
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener('click', () => window.print());
}

const dialog = document.querySelector('dialog');
if (dialog?.showModal) {
  const photos = [...document.querySelectorAll('.gallery a')];
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('#caption');
  const [previous, next] = dialog.querySelectorAll('.controls button');
  let index = 0;

  function show(position) {
    index = (position + photos.length) % photos.length;
    const photo = photos[index];
    image.src = photo.href;
    image.alt = photo.querySelector('img').alt;
    caption.textContent = photo.textContent;
  }

  photos.forEach((photo, i) => {
    photo.setAttribute('aria-haspopup', 'dialog');
    photo.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(i);
      dialog.showModal();
    });
  });
  previous.onclick = () => show(index - 1);
  next.onclick = () => show(index + 1);
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

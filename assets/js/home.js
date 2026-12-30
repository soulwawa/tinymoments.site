(() => {
  const preview = document.querySelector('.preview');
  const screens = preview.querySelector('.screens');
  const choices = preview.querySelector('.choices');
  const buttons = Array.from(choices.querySelectorAll('button'));
  const previous = preview.querySelector('.prev');
  const next = preview.querySelector('.next');
  let current = 0;
  let width = screens.clientWidth;

  function select(index) {
    const position = (index + buttons.length) % buttons.length;
    screens.scrollTo({ left: position * screens.clientWidth });
  }

  function sync() {
    if (screens.clientWidth !== width) return;
    const index = Math.round(screens.scrollLeft / width);
    if (index === current || !buttons[index]) return;
    current = index;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  }

  // 회전하거나 창 크기가 바뀌어도 보던 카드의 시작점에 맞춘다.
  new ResizeObserver(() => {
    if (width === screens.clientWidth) return;
    width = screens.clientWidth;
    screens.scrollTo({ left: current * width, behavior: 'instant' });
  }).observe(screens);
  screens.addEventListener('scroll', sync, { passive: true });
  screens.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    select(current + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  previous.addEventListener('click', () => select(current - 1));
  next.addEventListener('click', () => select(current + 1));
  buttons.forEach((button, i) => button.addEventListener('click', () => select(i)));
  previous.hidden = next.hidden = choices.hidden = false;
  sync();
})();

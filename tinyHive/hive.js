const trailer = document.querySelector('dialog');
const movie = trailer.querySelector('video');
const watch = document.querySelector('#watch');

if (typeof trailer.showModal === 'function') {
  watch.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    trailer.showModal();
    if (!movie.src) movie.src = watch.href;
    movie.play().catch(() => {
      // If autoplay is blocked, the native controls are still available.
      if (movie.error && trailer.open) location.href = watch.href;
    });
  });
  trailer.addEventListener('click', event => {
    if (event.target === trailer) trailer.close();
  });
  trailer.addEventListener('close', () => {
    movie.pause();
    movie.currentTime = 0;
    watch.focus({preventScroll: true});
  });
}

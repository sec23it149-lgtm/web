
document.querySelector('.hero').addEventListener('dblclick', () => {
  document.querySelectorAll('.floater, .swatch.animate, .btn-anim').forEach(el => {
    const state = getComputedStyle(el).animationPlayState;
    el.style.animationPlayState = (state === 'paused') ? 'running' : 'paused';
  });
});

// Show focus outlines only when using keyboard
window.addEventListener('keydown', e => {
  if (e.key === 'Tab') document.body.classList.add('show-focus');
});

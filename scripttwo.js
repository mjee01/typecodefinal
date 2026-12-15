document.querySelectorAll('.box').forEach(box => {
  box.addEventListener('mouseenter', () => {
    box.classList.add('is-stitched');
  }, { once: true }); 
});
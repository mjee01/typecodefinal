
const color1 = document.querySelectorAll('.color1');
const color2 = document.querySelectorAll('.color2');

color1.forEach((box) => {
  box.addEventListener('click', () => {
    
    const p = box.querySelector('p');
    if (p) {
      p.style.opacity = '1';
    }
    color1.forEach((el) => el.classList.toggle('change'));
    color2.forEach((el) => el.classList.toggle('change'));

  });
});


color2.forEach((box) => {
  box.addEventListener('click', () => {
   
    const p = box.querySelector('p');
    if (p) {
      p.style.opacity = '1';
    }
     color1.forEach((el) => el.classList.toggle('change'));
    color2.forEach((el) => el.classList.toggle('change'));
  });
  
});


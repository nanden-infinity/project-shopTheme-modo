export function toggleAside(app) {
  const asideElement = document.querySelector(`.${app}`);
  const buttonToggle = asideElement.querySelector('[data-toggle]');
  const toggle = function () {
    console.log(asideElement);
    // asideElement.classList.replace('grid-main', 'grid-main-menu');
    // const isContain = asideElement.classList.contains('grid-main-menu');
    // asideElement.classList.toggle('grid-main', isContain);
  };
  buttonToggle.addEventListener('click', toggle);
}

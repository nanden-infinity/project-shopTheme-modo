import Modal, { closeModal } from './modal.js';

export default function Card(children) {
  // console.log(children);
  // Creating HTMLElement PEND
  const cardFigure = document.createElement('figure');

  cardFigure.innerHTML = `
  <section class="card container">
    <div class="card-box">
      <div class="card-header">
        <h1>Header</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quasi ut modi doloribus vitae maxime porro harum fugiat nam expedita voluptas.</p>
      </div>
     <div class="card-body ">
       <h1>Figuire Content</h1>
       <button class="btn btn-comprar">Comprar</button>
      </div>
    </div>
    <div class="card-box">
      <div class="card-header">
        <h1>Header</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quasi ut modi doloribus vitae maxime porro harum fugiat nam expedita voluptas.</p>
      </div>
     <div class="card-body">
       <h1>Figuire Content</h1>
       <button class="btn btn-comprar">Comprar</button>
      </div>
    </div>
    <div class="card-box">
      <div class="card-header">
        <h1>Header</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quasi ut modi doloribus vitae maxime porro harum fugiat nam expedita voluptas.</p>
      </div>
     <div class="card-body">
       <h1>Figuire Content</h1>
       <button class="btn btn-comprar">Comprar</button>
      </div>
    </div>
    <div class="card-box">
      <div class="card-header">
        <h1>Header</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quasi ut modi doloribus vitae maxime porro harum fugiat nam expedita voluptas.</p>
      </div>
     <div class="card-body">
       <h1>Figuire Content</h1>
       <button class="btn btn-comprar">Comprar</button>
      </div>
    </div>
  </section>
  `;
  return cardFigure;
}

const initApp = function () {
  const footer = document.querySelector('footer');
  const buttons = [...document.querySelectorAll('.btn-comprar')];
  // Associar eventos
  // buttons.forEach((button) => {
  //   button.addEventListener("click", myclick);
  // });
  // const ver = (n) => n !== -1 && n - 1;
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', async ({ target }) => {
      const modal = document.body.querySelector('.modal-container');
      myclick(target);
      modal?.remove();
    });
  }
  let show = false;
  function myclick(target) {
    // footer.nextElementSibling?.innerHTML = "";
    // footer.insertAdjacentElement("afterend", Modal(false));
    // show = footer.nextElementSibling.classList.contains("hidden");
    // console.log(show);
    // Modal(true);
    target.classList.toggle('active-modal');

    show = target.classList.contains('active-modal');
    if (show) {
      // footer.insertAdjacentElement("afterend", Modal(show));
      buttons.forEach(btn => btn.classList.toggle('active-modal'));
      // buttons.forEach((btn) => btn.removeEventListener("clcik", myclick));
      Modal(show);
      closeModal();
    } else {
      //   // footer.insertAdjacentElement("afterend", Modal(show));
      Modal();
      // buttons.forEach((btn) => (btn.disabled = false));
      // buttons.forEach((btn) => btn.classList.toggle("active-modal"));
    }
  }
};
document.addEventListener('readystatechange', initApp);

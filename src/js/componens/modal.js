import App from '../app.js';

export default function Modal(classes = false) {
  const modal = document.createElement('div');
  const isvisible = classes ? 'visible' : 'hidden';
  console.log(`modal-${isvisible}`);
  //   modal.classList.add("modal");
  modal.classList.add(isvisible);
  //   modal.innerHTML = `
  //   <div class="modal-container ">
  //   <h1>Modal Aberto</h1>
  //   <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Iure, veniam quia. Laudantium minus, distinctio ex qui cumque illum dicta iusto ipsum recusandae nobis sequi autem consequatur! Accusamus, saepe quos dolorum expedita dolor error unde atque, officia totam necessitatibus vitae ipsam?</p>
  //   ${classes ? `<button class="btn close-modal">Close</button>` : ""}
  //   </div>
  //   `;
  const eleModal = classes
    ? (modal.innerHTML = `
    <div class="modal-container ${isvisible}">

    <h1>Modal Aberto</h1>
    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Iure, veniam quia. Laudantium minus, distinctio ex qui cumque illum dicta iusto ipsum recusandae nobis sequi autem consequatur! Accusamus, saepe quos dolorum expedita dolor error unde atque, officia totam necessitatibus vitae ipsam?</p>
    ${classes ? `<button class="btn closeModal">&times;</button>` : ''}

    </div>
    `)
    : (modal.innerHTML = ``);
  const parentEl = document.getElementById('app');

  return parentEl.insertAdjacentHTML('afterend', eleModal);
  //   if (!classes) return "";
  //   return parentEl.insertAdjacentHTML("afterend", modal);
}
export function closeModal() {
  // modal.classList.add("hidden");
  const [btnCloseModal] = document
    .querySelector('.modal-container')
    .getElementsByTagName('button');

  btnCloseModal.addEventListener('click', function (e) {
    console.log(this.parentElement.remove());
  });
}

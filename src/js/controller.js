import { toggleAside } from './allFunction/asideFun.js';
import FormAddTarefa from './componens/formAddTarefa.js';

export class Controller {
  #isHidden;
  constructor() {
    this.app = new FormAddTarefa();
  }

  openModalController(btnOpenModal) {
    btnOpenModal.classList.toggle('close');
    btnOpenModal.classList.add('open');
    const el = document.querySelector('main');
    const banner = el.querySelector('.banner');
    const isHidden = btnOpenModal.classList.toggle('hidden');
    btnOpenModal.classList.toggle('active', !isHidden);
    this.app.render(isHidden);
    if (isHidden) {
      this.app.handlerEventSubmit(this.addItemFormControler);
      this.#isHidden = isHidden;
    }
  }
  estado(isHidden = false) {
    return isHidden;
  }
  addItemFormControler(form) {
    // const appFOrm = new FormAddTarefa()
    const element = new FormData(form);
    const textInput = element.get('tarefa');
    const isHidden = form.classList.contains('visibile');

    const modal = document.querySelector('.container-modal');
    const overlay = document.querySelector('.overlay');
    const closeModal = e => {
      const istr = e.target === e.currentTarget;
      overlay.classList.toggle('hidden', istr);
      modal.classList.toggle('hidden', istr);
      const app = new FormAddTarefa();
      app.render();
    };

    const listaItems = document.querySelector('.list-items--tarefas');
    const list = document.createElement('li');
    list.classList.add('list-item');
    list.innerHTML = `  
        <input type="checkbox" name="" id="">
        <div class="box-text-label">
        <h4 class="text-label">${textInput}</h4>
        <p>Estúdio</p>
        </div>
        <p class="prioridade danger">
        
        Prioridade
        </p>
        <small data-time="times" class="yesterday" >yesterday</small>`;
    if (textInput.trim()) {
      console.log(textInput);
      listaItems.append(list);
      form.classList.toggle('hidden', isHidden);
      overlay.classList.add('hidden');
      modal.classList.add('hidden');
      console.log(overlay);
      console.log(modal);
      const app = new FormAddTarefa();
      app.render();
    } else {
      modal.addEventListener('click', closeModal);
      overlay.addEventListener('click', closeModal);
    }
  }
  handlerEvent() {
    this.app.openModal(this.openModalController.bind(this));
    // this.app.handlerEventSubmit(this.addItemFormControler.bind(this));
  }
  // PEND
  initBind() {
    this.openModalController = this.openModalController.bind(this);
    this.handlerEventSubmit = this.handlerEventSubmit.bind(this);
    console.log(this, 'Old');
  }
  static init() {
    const inicio = new Controller(this);
    // inicio.initBind();
    toggleAside('grid-main');
    inicio.handlerEvent();
    function obs() {
      const observer = new ResizeObserver(([entry]) => {
        const width = Math.floor(entry.contentRect.width);

        aside.classList.toggle('small', width <= 400);

        console.log('Largura do aside:', width);
      });
      const aside = document.querySelector('main');
      observer.observe(aside);
    }
    obs();
    window.addEventListener('resize', obs);
  }
}
const app = Controller;

document.addEventListener('readystatechange', app.init);

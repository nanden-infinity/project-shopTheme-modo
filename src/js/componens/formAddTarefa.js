// import '../../css/aside/aside_style.css';
import darkLogo from '../../images/dark-logo.svg';
import lightLogo from '../../images/light-logo.svg';
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
const changeTemas = event => thema(event.matches);
(() => prefersDarkScheme.addEventListener('change', changeTemas))();
let iome;
function thema(tema) {
  iome = tema ? darkLogo : lightLogo;
}

// const tema = ;
const icon = localStorage.getItem('theme') === 'dark' ? darkLogo : lightLogo;
export default class FormAddTarefa {
  #parentElement;
  #btnOpenModalAddTarefa = document.querySelector(' .btn-add_tarefa');
  #form;
  _inicio = 0;
  openModal(handler) {
    console.log(this.#btnOpenModalAddTarefa);
    this.#btnOpenModalAddTarefa?.addEventListener('click', ({ target }) => {
      if (!target) return;
      target.classList.toggle('open');
      handler(target);
    });
  }
  render(isHidden = false) {
    const isVisibile = !isHidden ? 'hidden' : 'visibile';
    this.#parentElement = document.querySelector('aside');
    // this.#parentElement.innerHTML = "";
    if (isHidden) {
      this.#parentElement.innerHTML = `
     <div class="aside-container area">
      <div class="logo flex justify-between gap-4">
      <a class="link-logo link flex gap-4" href="/">
         <img src="${lightLogo}" alt="light-logo" class="light-logo">
         <img src="${darkLogo}" alt="darkLogo" class="dark-logo">
          <h2 class="title-ritmo">ritmo dia.</h2>
         </a>
          <button class="ml-auto" arial-label="menu" data-toggle></button>
      </div> 
        <div class="espaco-pessoal">
            <h4 class="area-title title-espaco_pessoal">Espaço Pessoal</h4>
          <nav class="navigation-espaco_pessoal">
            <ul class="listItems-espaco_pessoal">
              <li class="item-espaco_pessoal active"><span><i class="hgi hgi-stroke hgi-rounded hgi-calendar-01"></i></span>Hoje <small>6</small></li>
              <li class="item-espaco_pessoal"><span><i class="hgi hgi-stroke hgi-rounded hgi-inbox-check"></i></span>Caixa de entrada <small>3</small></li>
              <li class="item-espaco_pessoal"><span><i class="hgi hgi-stroke hgi-rounded hgi-folder-heart"></i></span>Projetos</li>
            </ul>
          </nav>
        </div>

        <div classs="meus-projectos">  
          <h4 class="area-title mb-4 title-meus_projectos">MEUS PROJETOS</h4>
          <ul class="list-projectos">
            <li class="flex items-center" data-tarefas="estudio">Estúdio</li>
            <li class="flex items-center" data-tarefas="pessoal">Pessoal</li>
            <li class="flex items-center" data-tarefas="rotina">Rotina</li>
          </ul>
        </div>


    
    </div>
      <div class="box-seu_espaco_pessoal">
        <button class="btn btn-espaco_pessoal">Seu espaço pessoal</button>
      </div>
  `;
    } else {
      this.#parentElement.innerHTML = `
      <div class="aside-container area">
      <div class="logo flex justify-between gap-4">
      <a class="link-logo link flex gap-4" href="/">
         <img src="${lightLogo}" alt="light-logo" class="light-logo">
         <img src="${darkLogo}" alt="darkLogo" class="dark-logo">
          <h2 class="title-ritmo">ritmo.</h2>
         </a>
          <button class="ml-auto" arial-label="menu" data-toggle></button>
      </div> 
        <div class="espaco-pessoal">
            <h4 class="area-title title-espaco_pessoal">Espaço Pessoal</h4>
          <nav class="navigation-espaco_pessoal">
            <ul class="listItems-espaco_pessoal">
              <li class="item-espaco_pessoal active"><span><i class="hgi hgi-stroke hgi-rounded hgi-calendar-01"></i></span>Hoje <small>6</small></li>
              <li class="item-espaco_pessoal"><span><i class="hgi hgi-stroke hgi-rounded hgi-inbox-check"></i></span>Caixa de entrada <small>3</small></li>
              <li class="item-espaco_pessoal"><span><i class="hgi hgi-stroke hgi-rounded hgi-folder-heart"></i></span>Projetos</li>
            </ul>
          </nav>
        </div>

        <div classs="meus-projectos">  
          <h4 class="area-title mb-4 title-meus_projectos">MEUS PROJETOS</h4>
          <ul class="list-projectos">
            <li class="flex items-center" data-tarefas="estudio">Estúdio</li>
            <li class="flex items-center" data-tarefas="pessoal">Pessoal</li>
            <li class="flex items-center" data-tarefas="rotina">Rotina</li>
          </ul>
        </div>


    
    </div>
      <div class="box-seu_espaco_pessoal">
        <button class="btn btn-espaco_pessoal">Seu espaço pessoal</button>
      </div>`;
    }
  }
  genereteMarkUp() {
    console.log('markUp');
  }
  handlerEventSubmit(handle) {
    this.#form = this.#parentElement?.querySelector('.form_field');

    this.#form?.addEventListener('submit', e => {
      e.preventDefault();
      const { target } = e;
      handle(target);
      target.reset();
    });
  }
}
const rootFontSize = getComputedStyle(document.documentElement).fontSize;

console.log(rootFontSize);
console.log({
  html: getComputedStyle(document.documentElement).fontSize,
  body: getComputedStyle(document.body).fontSize,
  browser: getComputedStyle(document.querySelector('p') || document.body)
    .fontSize,
});

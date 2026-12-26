import '../../css/header/header.css';
import FormAddTarfe from '../componens/formAddTarefa.js';
import MinhasTarefas from '../componens/minhasTarefas.js';
// import { headerActiveLink } from "../componens/headerActiveClass.js";
export default function Header() {
  const header = document.createElement('header');

  header.classList.add('header');

  header.innerHTML = `
  <div class="container-header">
 <div class="header-content flex"> 
 <div class="group-label_text flex">
 <p>Meu Espaço</p>/<strong>Hoje</strong>
 </div>
 <div class="box-input_search">
 <span class="parEl-search_icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#172c24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-search">
	<path stroke="none" d="M0 0h24v24H0z" fill="none" />
	<path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
	<path d="M21 21l-6 -6" />
</svg></span>
 <input type="text"  class="search-input" placeholder="Buscar tarefas" />
 </div>
 </div> 
 <div class="container-hoje flex">
 <div class="month-title">
 <p class="label-data">TERÇA-FEIRA, 22 DE DEZEMBRO</p>
 <h2 class="title-hoje">Hoje</h2>
 <p class="label-tarefas">Você tem 5 tarefas abertas.</p>
</div>
 <div class="box-button ml-auto">
 <button class="btn btn-add_tarefa flex items-center"><span class="flex items-center"><i class="hgi hgi-stroke hgi-rounded hgi-plus"></i></span> Nova tarefa</button>
 </div>
 </div>
 <section class="banner">
 <div class="content-banner">
  <p class="label-processo_dia">PROGRESSO DO DIA</p>
  <h2 class="label-um_passo">Um passo de cada vez.</h2>
  <p class="label-comece">Comece pelo que precisa da sua atenção hoje.</p>
 </div>
 <div class="box-process_number">
 <h2 class="process_number"> 2 <small class="label-small_process_number">de 7 concluídas</small></h2>
 <div class="process_btns">
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
 </div>
 </div>
 </section>
 </div>
 

  `;

  return header;
}

// window.addEventListener("resize", function () {
//   const small = window.matchMedia("( min-width: 48rem )").matches;
//   getSmall(small);
// });

// function getSmall(phone) {
//   phone ?? window.removeEventListener("resize", () => "");
//   console.log(phone);
// }
// const prefersDarkScheme = window.matchMedia(
//   "(prefers-color-scheme: dark)",
// ).matches;
// const theme = "theme";

// localStorage.setItem(
//   "theme",
//   !prefersDarkScheme ? `light-${theme}` : `dark-${theme}`,
// );
// if (prefersDarkScheme) {
//   document.body.classList.toggle("dark-theme", prefersDarkScheme);
// } else {
//   document.body.classList.remove("dark-theme");
// }
// const themes = window.matchMedia("(prefers-color-scheme: dark)");

// themes.addEventListener("change", (event) => {
//   if (event.matches) {
//     // document.body.className = " ";
//     localStorage.setItem("theme", `dark-${theme}`);
//     document.body.classList.toggle(
//       localStorage.getItem("theme"),
//       event.matches,
//     );
//     console.log("Dark mode ativado 🌙");
//   } else {
//     // document.body.className = " ";
//     // document.body.className = "light-theme";
//     localStorage.setItem("theme", `light-${theme}`);
//     document.body.classList.toggle(
//       localStorage.getItem("theme"),
//       !event.matches,
//     );
//     console.log("Light mode ativado ☀️");
//   }
// });

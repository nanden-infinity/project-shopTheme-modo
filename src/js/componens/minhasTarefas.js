import atrasado from '../../images/icons/atrasado.svg';
import prioridade from '../../images/icons/prioridade.svg';
export default function MinhasTarefas() {
  const section = document.createElement('section');
  section.classList.add('minhas-tarefas');
  section.innerHTML = `
    <div class="content-tarefas">
        <div class="box-tarefas flex speace-between"> 
            <h2 class="title-tarefas">Minhas Tarefas</h2>
            <button class="btn btn-short_prioridades">
            <span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-filter-2">
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M4 6h16" />
            <path d="M6 12h12" />
            <path d="M9 18h6" />
            </svg>
            </span>
            Prioridades
            </button>
        </div>
        <div class="container-tarefas">
        <ul class="list-items--tarefas">
        <li class="list-item yesterday">
        <input type="checkbox" name="" id="">
        <div class="box-text-label">
        <h4 class="text-label">Confirmar a reunião de quinta</h4>
        <p>Estúdio</p>
        </div>
        <p class="prioridade danger">
        <span><img src="${atrasado}" alt="${atrasado}"></span>
        Prioridade
        </p>
        <small data-time="times" class="yesterday" >yesterday</small>
        </li>
        <li class="list-item">
        <input type="checkbox" name="" id="">
        <div class="box-text-label">
        <h4 class="text-label">Enviar o orçamento ao cliente</h4>
        <p>Estúdio</p>
        </div>
        <p class="prioridade">
        <span><img src="${prioridade}" alt="${prioridade}"></span>
        Atrasado
        </p>
        <small data-time="times" >10:20</small>
        </li>
         <li class="list-item">
        <input type="checkbox" name="" id="">
        <div class="box-text-label">
        <h4 class="text-label">Enviar o orçamento ao cliente</h4>
        <p>Estúdio</p>
        </div>
        <p class="prioridade">
        <span><img src="${prioridade}" alt="${prioridade}"></span>
        Prioridade
        </p>
        <small data-time="times" >17:45</small>
        </li>
         <li class="list-item">
        <input type="checkbox" name="" id="">
        <div class="box-text-label">
        <h4 class="text-label">Planejar as compras da semana</h4>
        <p>Rotina</p>
        </div>
        <p class="">


        </p>
        <small data-time="times" >14:43</small>
        </li>
         <li class="list-item">
        <input type="checkbox" name="" id="">
        <div class="box-text-label">
        <h4 class="text-label">Agendar o retorno do dentista</h4>
        <p>Pessoal</p>
        </div>
        <p class="">


        </p>
        <small data-time="times" >08:30</small>
        </li>
        </ul>
        </div>
    </div>
`;
  return section;
}

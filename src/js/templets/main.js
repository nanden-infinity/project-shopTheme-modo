import '../../css/main/main.css';
import '../../css/header/header.css';
import Header from './header.js';
import MinhasTarefas from '../componens/minhasTarefas.js';
export default function Main() {
  const main = document.createElement('main');
  main.classList.add('main');
  // main.appendChild(Header());

  // main.appendChild(MinhasTarefas());
  main.append(Header());
  main.append(MinhasTarefas());
  return main;
}

function formHandle() {
  const form = document.querySelector('form');
  form?.addEventListener('submit', function (e) {
    e.preventDefault();
    const result = document.querySelector('article .result :first-child');
    const targetData = new FormData(e.currentTarget);
    const inputName = targetData.get('userName');

    const [nome, apelido] = targetData.getAll('userName');
    const p = document.createElement('strong');
    p.textContent = `Nome: ${nome}  ${apelido}`;

    result.after(p);
    this.reset();
    // result.insertBefore(p, result.parentElement.firstElementChild);
  });
}

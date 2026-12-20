import "../../css/main/main.css";

export default function Main() {
  const main = document.createElement("main");

  main.classList.add("main");
  main.innerHTML = `
  <section>
  <div class="container">
  <h1 class="headring-title">Welcome to my website</h1>
  <p class="description-hero">Learning JavaScript with Webpack.</p>
  </div>
  <article class="article-form">
  <form>
        <label>Nome</label>
        <input type="text" name="userName" placeholder="type something" />
        <label>Apelido</label>
        <input type="text" name="userName" placeholder="type something" />
        <button class="btn btn-submit" type="submit">Sumbit</button>
  </form>

  <div class="result">
    <h2>Resultado</h2>
  </div>
  </article>
  </section>
  `;

  return main;
}
function formHandle() {
  const form = document.querySelector("form");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const result = document.querySelector("article .result :first-child");
    const targetData = new FormData(e.currentTarget);
    const inputName = targetData.get("userName");

    const [nome, apelido] = targetData.getAll("userName");
    const p = document.createElement("strong");
    p.textContent = `Nome: ${nome}  ${apelido}`;

    result.after(p);
    this.reset();
    // result.insertBefore(p, result.parentElement.firstElementChild);
  });
}
document.addEventListener("readystatechange", formHandle);

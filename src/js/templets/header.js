import "../../css/header/header.css";
import { headerActiveLink } from "../componens/headerActiveClass.js";
export default function Header() {
  const header = document.createElement("header");

  header.classList.add("header");

  header.innerHTML = `
  <div class="container">
  <div class="logo">
  <a href="/" class="logo">My Website</a>
  </div>
  <nav class="navigation">
  
  <ul class="navigation-list">
  <li><a href="#">Home</a></li>
  <li><a href="#about">About</a></li>
  <li><a href="#contact">Contact</a></li>
  </ul>

  <button data-menu="mobile" class="btn">
      <span class="dark"></span>
      <span class="light"></span>
  </button>
  </nav>
  </div>
  `;

  return header;
}

document.addEventListener("readystatechange", headerActiveLink);
export function getData(data) {
  console.log(data);
}

// window.addEventListener("resize", function () {
//   const small = window.matchMedia("( min-width: 768px )").matches;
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

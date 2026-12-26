import Main from './templets/main.js';
// import Footer from "./templets/footer.js";
import AsideBar from './templets/aside.js';
import { themToggle } from './componens/headerActiveClass.js';

import { Controller } from './controller.js';

// import "../css/components/classes.css";
const App = () => {
  const root = document.querySelector('#app');
  root.classList.add('grid-main');
  root.append(AsideBar(), Main());
};

export default App;
document.documentElement.className = localStorage.getItem('theme');

themToggle();

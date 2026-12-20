import Header from "./templets/header.js";
import Main from "./templets/main.js";
import Footer from "./templets/footer.js";
// import "../css/components/classes.css";
const App = () => {
  const root = document.querySelector("#app");
  root.append(Header(), Main(), Footer());
};

export default App;

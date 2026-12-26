export function headerActiveLink() {
  document.documentElement.className = localStorage.getItem('theme') || '';
  const link = document.querySelectorAll('ul.navigation-list a');
  const getAtrr = element => element.getAttribute('href');
  link.forEach(el => {
    const currentActive = localStorage.getItem('activeLink');
    currentActive === getAtrr(el) && el.classList.add('active');
    el.addEventListener('click', e => {
      if (e.target) {
        e.preventDefault();
        removeClassActive();
        handleActiveClass(e);
      }
    });
  });

  // getting Atrribute href

  function handleActiveClass({ target }) {
    const linkActive = getAtrr(target);
    target.classList.add('active');
    linkActive && localStorage.setItem('activeLink', linkActive);
  }

  function removeClassActive() {
    const linkActive = document.querySelector(' nav .active');
    linkActive?.classList.remove('active');
  }

  const initObserver = function () {
    // const header = document.querySelector(".header");
    const main = document.querySelector('.main');
    const obs = new IntersectionObserver(
      function (entreis) {
        const [entry] = entreis;
        if (!entry.isIntersecting) {
          document.body.classList.add('sticky');
        } else {
          document.body.classList.remove('sticky');
        }
      },
      {
        root: null,
        rootMargin: '-96px 0px 0px 0px',
        threshold: 0,
      },
    );
    obs.observe(main);
  };
  //   Init All functions
  initObserver();
  toggleTheme();
}

function toggleTheme() {
  const btn = document.querySelector('[data-menu]');
  btn.addEventListener('click', function ({ target }) {
    const prefersDarkScheme = window.matchMedia(
      '(prefers-color-scheme: dark)',
    ).matches;

    const tema = () => (!prefersDarkScheme ? 'dark' : 'light');
    if (target.className === 'dark') {
      document.documentElement.className = '';
      const dark = target.className;
      const darkThem = tema();
      localStorage.setItem('theme', darkThem);
      document.documentElement.classList.add(dark);
    }
    if (target.className === 'light') {
      document.documentElement.className = '';
      const ligthThem = tema();
      const ligth = target.className;
      localStorage.setItem('theme', ligthThem);
      document.documentElement.classList.add(ligth);
      console.log(ligth);
    }
  });
}
export const themToggle = function () {
  const themes = window.matchMedia('(prefers-color-scheme: dark)');

  themes.addEventListener('change', event => {
    document.documentElement.className = '';
    if (event.matches) {
      // document.body.className = " ";
      localStorage.setItem('theme', 'dark');
      document.documentElement.classList.toggle(
        localStorage.getItem('theme'),
        event.matches,
      );
      const icon = document.querySelector('.logo');
      const img = icon.querySelector('img');
      // const logo = img.getAttribute('src');
      // img.setAttribute('src', logo);
      // img.className = 'dark-logo logo-page';
      console.log(img);
    } else {
      // document.documentElement.className = "";
      // document.body.className = "light-theme";
      const icon = document.querySelector('.logo');
      const img = icon.querySelector('img');
      console.log();
      const logo = img.getAttribute('src');

      // img.className = 'light-logo logo-page';
      // console.log(img);
      localStorage.setItem('theme', 'light');
      document.documentElement.classList.toggle(
        localStorage.getItem('theme'),
        !event.matches,
      );
    }
  });
};

// PEND
function texto() {
  const button = document.querySelector('.adicionar-tarefa');
  console.log(button);
  const formBox = button?.closest('.form-box-buttons');
  console.log(formBox);
  button.addEventListener('mouseenter', function () {
    formBox.classList.add('active');
  });

  button.addEventListener('mouseleave', function () {
    formBox.classList.remove('active');
  });
}
// document.addEventListener('ratechange', texto);

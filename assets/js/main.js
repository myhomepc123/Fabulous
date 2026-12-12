const toggle = document.querySelector('.nav-toggle');
const navigation = document.querySelector('#primary-nav');

if (toggle && navigation) {
  function closeNavigation() {
    toggle.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  }

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    navigation.classList.toggle('is-open', !expanded);
  });

  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) closeNavigation();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeNavigation();
  });
}

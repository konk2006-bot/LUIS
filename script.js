const year = document.getElementById('year');
const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');
const form = document.getElementById('contactForm');

year.textContent = new Date().getFullYear();

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Άνοιγμα μενού');
  navigation.classList.remove('open');
  document.body.classList.remove('menu-open');
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Άνοιγμα μενού' : 'Κλείσιμο μενού');
  navigation.classList.toggle('open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});

document.addEventListener('click', (event) => {
  if (!navigation.classList.contains('open')) return;
  if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 16);
}, { passive: true });

window.addEventListener('resize', () => {
  if (window.innerWidth > 820) closeMenu();
});

form.addEventListener('submit', () => {
  const submitButton = form.querySelector('button[type="submit"]');
  const note = document.getElementById('formNote');
  submitButton.disabled = true;
  submitButton.textContent = 'ΑΠΟΣΤΟΛΗ...';
  note.textContent = 'Το αίτημά σας αποστέλλεται...';
});

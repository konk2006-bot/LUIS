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

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 16);
}, { passive: true });

window.addEventListener('resize', () => {
  if (window.innerWidth > 820) closeMenu();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const service = document.getElementById('service').value;
  const message = document.getElementById('message').value.trim();
  const subject = encodeURIComponent(`Νέο αίτημα ιστοσελίδας από ${name}`);
  const body = encodeURIComponent(`Ονοματεπώνυμο: ${name}\nΤηλέφωνο: ${phone || 'Δεν συμπληρώθηκε'}\nEmail: ${email}\nΥπηρεσία: ${service}\n\nΠεριγραφή:\n${message}`);
  window.location.href = `mailto:hello@isipisi.com?subject=${subject}&body=${body}`;
});

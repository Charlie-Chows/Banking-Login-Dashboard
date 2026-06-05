let selectedRole = 'customer';

const customSelect = document.getElementById('roleSelect');
const selected = customSelect.querySelector('.selected');
const options = customSelect.querySelector('.options');

selected.addEventListener('click', () => {
  customSelect.classList.toggle('open');
  options.classList.toggle('active');
});

document.querySelectorAll('.options div').forEach(option => {
  option.addEventListener('click', () => {
    selected.textContent = option.textContent;
    selectedRole = option.dataset.value;

    customSelect.classList.remove('open');
    options.classList.remove('active');
  });
});

document.addEventListener('click', e => {
  if (!customSelect.contains(e.target)) {
    customSelect.classList.remove('open');
    options.classList.remove('active');
  }
});

document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();

  const role = selectedRole;
  const email = document.getElementById('emailInput').value.trim();

  let userName = 'User';

  if (email.includes('@')) {
    userName = email.split('@')[0];
  } else if (email.length > 0) {
    userName = email;
  }

  sessionStorage.setItem('userRole', role);
  sessionStorage.setItem('userName', userName);

  if (role === 'admin') {
    window.location.href = 'admin.html';
  } else {
    window.location.href = 'customer.html';
  }
});

document.getElementById('googleBtn').addEventListener('click', () => {
  window.location.href = '404.html';
});

document.getElementById('facebookBtn').addEventListener('click', () => {
  window.location.href = '404.html';
});
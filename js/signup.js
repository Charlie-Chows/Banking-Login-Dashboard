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

document.getElementById('signupForm').addEventListener('submit', e => {
  e.preventDefault();

  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;

  if (password !== confirmPassword) {
    alert('Passwords do not match');
    return;
  }

  sessionStorage.setItem('signupRole', selectedRole);
  sessionStorage.setItem('signupEmail', email);

  window.location.href = 'index.html';
});
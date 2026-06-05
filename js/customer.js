const role = sessionStorage.getItem('userRole');
const userName = sessionStorage.getItem('userName');
if (!role || role !== 'customer') {
  window.location.href = 'login.html';
}
const nameSpan = document.getElementById('customerNameDisplay');
if (nameSpan && userName) {
  nameSpan.textContent = userName;
} else {
  nameSpan.textContent = 'Customer';
}

document.getElementById('customerLogoutBtn').addEventListener('click', () => {
  sessionStorage.clear();
  window.location.href = 'login.html';
});

// Hamburger menu with icon toggle
const hamburger = document.getElementById('hamburgerBtn');
const sidebar = document.getElementById('sidebar');
const icon = hamburger ? hamburger.querySelector('i') : null;

if (hamburger && sidebar) {
  hamburger.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    if (sidebar.classList.contains('open')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    } else {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  });

  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
      if (!sidebar.contains(e.target) && !hamburger.contains(e.target) && sidebar.classList.contains('open')) {
        sidebar.classList.remove('open');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    }
  });
}
const role = sessionStorage.getItem('userRole');
const userName = sessionStorage.getItem('userName');
if (!role || role !== 'admin') {
  window.location.href = 'login.html';
}
const nameSpan = document.getElementById('adminNameDisplay');
if (nameSpan && userName) {
  nameSpan.textContent = userName;
} else {
  nameSpan.textContent = 'Admin';
}

document.getElementById('adminLogoutBtn').addEventListener('click', () => {
  sessionStorage.clear();
  window.location.href = 'login.html';
});

// Donut (Pie) Chart
const ctxDonut = document.getElementById('donutChart').getContext('2d');
new Chart(ctxDonut, {
  type: 'doughnut',
  data: {
    labels: ['Retail Loans', 'Mortgages', 'Business Loans', 'Personal Loans'],
    datasets: [{
      data: [42, 28, 18, 12],
      backgroundColor: ['#1e3c72', '#2b4c7c', '#3b6a9e', '#5c8fc7'],
      borderWidth: 0,
      hoverOffset: 8
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: { position: 'bottom', labels: { font: { size: 12 } } }
    }
  }
});

// Bar Chart
const ctxBar = document.getElementById('barChart').getContext('2d');
new Chart(ctxBar, {
  type: 'bar',
  data: {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    datasets: [{
      label: 'Loan Disbursements ($M)',
      data: [2.4, 3.1, 3.8, 4.2],
      backgroundColor: '#2b4c7c',
      borderRadius: 10,
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: { position: 'top' }
    }
  }
});

// ... (previous role check & logout code remains same)

// Hamburger menu with icon toggle
const hamburger = document.getElementById('hamburgerBtn');
const sidebar = document.getElementById('sidebar');
const icon = hamburger ? hamburger.querySelector('i') : null;

if (hamburger && sidebar) {
  hamburger.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    // Toggle icon between bars and X
    if (sidebar.classList.contains('open')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    } else {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  });

  // Close sidebar when clicking outside (on mobile)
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
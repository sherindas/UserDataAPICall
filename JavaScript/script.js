document.getElementById('fetchBtn').addEventListener('click', fetchUsers);

function fetchUsers() {
  const loading = document.getElementById('loading');
  const error = document.getElementById('error');
  const tableContainer = document.getElementById('tableContainer');
  const tableBody = document.getElementById('tableBody');
  
  loading.style.display = 'block';
  error.style.display = 'none';
  tableContainer.style.display = 'none';
  tableBody.innerHTML = '';
  
  fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .then(users => {
      loading.style.display = 'none';
      
      users.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${user.id}</td>
          <td>${user.name}</td>
          <td>${user.email}</td>
          <td>${user.username}</td>
          <td>${user.phone}</td>
          <td>${user.website}</td>
        `;
        tableBody.appendChild(row);
      });
      
      tableContainer.style.display = 'block';
    })
    .catch(err => {
      loading.style.display = 'none';
      error.style.display = 'block';
      error.textContent = 'Error loading users. Please try again.';
      console.error('Error:', err);
    });
}

fetchUsers();
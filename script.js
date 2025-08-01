let loginCount = 0;

document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault(); // Prevent form refresh

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const messageEl = document.getElementById('message');
  const countEl = document.getElementById('login-count');

  if (username === '' || password === '') {
    messageEl.style.color = "red";
    messageEl.textContent = "Username and password are required!";
    return;
  }

  // Simulated successful login
  loginCount++;
  messageEl.style.color = "green";
  messageEl.textContent = "Login successful!";
  countEl.textContent = `Logged in users: ${loginCount}`;
});

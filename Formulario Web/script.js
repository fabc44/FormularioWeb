let userDB = {
  username: null,
  password: null
};

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(el => el.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// Cadastro
document.getElementById("register-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("register-user").value;
  const password = document.getElementById("register-pass").value;

  userDB.username = username;
  userDB.password = password;

  alert("Cadastro realizado com sucesso!");
  showScreen("login-screen");
});

// Login
document.getElementById("login-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("login-user").value;
  const password = document.getElementById("login-pass").value;

  if (username === userDB.username && password === userDB.password) {
    showScreen("main-screen");
  } else {
    alert("Usuário ou senha incorretos.");
  }
});

function logout() {
  showScreen("login-screen");
}
function register() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!name || !email || !password) {
    alert("Semua data harus diisi!");
    return;
  }

  if (password.length < 6) {
    alert("Password minimal 6 karakter!");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const exist = users.find(u => u.email === email);

  if (exist) {
    alert("Email sudah terdaftar!");
    return;
  }

  users.push({ name, email, password });

  localStorage.setItem("users", JSON.stringify(users));

  alert("Register berhasil!");
  window.location.href = "login.html";
}

function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("Email atau password salah!");
    return;
  }

  // 🔥 INI YANG BIKIN KAMU TADI ERROR
  localStorage.setItem("currentUser", JSON.stringify(user));

  alert("Login berhasil!");
  window.location.href = "index.html";
}
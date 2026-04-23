function getCurrentUser() {
  return JSON.parse(localStorage.getItem("currentUser"));
}

function checkLogin() {
  const user = getCurrentUser();

  if (!user) {
    alert("Silakan login dulu!");
    window.location.href = "login.html";
  }
}

function showUser() {
  const user = getCurrentUser();

  if (user) {
    const el = document.getElementById("user-email");
    if (el) {
      el.innerText = "Hi, " + user.email;
    }
  }
}

function logout() {
  localStorage.removeItem("currentUser");
  alert("Logout berhasil!");
  window.location.href = "login.html";
}
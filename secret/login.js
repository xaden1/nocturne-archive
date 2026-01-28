
function validateLogin() {
  const user = document.getElementById('username').value;
  const pass = document.getElementById('password').value;
  const error = document.getElementById('error-msg');

  if (user === "raven" && pass === "lux-tenebris") {
    window.location.href = "index.html";
    return false;
  } else {
    error.textContent = "Forbidden. Incorrect credentials.";
    return false;
  }
}

function unlockPortal() {
  const code = document.getElementById('code').value.toLowerCase();
  const msg = document.getElementById('portal-msg');

  if (code === "veritas") {
    window.location.href = "../hub/index.html";
    return false;
  } else {
    msg.textContent = "The shadows do not recognize you.";
    return false;
  }
}

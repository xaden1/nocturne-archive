const tooltip = document.getElementById("tooltip");
const pins = document.querySelectorAll(".pin");

// 🕯️ Tooltip behavior
pins.forEach(pin => {
  pin.addEventListener("mouseenter", () => {
    tooltip.textContent = pin.dataset.title;
    tooltip.style.display = "block";
  });

  pin.addEventListener("mousemove", e => {
    tooltip.style.left = e.pageX + 12 + "px";
    tooltip.style.top = e.pageY + 12 + "px";
  });

  pin.addEventListener("mouseleave", () => {
    tooltip.style.display = "none";
  });
});

// 🗺️ Navigation helpers
function goTo(url) {
  window.location.href = url;
}

// 🔐 Check rank for Forbidden Vault access
function checkRankAndGo() {
  const rank = localStorage.getItem("rank");
  const allowedRanks = ["Acolyte", "Elder"];

  if (allowedRanks.includes(rank)) {
    goTo("secret/forbidden.html");
  } else {
    alert("Access denied. Only higher initiates may enter the Vault.");
  }
}

// 👁️ Check rank for Elder-only areas
function checkElderAccess() {
  const rank = localStorage.getItem("rank");

  if (rank === "Elder") {
    goTo("secret/council.html");
  } else {
    alert("Only Elders of the Society may enter the Council Room.");
  }
}

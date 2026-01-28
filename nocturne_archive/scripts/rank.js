// Save progress
localStorage.setItem("rank", "Seeker of Scrolls");

// Get rank
const userRank = localStorage.getItem("rank");

// Display based on rank
if (userRank === "Keeper of Secrets") {
  document.getElementById("cipherRoomLink").style.display = "block";
}

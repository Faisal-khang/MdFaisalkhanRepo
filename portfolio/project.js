// Simulated login check (replace with real authentication later)
const isAdmin = true; // Change to false to simulate visitor view

window.onload = () => {
  if (isAdmin) {
    document.getElementById("admin-panel").classList.remove("hidden");
  }
};

// Example admin functions
function uploadFile() {
  alert("Upload File functionality only for admin.");
}

function uploadVideo() {
  alert("Upload Video functionality only for admin.");
}

// Get elements
const loginBtn = document.getElementById("loginBtn");
const modal = document.getElementById("loginModal");
const closeBtn = document.querySelector(".close");
const loginForm = document.getElementById("loginForm");

// Open modal when login button is clicked
loginBtn.addEventListener("click", function () {
  modal.style.display = "block";
});

// Close modal when X is clicked
closeBtn.addEventListener("click", function () {
  modal.style.display = "none";
});

// Close modal when clicking outside the form
window.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.style.display = "none";
  }
});

// Handle form submission
loginForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Prevent page refresh

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  // Basic validation
  if (username && password) {
    alert(
      `Login attempted with:\nUsername: ${username}\nPassword: ${password}`
    );
    // Here you would typically send data to a server
    modal.style.display = "none"; // Close modal after submission
    loginForm.reset(); // Clear form
  } else {
    alert("Please fill in all fields");
  }
});

// Close with Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && modal.style.display === "block") {
    modal.style.display = "none";
  }
});

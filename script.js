// ===== 1. Greeting based on time of day =====
const hour = new Date().getHours();
let greeting;

if (hour < 12) {
  greeting = "Good morning ☀️";
} else if (hour < 18) {
  greeting = "Good afternoon 🌤️";
} else {
  greeting = "Good evening 🌙";
}

document.querySelector("#greeting").textContent = greeting;
console.log("Greeting set to:", greeting);

// ===== 2. Dark / light mode button =====
const themeButton = document.querySelector("#theme-toggle");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeButton.textContent = "🌙 Dark mode";
  } else {
    themeButton.textContent = "☀️ Light mode";
  }

  console.log("Theme switched!");
});
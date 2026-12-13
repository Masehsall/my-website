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

// ===== 3. Load my GitHub profile from the GitHub API =====
async function loadGitHubProfile() {
  const box = document.querySelector("#github-info");

  try {
    // Ask the server for data (and WAIT for the answer)
    const response = await fetch("https://api.github.com/users/Masehsall");

    // If the server says something went wrong (like 404)
    if (!response.ok) {
      throw new Error("Status " + response.status);
    }

    // Turn the JSON text into a JavaScript object
    const data = await response.json();
    console.log("GitHub data:", data);

    // Show it on the page
    box.innerHTML = `
      <div class="github-card">
        <img src="${data.avatar_url}" alt="My GitHub avatar">
        <div>
          <p><strong>@${data.login}</strong></p>
          <p>📦 Public repos: ${data.public_repos}</p>
          <p>👥 Followers: ${data.followers}</p>
          <a href="${data.html_url}" target="_blank">View my GitHub →</a>
        </div>
      </div>
    `;
  } catch (error) {
    console.error("Could not load GitHub data:", error);
    box.textContent = "❌ Could not load GitHub info right now.";
  }
}

loadGitHubProfile();
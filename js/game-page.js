/**
 * game-page.js — Activity Page Logic
 * ────────────────────────────────────
 * Handles both local activities (src) and external embed activities (embedSrc).
 * Shows a "Coming Soon" screen if embedSrc is null.
 */

const params = new URLSearchParams(window.location.search);
const gameId = params.get("id");
const game   = GAMES.find((g) => g.id === gameId);

if (!game) {
  window.location.href = "../index.html";
} else {
  document.title = `LEARNSMART — ${game.title}`;
  document.getElementById("gameTitle").textContent       = game.title;
  document.getElementById("gameDescription").textContent = game.description;

  const tag = document.getElementById("gameCategory");
  tag.textContent = game.category;

  const frame = document.getElementById("gameFrame");

  if (game.src) {
    // Local built-in activity
    frame.src = game.src;

  } else if (game.embedSrc) {
    // External embed activity
    frame.src = game.embedSrc;
    frame.setAttribute("allow", "fullscreen; autoplay; gamepad");

  } else {
    // No URL yet — show coming soon overlay instead of blank iframe
    frame.style.display = "none";
    const wrapper = document.querySelector(".game-wrapper");
    const soon = document.createElement("div");
    soon.className = "coming-soon";
    soon.innerHTML = `
      <div class="coming-soon-inner">
        <span class="coming-soon-icon">📚</span>
        <h2>Coming Soon</h2>
        <p>This activity slot is waiting for a URL.<br/>
           Open <code>js/games.js</code> and paste an embed URL into <code>embedSrc</code>.</p>
        <a href="../index.html" class="back-home">← Back to activities</a>
      </div>
    `;
    wrapper.appendChild(soon);
  }
}

/* ── THEME TOGGLE ── */
const html        = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme  = localStorage.getItem("ls-theme") || "dark";
html.setAttribute("data-theme", savedTheme);
themeToggle.addEventListener("click", () => {
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("ls-theme", next);
});

/* ── HAMBURGER MENU ── */
const hamburger = document.getElementById("hamburger");
const navLinks  = document.querySelector(".nav-links");
hamburger.addEventListener("click", () => {
  const open = navLinks.style.display === "flex";
  navLinks.style.display = open ? "" : "flex";
  navLinks.style.flexDirection = "column";
  navLinks.style.position = "absolute";
  navLinks.style.top = "64px";
  navLinks.style.left = "0";
  navLinks.style.right = "0";
  navLinks.style.background = "var(--bg)";
  navLinks.style.padding = "1rem 2rem";
  navLinks.style.borderBottom = "1px solid var(--border)";
});
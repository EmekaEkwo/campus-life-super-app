// Simple shared JS for the Campus Life MVP
// This file is loaded on all three pages.

// Use DOMContentLoaded so code runs after HTML is ready
document.addEventListener("DOMContentLoaded", () => {
  setupAnnouncements();
  setupEventFilters();
  setupDiningHoursButtons();
});

/**
 * HOME PAGE: Load announcements using a placeholder API.
 * This simulates future integration with a real campus API.
 */
function setupAnnouncements() {
  const loadBtn = document.getElementById("load-announcements-btn");
  const list = document.getElementById("announcement-list");

  if (!loadBtn || !list) return; // Not on home page

  loadBtn.addEventListener("click", async () => {
    list.innerHTML = `<li class="list-group-item">Loading announcements...</li>`;

    try {
      // Placeholder API: this just returns sample posts
      const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3");
      const data = await response.json();

      list.innerHTML = "";

      data.forEach((item) => {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.textContent = item.title;
        list.appendChild(li);
      });
    } catch (error) {
      console.error("Error loading announcements:", error);
      list.innerHTML = `<li class="list-group-item text-danger">Failed to load announcements.</li>`;
    }
  });
}

/**
 * EVENTS PAGE: Simple category filtering.
 */
function setupEventFilters() {
  const buttons = document.querySelectorAll(".event-filter-btn");
  const eventCards = document.querySelectorAll("#event-list > div");

  if (!buttons.length || !eventCards.length) return; // Not on events page

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.category;

      eventCards.forEach((card) => {
        const cardCategory = card.dataset.category;

        if (category === "all" || cardCategory === category) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

/**
 * DINING PAGE: Show / hide hours when the button is clicked.
 */
function setupDiningHoursButtons() {
  const buttons = document.querySelectorAll(".dining-hours-btn");

  if (!buttons.length) return; // Not on dining page

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const hoursText = btn.dataset.hours;
      const hoursPara = btn.parentElement.querySelector(".dining-hours-text");

      if (!hoursPara) return;

      // Simple toggle behaviour
      if (hoursPara.textContent.trim()) {
        hoursPara.textContent = "";
      } else {
        hoursPara.textContent = `Hours: ${hoursText}`;
      }
    });
  });
}

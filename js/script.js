const API_URL = "https://corsproxy.io/?https://www.freetogame.com/api/games";
const gamesContainer = document.getElementById("gamesContainer");
const searchBox = document.getElementById("searchBox");
let allGames = [];

async function fetchGames() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    allGames = data;
    displayGames(allGames);
  } catch (error) {
    console.error("Error fetching games:", error);
  }
}


function displayGames(games) {
  gamesContainer.innerHTML = "";
  if (games.length === 0) {
    gamesContainer.innerHTML = `<p class="text-center text-muted">No games found.</p>`;
    return;
  }

  games.forEach(game => {
    const col = document.createElement("div");
    col.className = "col-md-3";

    col.innerHTML = `
      <div class="card h-100 shadow-sm game-card text-light" data-id="${game.id}">
        <img src="${game.thumbnail}" class="card-img-top " alt="${game.title}">
        <div class="card-body">
          <h5 class="card-title text-light">${game.title}</h5>
          <span class="badge bg-primary">Free</span>
          <p class="card-text small text-muted mt-2 text-light">${game.short_description}</p>
        </div>
        <div class="card-footer d-flex justify-content-between">
          <span class="badge bg-secondary ">${game.genre}</span>
          <span class="badge bg-dark ">${game.platform}</span>
        </div>
      </div>
    `;

    // Click event for details
    col.querySelector(".game-card").addEventListener("click", () => {
      window.location.href = `details.html?id=${game.id}`;
    });

    gamesContainer.appendChild(col);
  });
}

// Filter by genre
document.querySelectorAll(".genre-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const genre = btn.getAttribute("data-genre").toLowerCase();
    const filtered = allGames.filter(game =>
      game.genre.toLowerCase().includes(genre)
    );
    displayGames(filtered);
  });
});

// Search functionality
searchBox.addEventListener("input", () => {
  const searchTerm = searchBox.value.toLowerCase();
  const filtered = allGames.filter(game =>
    game.title.toLowerCase().includes(searchTerm)
  );
  displayGames(filtered);
});

// Init
fetchGames();
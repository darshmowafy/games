const params = new URLSearchParams(window.location.search);
const gameId = params.get("id");

const API_URL = `https://corsproxy.io/?https://www.freetogame.com/api/game?id=${gameId}`;

async function fetchGameDetails() {
  try {
    const res = await fetch(API_URL);
    const game = await res.json();

    document.getElementById("gameThumbnail").src = game.thumbnail;
    document.getElementById("gameTitle").innerText = game.title;
    document.getElementById("gameDescription").innerText = game.description;
    document.getElementById("gameGenre").innerText = game.genre;
    document.getElementById("gamePlatform").innerText = game.platform;
    document.getElementById("gameURL").href = game.game_url;

  } catch (error) {
    console.error("Error fetching details:", error);
  }
}

fetchGameDetails();
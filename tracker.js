const STORAGE_KEY = "gametrack-games-v1";

const starterGames = [
  { id: 1, name: "Resident Evil 2", genre: "Horror", platform: "PC", status: "completed" },
  { id: 2, name: "Sekiro: Shadows Die Twice", genre: "Action", platform: "PC", status: "playing" },
  { id: 3, name: "Elden Ring", genre: "Soulsborne", platform: "PlayStation", status: "wishlist" },
  { id: 4, name: "Forza Horizon 5", genre: "Racing", platform: "Xbox", status: "playing" },
  { id: 5, name: "The Last of Us", genre: "Adventure", platform: "PlayStation", status: "wishlist" }
];

let games = loadGames();
let currentView = "all";

const gameGrid = document.getElementById("game-grid");
const emptyState = document.getElementById("empty-state");
const modalBackdrop = document.getElementById("modal-backdrop");
const gameForm = document.getElementById("game-form");
const searchInput = document.getElementById("search-input");
const genreFilter = document.getElementById("genre-filter");

function loadGames() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : starterGames;
  } catch (error) {
    console.error("Could not load saved games:", error);
    return starterGames;
  }
}

function saveGames() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(games));
}

function statusLabel(status) {
  return ({ wishlist: "Want to Play", playing: "Playing", completed: "Completed" })[status];
}

function gameSymbol(genre) {
  return ({ Horror: "☠", Action: "⚔", Adventure: "🧭", RPG: "✨", Racing: "🏎", Sports: "🏆", Strategy: "♟", FPS: "🔫", Soulsborne: "💀", Other: "🎮" })[genre] || "🎮";
}

function renderStats() {
  document.getElementById("total-count").textContent = games.length;
  document.getElementById("playing-count").textContent = games.filter(game => game.status === "playing").length;
  document.getElementById("wishlist-count").textContent = games.filter(game => game.status === "wishlist").length;
  document.getElementById("completed-count").textContent = games.filter(game => game.status === "completed").length;
}

function getVisibleGames() {
  const search = searchInput.value.trim().toLowerCase();
  const genre = genreFilter.value;

  return games.filter(game => {
    const matchesView = currentView === "all" || game.status === currentView;
    const matchesSearch = game.name.toLowerCase().includes(search);
    const matchesGenre = genre === "all" || game.genre === genre;
    return matchesView && matchesSearch && matchesGenre;
  });
}

function renderGames() {
  const visibleGames = getVisibleGames();
  gameGrid.innerHTML = "";

  visibleGames.forEach(game => {
    const card = document.createElement("article");
    card.className = "game-card";

    const top = document.createElement("div");
    top.className = "game-card-top";

    const symbol = document.createElement("div");
    symbol.className = "game-symbol";
    symbol.textContent = gameSymbol(game.genre);

    const pill = document.createElement("span");
    pill.className = `status-pill ${game.status}`;
    pill.textContent = statusLabel(game.status);
    top.append(symbol, pill);

    const title = document.createElement("h3");
    title.textContent = game.name;

    const meta = document.createElement("p");
    meta.className = "game-meta";
    meta.textContent = `${game.genre}  •  ${game.platform}`;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const statusSelect = document.createElement("select");
    statusSelect.setAttribute("aria-label", `Change status for ${game.name}`);
    [
      ["wishlist", "Want to Play"],
      ["playing", "Playing"],
      ["completed", "Completed"]
    ].forEach(([value, label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      statusSelect.append(option);
    });
    statusSelect.value = game.status;
    statusSelect.addEventListener("change", () => updateStatus(game.id, statusSelect.value));

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${game.name}`);
    deleteButton.addEventListener("click", () => deleteGame(game.id));

    actions.append(statusSelect, deleteButton);
    card.append(top, title, meta, actions);
    gameGrid.append(card);
  });

  emptyState.classList.toggle("hidden", visibleGames.length !== 0);
  gameGrid.classList.toggle("hidden", visibleGames.length === 0);
  renderStats();
}

function updateStatus(id, newStatus) {
  games = games.map(game => game.id === id ? { ...game, status: newStatus } : game);
  saveGames();
  renderGames();
}

function deleteGame(id) {
  const game = games.find(item => item.id === id);
  if (!game) return;
  if (!confirm(`Remove "${game.name}" from your library?`)) return;
  games = games.filter(item => item.id !== id);
  saveGames();
  renderGames();
}

function openModal() {
  modalBackdrop.classList.remove("hidden");
  document.getElementById("game-name").focus();
}

function closeModal() {
  modalBackdrop.classList.add("hidden");
  gameForm.reset();
  document.getElementById("form-error").textContent = "";
}

document.getElementById("open-modal").addEventListener("click", openModal);
document.getElementById("empty-add-btn").addEventListener("click", openModal);
document.getElementById("close-modal").addEventListener("click", closeModal);

modalBackdrop.addEventListener("click", event => {
  if (event.target === modalBackdrop) closeModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modalBackdrop.classList.contains("hidden")) closeModal();
});

gameForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("game-name").value.trim();
  const genre = document.getElementById("game-genre").value;
  const platform = document.getElementById("game-platform").value;
  const status = document.getElementById("game-status").value;
  const error = document.getElementById("form-error");

  if (!name || !genre || !platform) {
    error.textContent = "Please complete all fields.";
    return;
  }

  const alreadyExists = games.some(game => game.name.toLowerCase() === name.toLowerCase());
  if (alreadyExists) {
    error.textContent = "This game is already in your library.";
    return;
  }

  games.unshift({ id: Date.now(), name, genre, platform, status });
  saveGames();
  currentView = "all";
  updateNavigation();
  closeModal();
  renderGames();
});

searchInput.addEventListener("input", renderGames);
genreFilter.addEventListener("change", renderGames);

function updateNavigation() {
  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.toggle("active", button.dataset.view === currentView);
  });

  const titles = {
    all: ["Dashboard", "My Library"],
    playing: ["Playing", "Currently Playing"],
    wishlist: ["Want to Play", "Your Backlog"],
    completed: ["Completed", "Completed Games"]
  };

  document.getElementById("page-title").textContent = titles[currentView][0];
  document.getElementById("library-title").textContent = titles[currentView][1];
}

document.querySelectorAll(".nav-link").forEach(button => {
  button.addEventListener("click", () => {
    currentView = button.dataset.view;
    updateNavigation();
    renderGames();
  });
});

updateNavigation();
renderGames();

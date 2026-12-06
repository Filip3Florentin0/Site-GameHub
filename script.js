
const games = [
    {
        id: 1,
        name: "God of War Ragnarök",
        genre: "acao",
        description: "Uma jornada épica pela mitologia nórdica.",
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600"
    },
    {
        id: 2,
        name: "Minecraft",
        genre: "aventura",
        description: "Explore, construa e sobreviva em um mundo infinito.",
        image: "https://images.unsplash.com/photo-1627856013091-fed6e4e30025?w=600"
    },
    {
        id: 3,
        name: "Resident Evil 4",
        genre: "terror",
        description: "Enfrente perigos em uma missão de sobrevivência.",
        image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600"
    },
    {
        id: 4,
        name: "Elden Ring",
        genre: "rpg",
        description: "Descubra um enorme mundo de fantasia e desafios.",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600"
    },
    {
        id: 5,
        name: "Forza Horizon 5",
        genre: "corrida",
        description: "Corra por paisagens incríveis e participe de competições.",
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600"
    },
    {
        id: 6,
        name: "The Last of Us",
        genre: "aventura",
        description: "Uma história emocionante em um mundo pós-apocalíptico.",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600"
    },
    {
        id: 7,
        name: "Cyberpunk 2077",
        genre: "rpg",
        description: "Explore uma cidade futurista cheia de possibilidades.",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600"
    },
    {
        id: 8,
        name: "Outlast",
        genre: "terror",
        description: "Encare uma experiência intensa de terror e suspense.",
        image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=600"
    },
    {
        id: 9,
        name: "Need for Speed",
        genre: "corrida",
        description: "Acelere em corridas urbanas e desafie seus rivais.",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600"
    }
];

const gameGrid = document.getElementById("gameGrid");
const favoritesGrid = document.getElementById("favoritesGrid");
const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const emptyFavorites = document.getElementById("emptyFavorites");

let favorites = JSON.parse(localStorage.getItem("gamehub-favorites")) || [];

function saveFavorites() {
    localStorage.setItem("gamehub-favorites", JSON.stringify(favorites));
}

function createGameCard(game) {
    const isFavorite = favorites.includes(game.id);

    return `
        <article class="game-card">
            <img
                class="game-image"
                src="${game.image}"
                alt="Imagem de ${game.name}"
                loading="lazy"
            >

            <div class="game-info">
                <span class="game-category">${game.genre}</span>

                <h3>${game.name}</h3>

                <p>${game.description}</p>

                <div class="game-actions">
                    <span>GameHub</span>

                    <button
                        class="favorite-btn ${isFavorite ? "active" : ""}"
                        onclick="toggleFavorite(${game.id})"
                    >
                        ${isFavorite ? "♥ Favoritado" : "♡ Favoritar"}
                    </button>
                </div>
            </div>
        </article>
    `;
}

function renderGames() {
    const search = searchInput.value.toLowerCase();
    const genre = genreFilter.value;

    const filteredGames = games.filter(game => {
        const matchesName = game.name.toLowerCase().includes(search);
        const matchesGenre = genre === "todos" || game.genre === genre;

        return matchesName && matchesGenre;
    });

    if (filteredGames.length === 0) {
        gameGrid.innerHTML = `
            <p class="empty-message">
                Nenhum jogo encontrado.
            </p>
        `;
        return;
    }

    gameGrid.innerHTML = filteredGames.map(createGameCard).join("");
}

function renderFavorites() {
    const favoriteGames = games.filter(game => favorites.includes(game.id));

    favoritesGrid.innerHTML = favoriteGames.map(createGameCard).join("");

    emptyFavorites.style.display =
        favoriteGames.length === 0 ? "block" : "none";
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(gameId => gameId !== id);
    } else {
        favorites.push(id);
    }

    saveFavorites();
    renderGames();
    renderFavorites();
}

searchInput.addEventListener("input", renderGames);
genreFilter.addEventListener("change", renderGames);

renderGames();
renderFavorites();
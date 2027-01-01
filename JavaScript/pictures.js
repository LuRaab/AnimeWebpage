// Gets covers from AniList and saves each address, so refreshing doesn't ask again
const realFetch = window.fetch.bind(window); // demo-api.js replaces fetch later
const pending = new Map();
const COVERS = {
    "To Be Hero x": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx156092-yHqgQZOF2mbg.jpg",
    "My Hero Academia": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx21459-nYh85uj2Fuwr.jpg",
    "One Piece": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx21-ELSYx3yMPcKM.jpg",
    "Death Note": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx1535-kUgkcrfOrkUM.jpg",
    "Tokyo Ghoul": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/b20605-k665mVkSug8D.jpg",
    "Demon Slayer": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx21612-d5zrx9CWkxNl.png",
    "Fullmetal Alchemist: Brotherhood": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx5114-nSWCgQlmOMtj.jpg",
    "Black Clover": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx97940-fyh8o7gNbha0.png",
    "Hunter x Hunter": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx136-gj0bbCpDNrKG.jpg",
    "Undead Unluck": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx154116-3ydDI9hhvPgw.png",
    "Jujutsu Kaisen": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx113415-LHBAeoZDIsnF.jpg",
    "Chainsaw Man": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx127230-DdP4vAdssLoz.png",
    "Attack on Titan": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx16498-buvcRTBx4NSm.jpg",
    "Naruto": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx20-dE6UHbFFg1A5.jpg",
    "Pokemon": "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/b527-t6dBVJ5OVcXK.png"
};

async function findCover(title) {
    const key = `cover:${title}`;
    try {
        const saved = localStorage.getItem(key);
        if (saved) return saved;
    } catch {}
    try {
        const response = await realFetch("https://graphql.anilist.co", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                query: "query ($search: String) { Media(search: $search, type: ANIME) { coverImage { large } } }",
                variables: { search: title }
            })
        });
        if (!response.ok) return null;
        const url = (await response.json()).data?.Media?.coverImage?.large ?? null;
        if (url) try { localStorage.setItem(key, url); } catch {}
        return url;
    } catch {
        return null; // blocked or offline: try again on the next page load
    }
}

async function addCover(card, anime) {
    let url = COVERS[anime.title]; // already known, so no request
    if (!url) {
        if (!pending.has(anime.title)) pending.set(anime.title, findCover(anime.title));
        url = await pending.get(anime.title) ?? `../Images/anime-${anime.anime_id}.jpg`;
    }
    const img = document.createElement("img");
    img.src = url;
    img.alt = anime.title;
    img.onerror = () => {
    console.error(`Failed to load cover for ${anime.title}:`, url);
    img.remove();
};
    card.prepend(img);
}
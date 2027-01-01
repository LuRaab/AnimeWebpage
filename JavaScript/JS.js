// GLOBAL VARIABLES
let animelist = [];

// UNIVERSAL RESPONSE HANDLER
async function handleApiResponse(response) {
    switch (response.status) {
        case 200:
            const contentType = response.headers.get("content-type");
            if (contentType && contentType.includes("application/json")) {
                return await response.json();
            } else {
                return null;
            }
        case 201:
            console.log("201 Created - Resource created successfully");
            return await response.json();
        case 204:
            console.log("204 No Content - Operation successful, no content returned");
            return null;
        case 400:
            console.error("400 Bad Request - Check your input data or request format");
            throw new Error("Bad Request (400)");
        case 404:
            console.error("404 Not Found - Resource not found on server");
            throw new Error("Not Found (404)");
        case 500:
            console.error("500 Internal Server Error - Issue on server side");
            throw new Error("Internal Server Error (500)");
        default:
            console.warn(`Unexpected status code: ${response.status}`);
            throw new Error(`Unexpected response (${response.status})`);
    }
}

// FETCH ANIME DATA
async function fetchAnimeData() {
    const URL = "https://localhost:7217/api/Anime";
    try {
        const response = await fetch(URL);
        if (!response.ok) throw new Error("Did not get data");
        const data = await response.json();

        animelist = data;
        return data;
    } catch (err) {
        console.error("Error fetching anime:", err);
        return [];
    }
}

// CREATE CARDS
function createAnimeCards(data) {
    const container = document.getElementById("Anime-Cards-Container");
    if (!container) return console.error("Container not found!");

    container.textContent = ""; // Clear previous cards

    data.forEach(anime => {
        const card = document.createElement("div");
        card.id = `anime-${anime.anime_id}`;
        card.classList.add("anime-card");

        const title = document.createElement("h2");
        title.textContent = anime.title;
        title.classList.add("anime-title");

        const genre = document.createElement("p");
        genre.textContent = anime.genre;
        genre.classList.add("anime-genre");

        const rating = document.createElement("p");
        rating.textContent = `Rating: ${anime.rating}`;
        rating.classList.add("anime-rating");

        card.append(title, genre, rating);
        addCover(card, anime);
        
        container.appendChild(card);
    });
}

// POPULATE DROPDOWN
function loadAnimeDropdown(data) {
    const dropdown = document.getElementById("animeDropdown");
    if (!dropdown) return console.error("Dropdown not found!");

    dropdown.textContent = ""; // Clear previous options
    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Select an anime";
    dropdown.appendChild(defaultOption);

    data.forEach(anime => {
        const option = document.createElement("option");
        option.value = anime.anime_id;
        option.textContent = anime.title;
        dropdown.appendChild(option);
    });
}

// FETCH ANIME BY ID
async function fetchAnimeById(anime_id) {
    const URL = `https://localhost:7217/api/Anime/${anime_id}`;
    try {
        const response = await fetch(URL);
        if (!response.ok) throw new Error("Did not get data");
        return await response.json();
    } catch (err) {
        console.error("Error fetching anime by ID:", err);
        return null;
    }
}

// HANDLE DROPDOWN CHANGE
document.getElementById("SelectedAnimeDropdown").addEventListener("change", async (e) => {
    const anime_id = parseInt(e.target.value);
    const container = document.getElementById("SelectedAnimeDetails");

    if (!anime_id) {
        container.textContent = ""; // Clear if nothing selected
        return;
    }

    const anime = await fetchAnimeById(anime_id);
    if (anime) {
        container.replaceChildren(...[["h2", anime.title], ["p", `Genre: ${anime.genre}`], ["p", `Rating: ${anime.rating}`]]
            .map(([tag, text]) => Object.assign(document.createElement(tag), { textContent: text })));
    } else {
        container.textContent = "Anime not found.";
    }
});

// UPDATE ANIME
async function updateAnime(updatedAnime) {
    try {
        const response = await fetch(`https://localhost:7217/api/Anime/${updatedAnime.anime_id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedAnime)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText);
        }

        // Update the card display
        const card = document.getElementById(`anime-${updatedAnime.anime_id}`);
        if (card) {
            const title = card.querySelector(".anime-title");
            const genre = card.querySelector(".anime-genre");
            const rating = card.querySelector(".anime-rating");

            if (title) title.textContent = updatedAnime.title;
            if (genre) genre.textContent = updatedAnime.genre;
            if (rating) rating.textContent = `Rating: ${updatedAnime.rating}`;
        }

        console.log("Anime updated successfully:", updatedAnime);
        return true;
    } catch (err) {
        console.error("Failed to update anime:", err);
        return false;
    }
}

// HANDLE UPDATE FORM SUBMISSION
document.getElementById("updateForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const dropdown = document.getElementById("animeDropdown");
    const anime_id = parseInt(dropdown.value);
    const statusMessage = document.getElementById("UpdatestatusMessage");

    const formData = new FormData(e.target);
    const updatedAnime = {
        anime_id,
        title: formData.get("title"),
        genre: formData.get("genre"),
        rating: parseFloat(formData.get("rating"))
    };
    if (!anime_id) {
        statusMessage.textContent = "Please select an anime to update.";
        statusMessage.style.color = "red";
        statusMessage.style.fontWeight = "bold";
        return;
    }
    else if (!updatedAnime.title || !updatedAnime.genre || isNaN(updatedAnime.rating)) {
        statusMessage.textContent = "Please fill in all fields correctly.";
        statusMessage.style.color = "red";
        statusMessage.style.fontWeight = "bold";
        return;
    }
    statusMessage.textContent = "Anime updated successfully.";
    statusMessage.style.color = "green";
    statusMessage.style.fontWeight = "bold";
    await updateAnime(updatedAnime);
 
});

// POPULATE SELECTED ANIME DROPDOWN
function loadSelectedAnimeDropdown(animeList) {
    const dropdown = document.getElementById("SelectedAnimeDropdown");
    dropdown.textContent = ""; // Clear previous options

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Select an Anime for Details";
    dropdown.appendChild(defaultOption);

    animeList.forEach(anime => {
        const option = document.createElement("option");
        option.value = anime.anime_id;
        option.textContent = anime.title;
        dropdown.appendChild(option);
    });
}

// DELETE ANIME
async function deleteAnime(anime_id) {
    try {
        const response = await fetch(`https://localhost:7217/api/Anime/${anime_id}`, { method: "DELETE" });
        await handleApiResponse(response);
        console.log("Anime deleted successfully:", anime_id);

        const card = document.getElementById(`anime-${anime_id}`);
        if (card) card.remove();

        const dropdown = document.getElementById("AnimeDeletion");
        const option = dropdown.querySelector(`option[value='${anime_id}']`);
        if (option) option.remove();
    } catch (err) {
        console.error("Delete request failed:", err);
    }
}

// HANDLE DELETE FORM SUBMISSION
document.getElementById("deleteForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const dropdown = document.getElementById("AnimeDeletion");
    const anime_id = parseInt(dropdown.value);
    const deleteStatus = document.getElementById("deleteStatus");

    if (!anime_id) {
        deleteStatus.textContent = "Enter a anime to delete.";
        deleteStatus.style.color = "red";
        deleteStatus.style.fontWeight = "bold";
        return;
    }
  deleteStatus.textContent = "Anime deleted successfully.";
    deleteStatus.style.color = "green";
    deleteStatus.style.fontWeight = "bold";
    await deleteAnime(anime_id);
  
});

// CREATE ANIME
async function CreateAnime(animeData) {
    try {
        const response = await fetch("https://localhost:7217/api/Anime", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(animeData)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText);
        }

        const newAnime = await response.json();
        console.log("Anime created successfully:", newAnime);
        return newAnime;
    } catch (error) {
        console.error("Create request failed:", error);
        return null;
    }
}

// HANDLE CREATE FORM SUBMISSION
document.getElementById("CreateForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const animeData = {
        title: formData.get("title"),
        genre: formData.get("genre"),
        rating: parseFloat(formData.get("rating"))
    };

    try {
    const newAnime = await CreateAnime(animeData);
    const status = document.getElementById("creationStatus");
    // VALIDATION CHECK
    if(!animeData.title || !animeData.genre || isNaN(animeData.rating)) {

        status.textContent = "Please fill in all fields correctly.";
        status.style.color = "red";
        status.style.fontWeight = "bold";
        
        return;
    }
    // SUCCESS MESSAGE AND UI UPDATE
    if (newAnime) {
        status.textContent = "Anime created successfully.";
        status.style.color = "green";
        status.style.fontWeight = "bold";
        animelist.push(newAnime);
        createAnimeCards(animelist);
        loadAnimeDropdown(animelist);
        populateDropDown(animelist);
        e.target.reset();
       
    }
    else {
        // FAILURE MESSAGE

        status.textContent = "Failed to create anime.";
    }
} catch (error) {
    // ERROR MESSAGE
    const status = document.getElementById("creationStatus");
    status.textContent = "Error creating anime.";
}
 
});

// POPULATE DELETE DROPDOWN
async function populateDropDown(data) {
    const dropdown = document.getElementById("AnimeDeletion");
    dropdown.textContent = "";
    AddDefaultOption(dropdown);
    data.forEach(anime => {
        const option = document.createElement("option");
        option.value = anime.anime_id;
        option.textContent = anime.title;
        dropdown.appendChild(option);
    });
}

function AddDefaultOption(dropdown) {
    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Select an anime";
    dropdown.appendChild(defaultOption);
}

// INITIALIZE ON WINDOW LOAD
window.onload = async () => {
    const data = await fetchAnimeData();
    createAnimeCards(data);
    loadAnimeDropdown(data);
    populateDropDown(data);
    loadSelectedAnimeDropdown(data);
};

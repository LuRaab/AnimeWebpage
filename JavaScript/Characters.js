// GLOBAL VARIABLES
let characterList = [];

// UNIVERSAL RESPONSE HANDLER
async function handleApiResponse(response) {
    switch (response.status) {
        case 200:
            console.log("200 OK - Request successful");
            return await response.json();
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

// FETCH CHARACTER DATA
async function fetchCharacterData() {
    const URL = "https://localhost:7217/api/Character";
    try {
        const response = await fetch(URL);
        const data = await handleApiResponse(response);
        characterList = data || [];
        return data;
    } catch (err) {
        console.error("Error fetching characters:", err);
        return [];
    }
}

async function fetchCharacterById(character_id) {
    try {
        const response = await fetch(`https://localhost:7217/api/Character/${character_id}`);
        return await handleApiResponse(response);
    } catch (err) {
        console.error("Error fetching character by ID:", err);
        return null;
    }
}

// POPULATE SELECTED CHARACTER DROPDOWN
function loadSelectedCharacterDropdown(characterList) {
    const dropdown = document.getElementById("SelectedCharacterDropdown");
    dropdown.textContent = ""; // Clear previous options

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Select a Character for Details";
    dropdown.appendChild(defaultOption);

    characterList.forEach(character => {
        const option = document.createElement("option");
        option.value = character.character_id;
        option.textContent = character.name;
        dropdown.appendChild(option);
    });
}

// HANDLE DROPDOWN CHANGE EVENT
document.getElementById("SelectedCharacterDropdown").addEventListener("change", async (e) => {
    const character_id = parseInt(e.target.value);
    const container = document.getElementById("SelectedCharacterDetails");

    if (!character_id) {
        container.textContent = "";
        return;
    }

    const character = await fetchCharacterById(character_id);
    if (!character) return container.textContent = "Character not found.";
    container.replaceChildren(...[["h2", character.name], ["p", `Role: ${character.role}`]]
        .map(([tag, text]) => Object.assign(document.createElement(tag), { textContent: text })));
});

// CREATE CHARACTER
async function createCharacter(characterData) {
    try {
        const response = await fetch("https://localhost:7217/api/Character", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(characterData)
        });

        const newCharacter = await handleApiResponse(response);
        console.log("Character created successfully:", newCharacter);
        return newCharacter;
    } catch (error) {
        console.error("Create request failed:", error);
        return null;
    }
}

// HANDLE CREATE FORM SUBMISSION
document.getElementById("CreateForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const characterData = {
        name: formData.get("Createname"),
        role: formData.get("role"),
        anime_id: parseInt(formData.get("anime_id"))
    };
        const status = document.getElementById("creationStatus");
    try {
    const newCharacter = await createCharacter(characterData);
    // VALIDATION CHECK
    if(!characterData.name || !characterData.role || isNaN(characterData.anime_id)) {
        
        status.textContent = "Please fill in all fields correctly.";
        status.style.color = "red";
        status.style.fontWeight = "bold";
        
        return;
    }
    // SUCCESS MESSAGE AND UI UPDATE
    if (newCharacter) {
        status.textContent = "Character created successfully.";
        status.style.color = "green";
        status.style.fontWeight = "bold";
        characterList.push(newCharacter);
        createCharacterCards(characterList);
        loadCharacterDropdown(characterList);
        populateDropDown(characterList);
        e.target.reset();
       
    }
    else {
        // FAILURE MESSAGE

        status.textContent = "Failed to create character.";
    }
} catch (error) {
    // ERROR MESSAGE
    const status = document.getElementById("creationStatus");
    status.textContent = "Error creating character.";
}
});



// UPDATE CHARACTER
async function updateCharacter(character_id, updatedCharacter) {
    try {
        const response = await fetch(`https://localhost:7217/api/Character/${character_id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedCharacter)
        });

        await handleApiResponse(response);

        // Update the card display
        const card = document.getElementById(`character-${character_id}`);
        if (card) {
            const name = card.querySelector(".character-name");
            const role = card.querySelector(".character-role");
            const anime_id = card.querySelector(".character-anime_id");
            if (name) name.textContent = updatedCharacter.name;
            if (role) role.textContent = updatedCharacter.role;
            if (anime_id) anime_id.textContent = updatedCharacter.anime_id;
        }

        console.log("Character updated successfully:", updatedCharacter);
        return true;
    } catch (err) {
        console.error("Failed to update character:", err);
        return false;
    }
}
// HANDLE UPDATE BUTTON
document.getElementById("updateButton").addEventListener("click", async (e) => {
    e.preventDefault();
    const dropdown = document.getElementById("CharactersDropDown");
    const character_id = parseInt(dropdown.value);

    const nameInput = document.getElementById("newname").value.trim();
    const roleInput = document.getElementById("newrole").value.trim();
    const animeIdInput = parseInt(document.getElementById("newanimeId").value);
        const statusMessage = document.getElementById("UpdateStatusMessage");

    const updatedCharacter = {
        name: nameInput,
        role: roleInput,
        anime_id: animeIdInput
    };
    if (!character_id) {
        statusMessage.textContent = "Please select a character to update.";
        statusMessage.style.color = "red";
        statusMessage.style.fontWeight = "bold";
        return;
    }
    else if (!nameInput || !roleInput || isNaN(animeIdInput)) {
        statusMessage.textContent = "Please fill in all fields correctly.";
        statusMessage.style.color = "red";
        statusMessage.style.fontWeight = "bold";
        return;
    }
statusMessage.textContent = "Character updated successfully.";
statusMessage.style.color = "green";
statusMessage.style.fontWeight = "bold";
    await updateCharacter(character_id, updatedCharacter);
});
// DELETE CHARACTER
async function deleteCharacter(character_id) {
    try {
        console.log("Deleting Character with ID:", character_id);

        const response = await fetch(`https://localhost:7217/api/Character/${character_id}`, {
            method: "DELETE"
        });

        // Treat 200 or 204 as success; 404 is "already deleted"
        if (response.ok || response.status === 404) {
            const card = document.getElementById(`character-${character_id}`);
            if (card) card.remove();

            const dropdown = document.getElementById("CharacterDeletion");
            if (dropdown) {
                const option = dropdown.querySelector(`option[value='${character_id}']`);
                if (option) option.remove();
            }

            return true;
        } else {
            throw new Error(`Delete failed: ${response.status}`);
        }
    } catch (err) {
        console.error("Delete request failed:", err);
        return false;
    }
}

// HANDLE DELETE BUTTON
document.getElementById("DeleteButton").addEventListener("click", async (e) => {
    e.preventDefault();
    const dropdown = document.getElementById("CharacterDeletion");
    const status = document.getElementById("deleteStatus");
    status.textContent = "";
    const character_id = parseInt(dropdown.value);
    if (!character_id) {
        status.textContent = "Please select a character first.";
        status.style.color = "red";
        status.style.fontWeight = "bold";
        return;
    }
        status.textContent = "Character deleted successfully.";
        status.style.color = "green";
        status.style.fontWeight = "bold";
    await deleteCharacter(character_id);
});

// UI FUNCTIONS
function createCharacterCards(data) {
    const container = document.getElementById("Character-Cards-Container");
    if (!container) return console.error("Container not found!");

    container.textContent = "";
    data.forEach(character => {
        const card = document.createElement("div");
        card.id = `character-${character.character_id}`;
        card.classList.add("character-card");

        const name = document.createElement("h2");
        name.textContent = character.name;
        name.classList.add("character-name");

        const role = document.createElement("p");
        role.textContent = character.role;
        role.classList.add("character-role");

        card.append(name, role);
        container.appendChild(card);
    });
}

function loadCharacterDropdown(data) {
    const dropdown = document.getElementById("CharactersDropDown");
    if (!dropdown) return console.error("Dropdown not found!");

    dropdown.textContent = "";
    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Select a character";
    dropdown.appendChild(defaultOption);

    data.forEach(character => {
        const option = document.createElement("option");
        option.value = character.character_id;
        option.textContent = character.name;
        dropdown.appendChild(option);
    });
}

async function populateDropDown(data) {
    const dropdown = document.getElementById("CharacterDeletion");
    dropdown.textContent = '';
    addDefaultOption(dropdown);
    data.forEach(character => {
        const option = document.createElement('option');
        option.value = character.character_id;
        option.textContent = character.name;
        dropdown.appendChild(option);
    });
}

function addDefaultOption(dropdown) {
    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Select a character";
    dropdown.appendChild(defaultOption);
}

// INITIALIZE ON WINDOW LOAD
window.onload = async () => {
    const data = await fetchCharacterData();
    createCharacterCards(data);
    loadCharacterDropdown(data);
    populateDropDown(data);
    loadSelectedCharacterDropdown(data);
};

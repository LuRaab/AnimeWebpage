// GLOBAL VARIABLES
let PowerSystemList = [];

// UNIVERSAL RESPONSE HANDLER
async function handleApiResponse(response) {
    switch (response.status) {
        case 200:
            console.log("200 OK - Request successful");
            if (response.headers.get("content-length") === "0") return null;
            return await response.json();
        case 201:
            console.log("201 Created - Resource created successfully");
            if (response.headers.get("content-length") === "0") return null;
            return await response.json();
        case 204:
            console.log("204 No Content - Operation successful, no content returned");
            return null;
        case 400:
            console.error("400 Bad Request - Check your input data or request format");
            throw new Error("Bad Request (400)");
        case 404:
            console.warn("404 Not Found - Resource not found (probably already deleted)");
            return null;
        case 500:
            console.error("500 Internal Server Error - Issue on server side");
            throw new Error("Internal Server Error (500)");
        default:
            console.warn(`Unexpected status code: ${response.status}`);
            throw new Error(`Unexpected response (${response.status})`);
    }
}

// FETCH POWER SYSTEM DATA
async function fetchPowerSystemData() {
    const URL = "https://localhost:7217/api/PowerSystem";
    try {
        const response = await fetch(URL);
        const data = await handleApiResponse(response);
        PowerSystemList = data || [];
        return data;
    } catch (err) {
        console.error("Error fetching power systems:", err);
        return [];
    }
}

// CREATE POWER SYSTEM
async function createPowerSystem(powerSystemData) {
    try {
        const response = await fetch("https://localhost:7217/api/PowerSystem", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(powerSystemData)
        });

        const newPowerSystem = await handleApiResponse(response);
        console.log("Power System created successfully:", newPowerSystem);
        return newPowerSystem;
    } catch (error) {
        console.error("Create request failed:", error);
        return null;
    }
}

// UPDATE POWER SYSTEM
async function updatePowerSystem(power_id, updatedPowerSystem) {
    try {
        const response = await fetch(`https://localhost:7217/api/PowerSystem/${power_id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedPowerSystem)
        });

        await handleApiResponse(response);

        const card = document.getElementById(`power-${power_id}`);
        if (card) {
            const name = card.querySelector(".power-name");
            const origin = card.querySelector(".power-origin");
            const character_id = card.querySelector(".power-character_id");
            const anime_id = card.querySelector(".power-anime_id");
            if (name) name.textContent = updatedPowerSystem.name;
            if (origin) origin.textContent = updatedPowerSystem.origin;
            if(character_id) character_id.textContent = updatedPowerSystem.character_id;
            if(anime_id) anime_id.textContent = updatedPowerSystem.anime_id;
        }

        console.log("Power System updated successfully:", updatedPowerSystem);
        return true;
    } catch (err) {
        console.error("Failed to update power system:", err);
        return false;
    }
}

// HANDLE UPDATE FORM
document.getElementById("updateForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const dropdown = document.getElementById("PowerSystemDropDown");
    const power_id = parseInt(dropdown.value);
    const statusMessage = document.getElementById("UpdateStatusMessage");

    const formData = new FormData(e.target);
    const updatedPowerSystem = {
        power_id: power_id,
        name: formData.get("name"),
        origin: formData.get("origin"),
        anime_id: formData.get("anime_id"),
        character_id: formData.get("character_id")
    };
    if (!power_id) {
        statusMessage.textContent = "Please select a Power System to update.";
        statusMessage.style.color = "red";
        statusMessage.style.fontWeight = "bold";
        return;
    }
    else if(!updatedPowerSystem.name || !updatedPowerSystem.origin){
        statusMessage.textContent = "Name and Origin cannot be empty.";
        statusMessage.style.color = "red";
        statusMessage.style.fontWeight = "bold";
        return;
    
    }
    statusMessage.textContent = "Power System updated successfully.";
    statusMessage.style.color = "green";
    statusMessage.style.fontWeight = "bold";
    await updatePowerSystem(power_id, updatedPowerSystem);
});

// DELETE POWER SYSTEM
async function deletePowerSystem(power_id) {
    try {
        console.log("Deleting Power System with ID:", power_id);

        const response = await fetch(`https://localhost:7217/api/PowerSystem/${power_id}`, {
            method: "DELETE"
        });

        if (response.ok || response.status === 404) {
            const card = document.getElementById(`power-${power_id}`);
            if (card) card.remove();

            const dropdown = document.getElementById("PowerSystemdeletion");
            if (dropdown) {
                const option = dropdown.querySelector(`option[value='${power_id}']`);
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

// UI FUNCTIONS
function createPowerSystemCards(data) {
    const container = document.getElementById("PowerSystem-Cards-Container");
    if (!container) return console.error("Container not found!");

    container.textContent = "";
    data.forEach(powerSystem => {
        const card = document.createElement("div");
        card.id = `power-${powerSystem.power_id}`;
        card.classList.add("power-card");

        const name = document.createElement("h2");
        name.textContent = powerSystem.name;
        name.classList.add("power-name");

        const origin = document.createElement("p");
        origin.textContent = powerSystem.origin;
        origin.classList.add("power-origin");

        card.append(name, origin);   
        container.appendChild(card);
    });
}

function loadPowerSystemDropdown(data) {
    const dropdown = document.getElementById("PowerSystemDropDown");
    if (!dropdown) return console.error("Dropdown not found!");

    dropdown.textContent = "";
    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Select a power system";
    dropdown.appendChild(defaultOption);

    data.forEach(powerSystem => {
        const option = document.createElement("option");
        option.value = powerSystem.power_id;
        option.textContent = powerSystem.name;
        dropdown.appendChild(option);
    });
}

async function populateDropDown(data) {
    const dropdown = document.getElementById("PowerSystemdeletion");
    dropdown.textContent = '';
    addDefaultOption(dropdown);
    data.forEach(powerSystem => {
        const option = document.createElement('option');
        option.value = powerSystem.power_id;
        option.textContent = powerSystem.name;
        dropdown.appendChild(option);
    });
}

function addDefaultOption(dropdown) {
    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Select a character";
    dropdown.appendChild(defaultOption);
}

// FETCH POWER SYSTEM BY ID
async function FetchPowerSystemById(power_id) {
    try {
        const response = await fetch(`https://localhost:7217/api/PowerSystem/${power_id}`);
        const data = await handleApiResponse(response);
        return data;
    } catch (err) {
        console.error("Error fetching power system by ID:", err);
        return null;
    }
}

// LOAD SELECTED POWER SYSTEM DETAILS
function LoadSelectedPowerSystemDetails(data) {
    const dropdown = document.getElementById("SelectedPowerSystemDropdown");
    dropdown.textContent = '';
    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Select a Power System for Details";
    dropdown.appendChild(defaultOption);

    data.forEach(powerSystem => {
        const option = document.createElement('option');
        option.value = powerSystem.power_id;
        option.textContent = powerSystem.name;
        dropdown.appendChild(option);
    });
}

// HANDLE SELECTED POWER SYSTEM CHANGE
document.getElementById("SelectedPowerSystemDropdown").addEventListener("change", async (e) => {
    const power_id = parseInt(e.target.value);
    const container = document.getElementById("SelectedPowerSystemDetails");
    container.textContent = '';
    if (!power_id) {
        container.textContent = 'Please select a Power System to see details.';
        return;
    }   
    const powerSystem = await FetchPowerSystemById(power_id);
    if (powerSystem) {
        const name = document.createElement("h2");
        name.textContent = `Name: ${powerSystem.name}`;
        container.appendChild(name);

        const origin = document.createElement("p");
        origin.textContent = `Origin: ${powerSystem.origin}`;
        container.appendChild(origin);
    }
});

// HANDLE CREATE FORM
document.getElementById("CreateForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const powerSystemData = {
        name: formData.get("name"),
        origin: formData.get("origin"),
        anime_id: formData.get("anime_id"),
        character_id: formData.get("character_id")
    };
const statusMessage = document.getElementById("creationStatus");
try{
    const newPowerSystem = await createPowerSystem(powerSystemData);
    // VALIDATION CHECK
    if(!powerSystemData.name || !powerSystemData.origin || isNaN(powerSystemData.anime_id)) {

        statusMessage.textContent = "Please fill in all fields correctly.";
        statusMessage.style.color = "red";
        statusMessage.style.fontWeight = "bold";

        return;
    }
    // SUCCESS MESSAGE AND UI UPDATE
    if (newPowerSystem) {
        statusMessage.textContent = "Power System created successfully.";
        statusMessage.style.color = "green";
        statusMessage.style.fontWeight = "bold";
        PowerSystemList.push(newPowerSystem);
        createPowerSystemCards(PowerSystemList);
        loadPowerSystemDropdown(PowerSystemList);
        populateDropDown(PowerSystemList);
        e.target.reset();
       
    }
    else {
        // FAILURE MESSAGE

        statusMessage.textContent = "Failed to create Power System.";
    }
} catch (error) {
    // ERROR MESSAGE
    statusMessage.textContent = "Error creating Power System.";
}
});

// HANDLE DELETE BUTTON
document.getElementById("DeleteButton").addEventListener("click", async (e) => {
    e.preventDefault();
    const dropdown = document.getElementById("PowerSystemdeletion");
    const power_id = parseInt(dropdown.value);
            const statusMessage = document.getElementById("deleteStatus");

    if (!power_id) {
        statusMessage.textContent = "Please select a Power System to delete.";
        statusMessage.style.color = "red";
        statusMessage.style.fontWeight = "bold";
        return;
    }
    statusMessage.textContent = "Power System deleted successfully.";
    statusMessage.style.color = "green";
    statusMessage.style.fontWeight = "bold";
    await deletePowerSystem(power_id);
});

// INITIALIZE
window.onload = async () => {
    const data = await fetchPowerSystemData();
    createPowerSystemCards(data);
    loadPowerSystemDropdown(data);
    LoadSelectedPowerSystemDetails(data);
    populateDropDown(data);
};

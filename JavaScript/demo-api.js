// Demo mode: stands in for the C# API so the site works without a server.
// Changes are saved in this visitor's browser only.
(() => {
    const STORE = "anime-demo-data";
    const KEYS = { Anime: "anime_id", Character: "character_id", PowerSystem: "power_id" };
    const REQUIRED = {
        Anime: ["title", "genre", "rating"],
        Character: ["name", "role", "anime_id"],
        PowerSystem: ["name", "origin", "anime_id", "character_id"]
    };
    const NUMBERS = ["rating", "anime_id", "character_id", "power_id"];
    let db = structuredClone(SEED);
    try { db = JSON.parse(localStorage.getItem(STORE)) || db; } catch {}

    const save = () => { try { localStorage.setItem(STORE, JSON.stringify(db)); } catch {} };
    const reply = (status, body) => new Response(body === undefined ? null : JSON.stringify(body),
        { status, headers: { "content-type": "application/json" } });

    window.fetch = async (url, options = {}) => {
        const [, table, id] = String(url).match(/\/api\/(\w+)(?:\/(\d+))?$/) || [];
        if (!db[table]) return reply(404);
        const key = KEYS[table];
        const method = options.method || "GET";
        const index = db[table].findIndex(row => row[key] === Number(id));
        if (id && index < 0) return reply(404);
        if (method === "GET") return reply(200, structuredClone(id ? db[table][index] : db[table]));

        let row;
        if (method !== "DELETE") {
            row = JSON.parse(options.body);
            if (REQUIRED[table].some(field => String(row[field] ?? "").trim() === "")) return reply(400);
            NUMBERS.filter(field => field in row).forEach(field => row[field] = Number(row[field]));
        }
        if (method === "POST") {
            row[key] = Math.max(0, ...db[table].map(r => r[key])) + 1;
            db[table].push(row);
        } else if (method === "PUT") {
            db[table][index] = { ...row, [key]: Number(id) };
        } else {
            db[table].splice(index, 1);
        }
        save();
        setTimeout(() => window.onload(), 100); // redraw cards and dropdowns
        return method === "POST" ? reply(201, row) : reply(204);
    };

    document.addEventListener("DOMContentLoaded", () => {
        const note = document.createElement("p");
        note.textContent = "Demo mode: your changes are saved only in this browser. ";
        const button = document.createElement("button");
        button.textContent = "Reset data";
        button.addEventListener("click", () => {
            try { localStorage.removeItem(STORE); } catch {}
            location.reload();
        });
        note.append(button);
        document.getElementById("navigation").after(note);
    });
})();

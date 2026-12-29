# Anime Database

A full-stack web app for browsing and managing anime, their characters and their power systems.

**[View the live demo](https://YOUR-USERNAME.github.io/anime-database/)**

## Features

- Browse anime with genre and rating
- Browse characters and power systems
- View the details of a selected entry
- Add, update and delete records

## Tech stack

| Layer | Technology |
|---|---|
| Front end | HTML, CSS, JavaScript |
| Back end | C#, ASP.NET Core Web API |
| Database | Microsoft SQL Server |
| API documentation | Swagger (development only) |

## About the live demo

GitHub Pages hosts static files only, so the demo does not run the C# API or SQL Server. A script (`JavaScript/demo-api.js`) simulates the API in the browser.

- Changes are saved only in your browser.
- **Reset data** restores the original records.

## API endpoints

The front end uses these routes. `{resource}` is `Anime`, `Character` or `PowerSystem`.

| Method | Route | Action |
|---|---|---|
| GET | `/api/{resource}` | List all records |
| GET | `/api/{resource}/{id}` | Get one record |
| POST | `/api/{resource}` | Create a record |
| PUT | `/api/{resource}/{id}` | Update a record |
| DELETE | `/api/{resource}/{id}` | Delete a record |

## Running the full version locally

**Requirements:** Visual Studio 2022, the .NET SDK and SQL Server Express.

1. Clone the repository.
2. Create the database by running `database.sql` in SQL Server Management Studio.
3. Update the connection string to match your SQL Server instance.
4. Open `AnimeApi.sln` and run the project with the **https** profile. The front end expects the API at `https://localhost:7217`.
5. Open the original front end's `index.html` in your browser.

## Future improvements

- Add authentication to protect create, update and delete
- Deploy the API and database online
- Show anime titles instead of ID numbers in the forms

## Author

**Your Name**, first-year Computer Science student seeking internship opportunities.
[LinkedIn](https://www.linkedin.com/in/YOUR-PROFILE) · [Email](mailto:you@example.com)

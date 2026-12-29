# Anime Database

A full-stack web application for browsing and managing anime, characters and power systems. It combines an HTML, CSS, and JavaScript front end with a C# ASP.NET Core REST API and a Microsoft SQL Server database.

Building this project helped me develop practical full-stack skills, from designing pages to connecting them to an API and a relational database.

**[View the live demo](https://luraab.github.io/AnimeWebpage/)**

## Contents

- [Screenshots](#screenshots)
- [Features](#features)
- [Technology stack](#technology-stack)
- [About the live demo](#about-the-live-demo)
- [Project structure](#project-structure)
- [API endpoints](#api-endpoints)
- [Running the full version locally](#running-the-full-version-locally)
- [What I learned](#what-i-learned)
- [Future improvements](#future-improvements)
- [Author](#author)

## Screenshots

### Anime browsing page

<img width="1037" height="583" alt="image" src="https://github.com/user-attachments/assets/1d4e4479-bdc9-4b4c-9c8b-0ca8e4293849" />


### Character browsing page

_Screenshot coming soon._

### Power systems page

<img width="1076" height="647" alt="image" src="https://github.com/user-attachments/assets/3878bb6e-68c9-4fe2-8866-bed9c1c29fb0" />


### Add and update forms

<img width="321" height="382" alt="image" src="https://github.com/user-attachments/assets/9ae5deac-2bfc-4698-ab9b-dc8bf5a1d844" />

## Features

- **Browse** anime, characters and power systems
- **View details** of a selected entry
- **Create** new records
- **Read** records displayed as cards
- **Update** existing records
- **Delete** records

## Technology stack

| Area | Technology |
|---|---|
| Front end | HTML, CSS, JavaScript |
| Back end | C#, ASP.NET Core Web API (REST) |
| Database | Microsoft SQL Server |
| API documentation | Swagger (development environment only) |

## About the live demo

GitHub Pages hosts only static files, so the live demo does not run the C# API or SQL Server. Instead, `JavaScript/demo-api.js` simulates the back-end API in the browser.

- Changes are stored locally in your browser.
- **Reset data** restores the original demo records.

## Project structure

The website files are organized as follows:

```text
.
├── index.html
├── HtmlPages/
│   ├── Anime.html
│   ├── Characters.html
│   └── PowerSystem.html
├── JavaScript/
│   ├── Characters.js
│   ├── JS.js
│   ├── PowerSystem.js
│   ├── data.js
│   └── demo-api.js
├── Styles/
│   ├── CharactersStyles.css
│   ├── MainWebpageStyles.css
│   ├── PowerSystemStyles.css
│   └── Styles.css
└── README.md
```

## API endpoints

`{resource}` is `Anime`, `Character` or `PowerSystem`.

| Method | Route | Action |
|---|---|---|
| GET | `/api/{resource}` | List all records |
| GET | `/api/{resource}/{id}` | Get one record |
| POST | `/api/{resource}` | Create a record |
| PUT | `/api/{resource}/{id}` | Update a record |
| DELETE | `/api/{resource}/{id}` | Delete a record |

## Running the full version locally

### Requirements

- Visual Studio 2022
- .NET SDK
- SQL Server Express
- SQL Server Management Studio

### Setup

1. **Clone the repository. ** ****

   ```bash
   git clone https://github.com/YOUR-USERNAME/anime-database.git
   ```

2. **Create the database. **** Run `database.sql` in SQL Server Management Studio.
3. **Set the connection string** to match your SQL Server instance.
4. **Start the API.** Open `AnimeApi.sln` and run the project with the **https** profile. The API is expected at `https://localhost:7217`.
5. **Switch the front end to the real API. ** **** In the three files in `HtmlPages/`, remove the line that loads `demo-api.js`.
6. **Open `index.html`** in your browser.

## What I learned

- Building and consuming REST APIs
- Connecting a front end to a back end
- Working with a relational database in SQL Server
- Implementing CRUD operations
- Using JavaScript to display and manage data dynamically
- Troubleshooting application integration

## Future improvements

**User experience**

- Show names instead of ID numbers in forms
- Add search and filtering
- Improve the mobile layout

**Reliability and security**

- Add authentication for create, update, and delete actions
- Strengthen form validation
- Write API tests

**Deployment**

- Deploy the API and database online

## Author

**Lucas Raab**

Computer Science student seeking a software engineering internship.

- LinkedIn: [View my profile](https://www.linkedin.com/in/lucas-raab-b35234376/)
- Email: [Luraab07@gmail.com)](Luraab07@gmail.com)

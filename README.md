# Dune — Axios × Vue

A small Vue 3 app that fetches the *Dune* films from [The Movie Database (TMDB)](https://www.themoviedb.org/) API with Axios and shows them as a poster grid, sorted by release year.

It searches TMDB for "dune" and keeps three films (TMDB IDs `438631`, `693134` and `1170608`). For each one it shows the poster, the original title and the release year.

## Tech stack

- [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`)
- [Vite](https://vite.dev/)
- [Axios](https://axios-http.com/) for HTTP requests
- [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite`
- Custom fonts: Dune Rise and JetBrains Mono

## Requirements

- Node.js `^22.18.0` or `>=24.12.0`
- A TMDB account with an API Read Access Token (v4 auth). You can get one in your [TMDB API settings](https://www.themoviedb.org/settings/api).

## Getting started

1. Install the dependencies:

   ```sh
   npm install
   ```

2. Create a `.env` file at the project root:

   ```env
   VITE_API_URL=https://api.themoviedb.org/3/search/movie?query=dune&include_adult=false&language=en-US&page=1
   VITE_API_KEY=your_tmdb_read_access_token
   ```

   `VITE_API_KEY` is sent as a `Bearer` token in the `Authorization` header. `.env` is in `.gitignore`, so don't commit it.

3. Start the dev server:

   ```sh
   npm run dev
   ```

## Scripts

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Starts the Vite dev server with hot reload    |
| `npm run build`   | Builds the app for production into `dist/`    |
| `npm run preview` | Serves the production build locally           |

## Project structure

```
src/
├── App.vue               # Root component, renders Main
├── main.js               # App entry point, imports the global CSS
├── components/
│   ├── Header.vue
│   ├── Main.vue          # Fetches the films from TMDB and renders the grid
│   └── Footer.vue
└── static/
    ├── css/index.css     # Tailwind import, theme colours and fonts
    └── fonts/            # Dune Rise, JetBrains Mono
```

## Note on the API key

Vite inlines every `VITE_*` variable into the client bundle, so the TMDB token is visible to anyone who opens the built site. That's fine for local development or a personal demo. For a public deployment, put the request behind a small backend or serverless proxy.

## Credits

Film data and posters come from [TMDB](https://www.themoviedb.org/). This product uses the TMDB API but is not endorsed or certified by TMDB.

# 🎬 MovieVerse

A Netflix-inspired movie discovery app built with React.js and the OMDb API. Search movies, TV series and episodes, view details, and save your favorites.

## Features

- Search movies, series, and episodes
- Filter by type (Movies / Series / Episodes)
- Save favorites (saved in browser, stays even after refresh)
- Movie details popup with poster, year, and type
- Fully responsive, dark Netflix-style UI

## 🛠️ Tech Stack

- **Frontend:** React.js, React Router
- **Styling:** Tailwind CSS
- **Icons:** Lucide React, React Icons
- **API:** [OMDb API](https://www.omdbapi.com/)
- **Build Tool:** Vite

## 📂 Project Structure

src/
├── components/ # Reusable UI components (Navbar, Hero, MovieCard, etc.)
├── context/ # Global state (FavoriteContext)
├── hooks/ # Custom hooks (useFavorites)
├── pages/ # Route-level pages (Home, Favorites)
├── services/ # API calls (omdbApi.js)
├── App.jsx # App routes
└── main.jsx # Entry point

### Installation

1. Install dependencies
```bash
   npm install
```

2. Create a `.env` file in the root directory and add your API key

VITE_OMDB_API_KEY=your_api_key_here


3. Start the development server
```bash
   npm run dev
```

## 📦 Build for Production

```bash
npm run build
```

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `VITE_OMDB_API_KEY` | Your OMDb API key |

## 👤 Author

**Ayush Kumar Yadav**

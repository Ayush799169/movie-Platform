import { createContext, useEffect, useState } from "react";

export const FavoriteContext = createContext();

export default function FavoriteProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("movieverse-favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("movieverse-favorites", JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = (id) => {
    return favorites.some((movie) => movie.imdbID === id);
  };

  const addFavorite = (movie) => {
    if (!isFavorite(movie.imdbID)) {
      setFavorites((prev) => [...prev, movie]);
    }
  };

  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((movie) => movie.imdbID !== id));
  };

  const toggleFavorite = (movie) => {
    if (isFavorite(movie.imdbID)) {
      removeFavorite(movie.imdbID);
    } else {
      addFavorite(movie);
    }
  };

  return (
    <FavoriteContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoriteContext.Provider>
  );
}

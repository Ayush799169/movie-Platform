import { Heart } from "lucide-react";
import useFavorites from "../hooks/useFavorites";

export default function FavoriteButton({ movie }) {
  const { isFavorite, toggleFavorite } = useFavorites();

  const favorite = isFavorite(movie.imdbID);

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        toggleFavorite(movie);
      }}
      className="absolute top-3 right-3 z-20 p-2 rounded-full
      bg-black/60 backdrop-blur
      hover:bg-red-600
      transition-all duration-300
      cursor-pointer"
    >
      <Heart
        size={22}
        className={`transition ${
          favorite
            ? "fill-red-500 text-red-500"
            : "text-white"
        }`}
      />
    </button>
  );
}
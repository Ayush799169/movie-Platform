import { Calendar, Film, Eye } from "lucide-react";
import FavoriteButton from "./FavoriteButton";

export default function MovieCard({ movie, onClick }) {
  const poster =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : "https://placehold.co/400x600?text=No+Image";

  return (
    <div
      onClick={() => onClick(movie)}
      className="group relative overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 cursor-pointer
      hover:border-red-600 hover:shadow-2xl hover:shadow-red-600/30
      transition-all duration-500"
    >
      <div className="relative overflow-hidden">
        <img
          src={poster}
          alt={movie.Title}
          className="w-full h-[420px]object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to- not-first:t from-black via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

        <FavoriteButton movie={movie} />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-20 group-hover:translate-y-0 transition-all duration-500">
        <h2 className="text-white text-xl font-bold line-clamp-1">
          {movie.Title}
        </h2>

        <div className="flex items-center gap-5 mt-3 text-gray-300 text-sm">
          <span className="flex items-center gap-2">
            <Calendar size={15} />
            {movie.Year}
          </span>

          <span className="flex items-center gap-2 capitalize">
            <Film size={15} />
            {movie.Type}
          </span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onClick(movie);
          }}
          className="mt-5 w-full bg-red-600 hover:bg-red-700 rounded-xl py-3 flex items-center justify-center gap-2 font-semibold transition cursor-pointer"
        >
          <Eye size={18} />
          View Details
        </button>
      </div>
    </div>
  );
}

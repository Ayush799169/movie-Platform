import { X, Calendar, Star, Clock, Globe, Film } from "lucide-react";

export default function MovieModal({ movie, onClose }) {
  if (!movie) return null;

  const poster =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : "https://placehold.co/400x600?text=No+Image";

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl bg-slate-900 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-red-600 hover:bg-red-700 rounded-full p-2 transition cursor-pointer z-20"
        >
          <X size={22} className="text-white" />
        </button>

        <div className="grid md:grid-cols-2">

          {/* Poster */}
          <div>
            <img
              src={poster}
              alt={movie.Title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="p-8 text-white">

            <h1 className="text-4xl font-bold mb-3">
              {movie.Title}
            </h1>

            <div className="flex flex-wrap gap-4 text-sm text-gray-300 mb-6">

              <span className="flex items-center gap-2">
                <Calendar size={16} />
                {movie.Year}
              </span>

              <span className="flex items-center gap-2">
                <Film size={16} />
                {movie.Type}
              </span>

              <span className="flex items-center gap-2">
                <Star size={16} className="text-yellow-400" />
                {movie.imdbRating || "N/A"}
              </span>

            </div>

            <div className="space-y-4 text-gray-300">

              <p>
                <span className="text-white font-semibold">
                  Genre:
                </span>{" "}
                {movie.Genre || "N/A"}
              </p>

              <p className="flex items-center gap-2">
                <Clock size={16} />
                {movie.Runtime || "N/A"}
              </p>

              <p className="flex items-center gap-2">
                <Globe size={16} />
                {movie.Language || "N/A"}
              </p>

              <p>
                <span className="text-white font-semibold">
                  Director:
                </span>{" "}
                {movie.Director || "N/A"}
              </p>

              <p>
                <span className="text-white font-semibold">
                  Actors:
                </span>{" "}
                {movie.Actors || "N/A"}
              </p>

              <p className="leading-7">
                <span className="text-white font-semibold">
                  Plot:
                </span>{" "}
                {movie.Plot || "No description available."}
              </p>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
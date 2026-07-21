import { Film, PlayCircle, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0  bg-gradient- to-br from-red-900/30 via-slate-950 to-black"></div>

      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-red-600/20 blur-3xl"></div>

      <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-red-600/20 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-red-600/20 text-red-400 px-4 py-2 rounded-full border border-red-600/30">
          <Film size={18} />

          <span className="text-sm font-semibold">
            Unlimited Movies & Series
          </span>
        </div>

        <h1 className="mt-8 text-5xl md:text-7xl font-extrabold leading-tight">
          Discover Your
          <span className="block text-red-500">Favorite Movies</span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-300 leading-8">
          Search millions of movies, TV series and episodes. Save your
          favourites and explore detailed information with a beautiful
          Netflix-inspired interface.
        </p>

        <div className="mt-10 flex justify-center gap-4 flex-wrap">
          <button className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-7 py-3 rounded-xl font-semibold transition">
            <PlayCircle size={22} />
            Explore Movies
          </button>

          <button className="flex items-center gap-2 border border-slate-600 hover:border-red-500 hover:text-red-400 px-7 py-3 rounded-xl transition">
            <Star size={20} />
            Top Rated
          </button>
        </div>
      </div>
    </section>
  );
}

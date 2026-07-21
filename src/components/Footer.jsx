import { Film, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10">
       
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div>
            <div className="flex items-center gap-2 text-2xl font-bold">
              <Film className="text-red-500" />

              <span className="text-white">Movie</span>
              <span className="text-red-500">Verse</span>
            </div>

            <p className="text-gray-400 mt-3 max-w-sm">
              Search your favourite movies and series, explore details and save
              them to your personal favourites list.
            </p>
          </div>

          
          <div className="flex gap-6 text-gray-400">
            <a href="/" className="hover:text-red-500 transition">
              Home
            </a>

            <a href="/favorites" className="hover:text-red-500 transition">
              Favorites
            </a>
          </div>
        </div>

  
        <div className="border-t border-slate-800 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} MovieVerse. All Rights Reserved.
          </p>

          <p className="flex items-center gap-2 text-gray-500 text-sm">
            Made with
            <Heart size={16} className="text-red-500 fill-red-500" />
            using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

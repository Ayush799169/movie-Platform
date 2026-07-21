import { Link, NavLink } from "react-router-dom";
import { Film, Heart } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
          <Film className="text-red-500" size={28} />
          <span className="text-white">Movie</span>
          <span className="text-red-500">Verse</span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-8">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition ${
                isActive ? "text-red-500" : "text-gray-300 hover:text-red-500"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `flex items-center gap-2 transition ${
                isActive ? "text-red-500" : "text-gray-300 hover:text-red-500"
              }`
            }
          >
            <Heart size={18} />
            Favorites
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

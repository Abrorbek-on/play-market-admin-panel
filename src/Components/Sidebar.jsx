import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Gamepad2,
  Smartphone,
  BookOpen,
  Baby,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export default function Sidebar() {
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    
    <div className="h-screen w-64 bg-gray-900 text-white flex flex-col p-4">
      <h1 className="text-2xl font-bold mb-6 text-center">Play Market</h1>

      <nav className="flex flex-col gap-2">
        <div>
          <button
            onClick={() => toggleMenu("games")}
            className="w-full flex items-center justify-between p-2 rounded-md hover:bg-gray-700 transition"
          >
            <div className="flex items-center gap-3">
              <Gamepad2 size={20} />
              <span>Games</span>
            </div>
            {openMenu === "games" ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>

          {openMenu === "games" && (
            <div className="ml-8 mt-2 flex flex-col gap-2">
              <NavLink to="/games/top" className="p-2 rounded-md text-sm hover:bg-gray-700">🔥 Top Games</NavLink>
              <NavLink to="/games/new" className="p-2 rounded-md text-sm hover:bg-gray-700">🆕 New Games</NavLink>
              <NavLink to="/games/last" className="p-2 rounded-md text-sm hover:bg-gray-700">🎯 Last Added</NavLink>
            </div>
          )}
        </div>

        <div>
          <button
            onClick={() => toggleMenu("apps")}
            className="w-full flex items-center justify-between p-2 rounded-md hover:bg-gray-700 transition"
          >
            <div className="flex items-center gap-3">
              <Smartphone size={20} />
              <span>Apps</span>
            </div>
            {openMenu === "apps" ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>

          {openMenu === "apps" && (
            <div className="ml-8 mt-2 flex flex-col gap-2">
              <NavLink to="/apps/top" className="p-2 rounded-md text-sm hover:bg-gray-700">🚀 Top Apps</NavLink>
              <NavLink to="/apps/new" className="p-2 rounded-md text-sm hover:bg-gray-700">✨ New Apps</NavLink>
              <NavLink to="/apps/last" className="p-2 rounded-md text-sm hover:bg-gray-700">📱 Last Added</NavLink>
            </div>
          )}
        </div>

        <div>
          <button
            onClick={() => toggleMenu("books")}
            className="w-full flex items-center justify-between p-2 rounded-md hover:bg-gray-700 transition"
          >
            <div className="flex items-center gap-3">
              <BookOpen size={20} />
              <span>Books</span>
            </div>
            {openMenu === "books" ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>

          {openMenu === "books" && (
            <div className="ml-8 mt-2 flex flex-col gap-2">
              <NavLink to="/books/top" className="p-2 rounded-md text-sm hover:bg-gray-700">📖 Top Books</NavLink>
              <NavLink to="/books/new" className="p-2 rounded-md text-sm hover:bg-gray-700">🆕 New Books</NavLink>
              <NavLink to="/books/last" className="p-2 rounded-md text-sm hover:bg-gray-700">📚 Last Added</NavLink>
            </div>
          )}
        </div>

        <div>
          <button
            onClick={() => toggleMenu("kids")}
            className="w-full flex items-center justify-between p-2 rounded-md hover:bg-gray-700 transition"
          >
            <div className="flex items-center gap-3">
              <Baby size={20} />
              <span>Kids</span>
            </div>
            {openMenu === "kids" ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>

          {openMenu === "kids" && (
            <div className="ml-8 mt-2 flex flex-col gap-2">
              <NavLink to="/kids/top" className="p-2 rounded-md text-sm hover:bg-gray-700">🎮 Top Kids</NavLink>
              <NavLink to="/kids/new" className="p-2 rounded-md text-sm hover:bg-gray-700">🧸 New Kids</NavLink>
              <NavLink to="/kids/last" className="p-2 rounded-md text-sm hover:bg-gray-700">🍼 Last Added</NavLink>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}

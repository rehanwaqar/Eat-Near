import React from "react";

function NavBar({ setSearchText, darkMode, setDarkMode }) {
  return (
    <nav
      className="
      w-full
      bg-white
      dark:bg-gray-900
      border-b
      dark:border-gray-700
      px-6
      py-4
      flex
      items-center
      shadow-sm
      "
    >
      {/* Logo */}

      <h1
        className="
        text-3xl
        font-extrabold
        bg-gradient-to-r
        from-slate-800
        via-slate-600
        to-emerald-600
        bg-clip-text
        text-transparent
        whitespace-nowrap
        dark:from-white
        dark:via-gray-300
        dark:to-emerald-400
        "
      >
        Eat Near
      </h1>

      {/* Search */}

      <div
        className="
        ml-auto
        w-80
        "
      >
        <input
          type="text"
          placeholder="Search restaurants..."
          onChange={(e) => setSearchText(e.target.value)}
          className="
          w-full
          border
          dark:border-gray-700
          rounded-full
          px-5
          py-3
          outline-none
          text-gray-700
          dark:text-white
          dark:bg-gray-800
          placeholder-gray-400
          focus:ring-2
          focus:ring-emerald-400
          transition
          "
        />
      </div>

      {/* Right Buttons */}

      <div
        className="
        flex
        items-center
        gap-3
        ml-5
        "
      >
        {/* Dark Mode Button */}

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="
          w-11
          h-11
          border
          dark:border-gray-700
          rounded-full
          hover:bg-emerald-50
          dark:hover:bg-gray-800
          transition
          "
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

        {/* Reset Button */}

        <button
          className="
          w-11
          h-11
          border
          dark:border-gray-700
          rounded-full
          hover:bg-emerald-50
          dark:hover:bg-gray-800
          transition
          "
        >
          ↶
        </button>

        {/* Add Restaurant */}

        <button
          className="
          bg-emerald-600
          text-white
          rounded-full
          px-5
          py-3
          font-semibold
          hover:bg-emerald-700
          transition
          hover:scale-105
          "
        >
          + Add a place
        </button>
      </div>
    </nav>
  );
}

export default NavBar;

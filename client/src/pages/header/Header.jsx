import React, { useContext } from "react";
import ThemeContext from "../../theme/ThemeContext";
import logo from "../../assets/SVG/Asset 1.svg";

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="sticky top-0 z-50 bg-light-background dark:bg-dark-background">
      <header className="bg-light-surface dark:bg-dark-surface text-light-textPrimary dark:text-dark-textPrimary flex justify-between items-center px-6 py-4 m-4 mb-0 rounded-lg shadow-md transition-colors duration-300">
        
        {/* Logo */}
        <div className="flex items-center">
          <img src={logo} alt="My logo" className="h-10" />
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-light-accent dark:border-dark-accent bg-light-background dark:bg-dark-background hover:opacity-90 transition"
          aria-label="Toggle Theme"
        >
          {theme === "dark" ? (
            <span className="text-lg font-semibold">🌙</span>
          ) : (
            <span className="text-lg font-semibold">☀️</span>
          )}
        </button>
      </header>
    </div>
  );
}

export default Header;

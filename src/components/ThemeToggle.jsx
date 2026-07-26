import { FaMoon, FaSun } from "react-icons/fa";

function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <div className="theme-toggle">
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="theme-btn"
      >
        {darkMode ? <FaSun /> : <FaMoon />}

        {darkMode ? " Light Mode" : " Dark Mode"}
      </button>
    </div>
  );
}

export default ThemeToggle;
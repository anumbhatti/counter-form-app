import { FaReact } from "react-icons/fa";

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <FaReact className="react-icon" />
        <h1>React Counter & Form Handling</h1>
      </div>

      <p className="subtitle">
        A modern React application demonstrating Counter,
        Form Handling, Validation and State Management using
        React Hooks.
      </p>
    </header>
  );
}

export default Header;
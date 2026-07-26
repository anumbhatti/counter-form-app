import { FaReact, FaHeart } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <p>

        <FaReact className="footer-react" />

        Built with React.js

        <FaHeart className="footer-heart" />

        by <strong>Anum Sanaullah</strong>

      </p>

    </footer>
  );
}

export default Footer;
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Xtras</div>

      <div className="navLinks">
        <a href="#">Για επιχειρήσεις</a>
        <a href="#">Για εργαζόμενους</a>
        <a href="#">Πώς λειτουργεί</a>
      </div>

      <div className="navButtons">
        <button className="loginBtn">Σύνδεση</button>
        <Link to="/register" className="registerBtn">
            Εγγραφή
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
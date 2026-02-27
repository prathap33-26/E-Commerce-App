import { useNavigate, Link } from "react-router-dom";
import logo from "../Images/logo-removebg-preview.png";
import "../Styles/Navbar.css";

function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
    alert("Logout successful");
    navigate("/");
  };

  return (
    <div className="navbar">
      <div className="nav-left">
        <Link to="/products">
          <img src={logo} width={130} alt="logo" />
        </Link>
      </div>

      <div className="nav-center">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/products" className="nav-link">Products</Link>
        <Link to="/cart" className="nav-link">Cart</Link>
      </div>

      <div className="nav-right">
        {user ? (
          <button className="nav-btn logout" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <button
            className="nav-btn login"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        )}
      </div>
    </div>
  );
}

export default Navbar;

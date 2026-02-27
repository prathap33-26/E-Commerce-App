import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Styles/Login.css";

function Login({ setUser }) {
    const Navigate=useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      user => user.email === email && user.password === password
    );

    if (!validUser) {
      alert("Invalid Email or Password");
      return;
    }

    localStorage.setItem("loggedInUser", JSON.stringify(validUser));
    setUser(validUser);     
    alert("Login successful");
    Navigate("/products");
  };

  return (
<div id="login">
  <div className="login-box">
    <h1 id="login-h1">Login</h1>

    <input
      className="login-input"
      type="email"
      placeholder="Email"
      value={email}
      onChange={e => setEmail(e.target.value)}
    />

    <input
      className="login-input"
      type="password"
      placeholder="Password"
      value={password}
      onChange={e => setPassword(e.target.value)}
    />

    <button onClick={handleLogin} id="login-btn">Login</button>

    <Link to="/Signup">Don't have an Account</Link>
  </div>
</div>
  );
}

export default Login;

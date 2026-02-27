import { useState } from "react";
import { Link } from "react-router-dom";
import "../Styles/Signup.css";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const userExist = users.find(user => user.email === email);
    if (userExist) {
      alert("User already exists");
      return;
    }

    users.push({ name, email, phone, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful!");
    setName("");
    setEmail("");
    setPhone("");
    setPassword("");
  };

  return (
    <div id="signup">
      <div className="signup-box">
        <h1 id="signup-h1">Signup</h1>

        <input
          className="signup-input"
          type="text"
          placeholder="Enter the Username"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          className="signup-input"
          type="email"
          placeholder="Enter the Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          className="signup-input"
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={e => setPhone(e.target.value)}
        />

        <input
          className="signup-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <Link to="/Login"><button id="signup-btn" onClick={handleSignup}>
          Signup
        </button></Link>

        <Link to="/Login">Already have an Account?</Link>
      </div>
    </div>
  );
}

export default Signup;

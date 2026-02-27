import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Login from "./pages/Login";
import Products from "./pages/Products";
import Signup from "./pages/Signup";
import Landing from "./components/Landing";

function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("loggedInUser"))
  );

  return (
    <BrowserRouter>
      <Routes>
         
        <Route path="/" element={<Landing/>} />
        <Route path="/Signup" element={<Signup/>}/>
        <Route path="/login" element={<Login setUser={setUser} />} />

        <Route
          path="/products"
          element={<Products user={user} setUser={setUser} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

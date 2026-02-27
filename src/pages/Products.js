import { useState } from "react";
import product from "../data/Productsdata";
import Navbar from "../components/Navbar";
import Fashion from "../Images/categories/fashion1.jpg";
import mobiles from "../Images/categories/mobiles.jpg";
import electronics from "../Images/categories/electronics.jpg";
import sports from "../Images/categories/sports.jpg";
import home from "../Images/categories/home.jpg";
import all from "../Images/categories/all.jpg";
import "../Styles/Products.css";

function Products() {
    const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("loggedInUser"))
  );
  const [category, setCategory] = useState("All");

  const filteredProducts = category === "All"
      ? product
      : product.filter(p => p.category === category);

  return (
    <div className="products-page">
      <Navbar user={user} setUser={setUser} />

      <div className="category-bar">
        <button onClick={() => setCategory("All")}><img src={all} alt="all"/>All</button>
        <button onClick={() => setCategory("Mobiles")}><img src={mobiles} alt="mobiles"/>Mobiles</button>
        <button onClick={() => setCategory("Electronics")}><img src={electronics} alt="electronucs"/>Electronics</button>
        <button onClick={() => setCategory("Fashion")}><img src={Fashion} alt="fashion"/>Fashion</button>
        <button onClick={() => setCategory("Sports")}><img src={sports} alt="sports"/>Sports</button>
        <button onClick={() => setCategory("Home Appliances")}><img src={home} alt="home"/>Home Appliances</button>
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt=""/>
            <p><b>{product.name}</b></p>
            <p>{product.details}</p>
            <p>Price: ₹{product.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;

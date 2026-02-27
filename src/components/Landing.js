import Navbar from "../components/Navbar";
import offers from "../data/Offersdata";
import topBuys from "../data/Topbuysdata";
import { Link } from "react-router-dom";
import "../Styles/Landing.css";

function Landing() {
  return (
    <div className="landing">
      <Navbar />

      <section className="hero">
        <h1>Welcome to EasyBuy </h1>
        <p>Shop Smart. Shop Easy.</p>
        <p>Best deals on Electronics, Fashion & More</p>

        <Link to="/products">
          <button>Explore Products</button>
        </Link>
      </section>

      <section className="offers">
        <h2>Today’s Best Offers</h2>

        <div className="offer-list">
          {offers.map((offer) => (
            <div className="offer-card" key={offer.id}>
              <h3>{offer.title}</h3>
              <p>{offer.description}</p>
              <Link to="/products">
                <button>Shop Now</button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="topbuys">
        <h2>Top Buys</h2>

        <div className="topbuys-list">
          {topBuys.map((item) => (
            <div className="topbuy-card" key={item.id}>
              <p><b>{item.name}</b></p>
              <p>₹{item.price}</p>
              <Link to="/products">
                <button>View Product</button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="why">
        <h2>Why EasyBuy?</h2>
        <ul>
          <li>Fast Delivery</li>
          <li>Best Prices</li>
          <li>Secure Payments</li>
          <li>Easy Returns</li>
        </ul>
      </section>
    </div>
  );
}
export default Landing;
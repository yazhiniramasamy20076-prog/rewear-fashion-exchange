
import { useNavigate } from "react-router-dom";
import {
  Leaf, Search, Heart, ShoppingBag, ArrowRight, Repeat, Tag
} from "lucide-react";
import "./BuyerDashboard.css";

function BuyerDashboard() {
  const navigate = useNavigate();

  const switchMode = () => {
    localStorage.setItem("userMode", "seller");
    navigate("/seller");
  };

  return (
    <div className="buyer-page">
      <header className="buyer-navbar">
        <div className="buyer-logo">
          <Leaf size={27} /> REWEAR
        </div>

        <div className="buyer-nav-links">
          <button onClick={() => navigate("/browse")}>Browse Clothes</button>
          <button onClick={() => navigate("/wishlist")}>Wishlist</button>
          <button onClick={() => navigate("/exchanges")}>My Exchanges</button>
        </div>

        <button className="buyer-switch" onClick={switchMode}>
          <Tag size={17} /> Switch to Selling
        </button>
      </header>

      <main className="buyer-main">
        <section className="buyer-hero">
          <div>
            <span className="buyer-eyebrow">THE REWEAR MARKETPLACE</span>
            <h1>Find something you’ll love. <span>Give fashion a second life.</span></h1>
            <p>Discover pre-loved fashion and make more sustainable choices.</p>
            <button onClick={() => navigate("/browse")}>
              Explore Clothes <ArrowRight size={18} />
            </button>
          </div>
          <div className="buyer-hero-icon">
            <ShoppingBag size={100} strokeWidth={1.2} />
          </div>
        </section>

        <section className="buyer-welcome">
          <div>
            <h2>Your sustainable wardrobe starts here 🌿</h2>
            <p>Browse unique pieces, save your favourites and exchange with the community.</p>
          </div>
          <button onClick={() => navigate("/browse")}>
            Browse Marketplace
          </button>
        </section>

        <section className="buyer-feature-grid">
          <button onClick={() => navigate("/browse")} className="buyer-feature">
            <Search size={27} />
            <h3>Discover Clothes</h3>
            <p>Explore available clothing from the ReWear community.</p>
          </button>

          <button onClick={() => navigate("/wishlist")} className="buyer-feature">
            <Heart size={27} />
            <h3>Your Wishlist</h3>
            <p>Keep your favourite finds in one place.</p>
          </button>

          <button onClick={() => navigate("/exchanges")} className="buyer-feature">
            <Repeat size={27} />
            <h3>My Exchanges</h3>
            <p>Follow the progress of your exchange requests.</p>
          </button>
        </section>
      </main>
    </div>
  );
}

export default BuyerDashboard;

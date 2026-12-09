
import { useNavigate } from "react-router-dom";
import {
  Leaf, LayoutDashboard, PlusCircle, Package,
  Repeat, ShoppingBag, ArrowRight
} from "lucide-react";
import "./SellerDashboard.css";

function SellerDashboard() {
  const navigate = useNavigate();

  const switchMode = () => {
    localStorage.setItem("userMode", "buyer");
    navigate("/buyer");
  };

  return (
    <div className="seller-page">
      <aside className="seller-sidebar">
        <div className="seller-logo">
          <Leaf size={27} /> REWEAR
        </div>

        <p className="seller-menu-title">SELLER MENU</p>

        <button className="seller-menu active">
          <LayoutDashboard size={19} /> Dashboard
        </button>

        <button className="seller-menu" onClick={() => navigate("/add-listing")}>
          <PlusCircle size={19} /> Add Product
        </button>

        <button className="seller-menu" onClick={() => navigate("/my-products")}>
          <Package size={19} /> My Listings
        </button>

        <button className="seller-menu" onClick={() => navigate("/exchanges")}>
          <Repeat size={19} /> Exchange Requests
        </button>

        <button className="seller-menu" onClick={switchMode}>
          <ShoppingBag size={19} /> Switch to Buying
        </button>
      </aside>

      <main className="seller-main">
        <header className="seller-topbar">
          <div>
            <span>SELLER WORKSPACE</span>
            <h1>Seller Dashboard</h1>
          </div>
          <button onClick={() => navigate("/add-listing")}>
            <PlusCircle size={18} /> Add New Product
          </button>
        </header>

        <section className="seller-hero">
          <div>
            <span>SELL RESPONSIBLY</span>
            <h2>Give your clothes a new story.</h2>
            <p>List your pre-loved fashion and help make the world more sustainable.</p>
            <button onClick={() => navigate("/add-listing")}>
              Create a Listing <ArrowRight size={18} />
            </button>
          </div>
          <Leaf size={85} />
        </section>

        <section className="seller-stats">
          <div className="seller-stat">
            <Package size={25} />
            <span>Total Listings</span>
            <strong>—</strong>
          </div>
          <div className="seller-stat">
            <ShoppingBag size={25} />
            <span>Available Products</span>
            <strong>—</strong>
          </div>
          <div className="seller-stat">
            <Repeat size={25} />
            <span>Exchange Requests</span>
            <strong>—</strong>
          </div>
        </section>

        <section className="seller-listings">
          <div>
            <h2>Manage Your Products</h2>
            <p>Keep track of the clothes you have listed on ReWear.</p>
          </div>
          <button onClick={() => navigate("/my-products")}>
            View My Listings <ArrowRight size={17} />
          </button>
        </section>
      </main>
    </div>
  );
}

export default SellerDashboard;


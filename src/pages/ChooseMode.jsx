
import { useNavigate } from "react-router-dom";
import { Leaf, ShoppingBag, Tag, ArrowRight } from "lucide-react";
import "./ChooseMode.css";

function ChooseMode() {
  const navigate = useNavigate();

  const selectMode = (mode) => {
  localStorage.setItem("userMode", mode);
  navigate(mode === "buyer" ? "/buyer" : "/seller");
};
  return (
    <div className="mode-page">
      <header className="mode-header">
        <div className="mode-logo">
          <Leaf size={28} />
          <span>REWEAR</span>
        </div>
        <span className="mode-tagline">Fashion with a purpose 🌿</span>
      </header>

      <main className="mode-content">
        <span className="mode-label">WELCOME TO REWEAR</span>
        <h1>How would you like to use ReWear?</h1>
        <p className="mode-description">
          Choose how you want to get started. You can always switch
          between buying and selling later.
        </p>

        <div className="mode-cards">
          <button
            className="mode-card"
            onClick={() => selectMode("buyer")}
          >
            <div className="mode-icon">
              <ShoppingBag size={35} />
            </div>
            <h2>I want to Buy</h2>
            <p>
              Explore pre-loved fashion, discover unique clothes
              and exchange items with other users.
            </p>
            <span className="mode-action">
              Explore Clothes <ArrowRight size={18} />
            </span>
          </button>

          <button
            className="mode-card"
            onClick={() => selectMode("seller")}
          >
            <div className="mode-icon">
              <Tag size={35} />
            </div>
            <h2>I want to Sell</h2>
            <p>
              Give your unused clothes a second life by listing
              them for other people to discover.
            </p>
            <span className="mode-action">
              Add a Listing <ArrowRight size={18} />
            </span>
          </button>
        </div>

        <p className="mode-note">
          ♻️ One account. Two possibilities. A more sustainable future.
        </p>
      </main>
    </div>
  );
}

export default ChooseMode;

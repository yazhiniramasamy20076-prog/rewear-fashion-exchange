
import {
  Shirt,
  Repeat,
  Heart,
  Leaf,
  ArrowRight,
  Plus,
  Sparkles
} from "lucide-react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import SystemBanner from "../components/SystemBanner";

import "./Dashboard.css";

function Dashboard({ onNavigate }) {

  const stats = [
    {
      title: "Available Clothes",
      value: "128",
      description: "Pre-loved fashion items",
      icon: Shirt,
      color: "green"
    },
    {
      title: "My Exchanges",
      value: "12",
      description: "Total exchange activities",
      icon: Repeat,
      color: "sage"
    },
    {
      title: "Wishlist",
      value: "08",
      description: "Items saved for later",
      icon: Heart,
      color: "pink"
    },
    {
      title: "Eco Impact",
      value: "24 kg",
      description: "Estimated textile waste avoided",
      icon: Leaf,
      color: "olive"
    }
  ];

  return (
    <div className="app">
      <Navbar />

      <div className="dashboard-layout">

        <Sidebar
          activePage="Dashboard"
          onNavigate={onNavigate}
        />

        <main className="main-content rewear-dashboard">

          <SystemBanner />

          {/* HERO SECTION */}

          <section className="hero-section">

            <div className="hero-content">

              <span className="hero-label">
                <Leaf size={16} />
                WELCOME TO REWEAR
              </span>

              <h1>
                Discover
                <br />
                Sustainable Fashion
              </h1>

              <p>
                Exchange, reuse and rediscover fashion.
                Make your wardrobe more sustainable,
                one beautiful piece at a time.
              </p>

              <div className="hero-buttons">

                <button
                  className="hero-primary-btn"
                  onClick={() => onNavigate("Add Listing")}
                >
                  <Plus size={19} />
                  Add New Listing
                  <ArrowRight size={18} />
                </button>

                <button
                  className="hero-secondary-btn"
                  onClick={() => onNavigate("Browse Clothes")}
                >
                  Explore Collection
                </button>

              </div>

              <div className="hero-note">
                <Sparkles size={15} />
                Give your clothes a second life.
              </div>

            </div>

            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1200"
                alt="Sustainable clothing collection"
              />

              <div className="hero-image-badge">
                <Leaf size={22} />
                <span>REDUCE</span>
                <span>REUSE</span>
                <span>REWEAR</span>
              </div>
            </div>

          </section>


          {/* STATISTICS */}

          <section className="stats-section">

            <div className="section-heading">
              <div>
                <span className="section-eyebrow">
                  YOUR IMPACT
                </span>

                <h2>Your ReWear Overview</h2>
              </div>
            </div>

            <div className="stats-grid">

              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    className="stat-card"
                    key={stat.title}
                  >

                    <div className={`stat-icon ${stat.color}`}>
                      <Icon size={24} />
                    </div>

                    <div className="stat-info">
                      <p>{stat.title}</p>
                      <h3>{stat.value}</h3>
                      <span>{stat.description}</span>
                    </div>

                  </div>
                );
              })}

            </div>

          </section>


          {/* SUSTAINABILITY COLLECTION */}

          <section className="journey-section">

            <div className="journey-content">

              <span className="section-eyebrow">
                FASHION WITH A PURPOSE
              </span>

              <h2>
                Start Your
                <br />
                Sustainable Journey
              </h2>

              <p>
                Great style doesn't have to come at
                the cost of our planet. Discover
                pre-loved fashion and make every
                outfit count.
              </p>

              <button
                className="journey-button"
                onClick={() => onNavigate("Browse Clothes")}
              >
                Browse Clothes
                <ArrowRight size={18} />
              </button>

            </div>

            <div className="journey-images">

              <div className="journey-image-card">
                <img
                  src="https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=500"
                  alt="Denim clothing"
                />
                <span>Everyday Style</span>
              </div>

              <div className="journey-image-card">
                <img
                  src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500"
                  alt="Minimal knitwear"
                />
                <span>Timeless Fashion</span>
              </div>

              <div className="journey-image-card">
                <img
                  src="https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=500"
                  alt="Fashion collection"
                />
                <span>Second Life Style</span>
              </div>

            </div>

          </section>


          {/* BOTTOM MESSAGE */}

          <section className="eco-message">
            <div className="eco-message-icon">
              <Leaf size={26} />
            </div>

            <div>
              <h3>Wear Better. Live Greener.</h3>
              <p>
                Every exchange is a small step towards
                a more sustainable future.
              </p>
            </div>
          </section>

        </main>

      </div>
    </div>
  );
}

export default Dashboard;

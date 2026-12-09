import "./Navbar.css";
import { useState } from "react";
import {
  Search,
  Bell,
  UserCircle,
  Leaf,
  Menu,
  X,
  ChevronDown,
  User,
  Settings,
  LogOut
} from "lucide-react";

function Navbar() {
  const [search, setSearch] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      window.location.href =
        `/browse?search=${encodeURIComponent(search.trim())}`;
    }
  };

  return (
    <nav className="navbar">

      {/* BRAND */}
      <a href="/" className="brand">
        <div className="brand-icon">
          <Leaf size={24} />
        </div>

        <div className="brand-text">
          <span>REWEAR</span>
          <small>FASHION REIMAGINED</small>
        </div>
      </a>

      {/* SEARCH */}
      <form className="search-box" onSubmit={handleSearch}>
        <Search size={19} />

        <input
          type="text"
          placeholder="Search clothes, styles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button type="submit">Search</button>
      </form>

      {/* DESKTOP ACTIONS */}
      <div className="nav-actions">

        <button
          className="notification-btn"
          aria-label="Notifications"
          type="button"
        >
          <Bell size={21} />
          <span className="notification-dot"></span>
        </button>

        <div className="profile-wrapper">

          <button
            className="profile"
            type="button"
            onClick={() => setProfileOpen(!profileOpen)}
          >
            <UserCircle size={32} />

            <span>My Profile</span>

            <ChevronDown size={16} />
          </button>

          {profileOpen && (
            <div className="profile-dropdown">

              <a href="/settings">
                <User size={17} />
                My Account
              </a>

              <a href="/settings">
                <Settings size={17} />
                Settings
              </a>

              <button
                type="button"
                onClick={() => setProfileOpen(false)}
              >
                <LogOut size={17} />
                Close Menu
              </button>

            </div>
          )}

        </div>

      </div>

      {/* MOBILE MENU BUTTON */}
      <button
        className="mobile-menu-btn"
        type="button"
        aria-label="Toggle menu"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X size={25} /> : <Menu size={25} />}
      </button>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="mobile-menu">

          <form className="mobile-search" onSubmit={handleSearch}>
            <Search size={18} />

            <input
              placeholder="Search clothes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </form>

          <a href="/">Dashboard</a>
          <a href="/browse">Browse Clothes</a>
          <a href="/add-listing">Add Listing</a>
          <a href="/exchanges">My Exchanges</a>
          <a href="/wishlist">Wishlist</a>
          <a href="/settings">My Profile</a>

        </div>
      )}

    </nav>
  );
}

export default Navbar;

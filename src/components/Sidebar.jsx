
import {
  LayoutDashboard,
  Shirt,
  PlusCircle,
  Repeat,
  Heart,
  MessageCircle,
  Settings,
  Leaf,
  ArrowRight
} from "lucide-react";

import "./Sidebar.css";

function Sidebar({ activePage = "Dashboard", onNavigate }) {

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Browse Clothes", icon: Shirt },
    { name: "Add Listing", icon: PlusCircle },
    { name: "My Exchanges", icon: Repeat },
    { name: "Wishlist", icon: Heart },
    { name: "Messages", icon: MessageCircle },
    { name: "Settings", icon: Settings }
  ];

  return (
    <aside className="sidebar">

      {/* SIDEBAR BRAND */}

      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">
          <Leaf size={25} />
        </div>

        <h2>REWEAR</h2>
        <span>FASHION REIMAGINED</span>
      </div>


      {/* MENU */}

      <div className="sidebar-menu">

        <p className="sidebar-heading">MENU</p>

        <nav className="sidebar-navigation">

          {menuItems.map((item) => {

            const Icon = item.icon;
            const isActive = activePage === item.name;

            return (
              <button
                key={item.name}
                type="button"
                onClick={() => onNavigate?.(item.name)}
                className={`sidebar-item ${
                  isActive ? "active" : ""
                }`}
                aria-current={isActive ? "page" : undefined}
              >

                <Icon size={20} strokeWidth={1.8} />

                <span>{item.name}</span>

                {isActive && (
                  <ArrowRight
                    className="sidebar-active-arrow"
                    size={16}
                  />
                )}

              </button>
            );

          })}

        </nav>

      </div>


      {/* ECO MESSAGE */}

      <div className="sidebar-bottom">

        <div className="sidebar-decoration">
          <Leaf size={38} />
        </div>

        <div className="eco-note">

          <div className="eco-note-icon">
            <Leaf size={19} />
          </div>

          <h4>Wear Green. Live Better.</h4>

          <p>
            Small fashion choices create
            a beautiful future for our planet.
          </p>

          <span>Choose sustainable fashion 🌱</span>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;

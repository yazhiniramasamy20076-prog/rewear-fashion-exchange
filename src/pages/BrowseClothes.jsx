
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  Leaf,
  RefreshCw,
  PackageOpen,
  Heart,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "./BrowseClothes.css";

const API_URL = "http://localhost:5000";

const categories = [
  "All",
  "Women",
  "Men",
  "Kids",
  "Accessories",
];

const sizes = ["All Sizes", "XS", "S", "M", "L", "XL", "XXL"];

const conditions = [
  "All Conditions",
  "Like New",
  "Good",
  "Fair",
];

function BrowseClothes({ onNavigate, items = [] }) {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSize, setSelectedSize] = useState("All Sizes");
  const [selectedCondition, setSelectedCondition] =
    useState("All Conditions");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/products`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load products");
      }

      const productList = Array.isArray(data)
        ? data
        : data.products || [];

      const formattedProducts = productList.map((product) => ({
        ...product,
        id: product._id || product.id,
        name: product.title || product.name || "Untitled Product",
        category: product.category || "Other",
        size: product.size || "Not specified",
        condition: product.condition || "Not specified",

        // Use rupee price, NOT ReWear points
        price: product.price ?? null,

        image: product.image
          ? product.image.startsWith("http")
            ? product.image
            : `${API_URL}${product.image.startsWith("/") ? "" : "/"}${product.image}`
          : "",

        description: product.description || "",

        ownerName:
          product.owner?.name || product.ownerName || "ReWear Member",
      }));

      setProducts(formattedProducts);

    } catch (err) {
      setError(err.message || "Could not connect to the server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Combine database products with newly added frontend items
  const allProducts = useMemo(() => {
    const combined = [...products, ...items];

    const uniqueProducts = combined.filter((product, index, self) => {
      const id = product._id || product.id;

      if (!id) return true;

      return (
        index ===
        self.findIndex(
          (item) => (item._id || item.id) === id
        )
      );
    });

    return uniqueProducts;
  }, [products, items]);

  // Search and category filtering
  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      const name = product.name || product.title || "";
      const category = product.category || "";
      const description = product.description || "";
      const size = product.size || "";
      const condition = product.condition || "";

      const matchesSearch = [
        name,
        category,
        description,
        size,
        condition,
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        category.toLowerCase() === selectedCategory.toLowerCase();

      const matchesSize =
        selectedSize === "All Sizes" ||
        size.toUpperCase() === selectedSize.toUpperCase();

      const matchesCondition =
        selectedCondition === "All Conditions" ||
        condition.toLowerCase() === selectedCondition.toLowerCase();

      const isAvailable =
        !product.status ||
        product.status.toLowerCase() === "available";

      return (
        matchesSearch &&
        matchesCategory &&
        matchesSize &&
        matchesCondition &&
        isAvailable
      );
    });
  }, [
    allProducts,
    searchTerm,
    selectedCategory,
    selectedSize,
    selectedCondition,
  ]);

  const handleNavigate = (page) => {
    if (onNavigate) {
      onNavigate(page);
    } else {
      const routes = {
        Dashboard: "/buyer",
        "Browse Clothes": "/browse",
        Wishlist: "/wishlist",
        "My Exchanges": "/exchanges",
      };

      navigate(routes[page] || "/buyer");
    }
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSelectedSize("All Sizes");
    setSelectedCondition("All Conditions");
  };

  // Format product price in Indian Rupees
  const formatPrice = (price) => {
    if (
      price === null ||
      price === undefined ||
      price === "" ||
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0
    ) {
      return "Price not set";
    }

    return `₹${Number(price).toLocaleString("en-IN")}`;
  };

  return (
    <div className="browse-page">
      <Navbar />

      <div className="dashboard-layout">
        <Sidebar
          activePage="Browse Clothes"
          onNavigate={handleNavigate}
        />

        <main className="main-content">

          <div className="browse-heading">
            <div>
              <p className="greeting">
                REWEAR MARKETPLACE 🌿
              </p>

              <h1>Browse Clothes</h1>

              <p className="browse-subtitle">
                Discover beautiful pre-loved fashion and give
                every outfit a second life.
              </p>
            </div>

            <div className="browse-count">
              <Leaf size={20} />
              <span>{filteredProducts.length} Products</span>
            </div>
          </div>

          {/* Search */}
          <div className="browse-search">
            <Search size={20} />

            <input
              type="text"
              placeholder="Search clothes, categories, sizes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Categories */}
          <section className="browse-section">
            <div className="browse-section-heading">
              <h2>Shop by Category</h2>
            </div>

            <div className="category-buttons">
              {categories.map((category) => (
                <button
                  key={category}
                  className={
                    selectedCategory === category
                      ? "category-btn active"
                      : "category-btn"
                  }
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </section>

          {/* Filters */}
          <section className="browse-filters">
            <div className="filter-title">
              <SlidersHorizontal size={19} />
              <span>Filters</span>
            </div>

            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
            >
              {sizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>

            <select
              value={selectedCondition}
              onChange={(e) =>
                setSelectedCondition(e.target.value)
              }
            >
              {conditions.map((condition) => (
                <option key={condition} value={condition}>
                  {condition}
                </option>
              ))}
            </select>

            <button
              className="clear-filter"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </section>

          {/* Products */}
          <section className="browse-products-section">
            <div className="browse-section-heading">
              <h2>
                {selectedCategory === "All"
                  ? "All Products"
                  : `${selectedCategory} Collection`}
              </h2>

              <span>
                {filteredProducts.length} items found
              </span>
            </div>

            {loading ? (
              <div className="browse-message">
                <RefreshCw size={28} className="loading-icon" />
                <p>Loading products...</p>
              </div>
            ) : error ? (
              <div className="browse-message">
                <p>{error}</p>
                <button onClick={fetchProducts}>
                  Try Again
                </button>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="browse-message">
                <PackageOpen size={45} />
                <h3>No products found</h3>
                <p>
                  No products match this category or filter.
                  Try selecting All or clearing your filters.
                </p>
                <button onClick={clearFilters}>
                  View All Products
                </button>
              </div>
            ) : (
              <div className="product-grid">
                {filteredProducts.map((product, index) => (
                  <article
                    className="product-card"
                    key={product.id || product._id || index}
                  >
                    <div className="product-image">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                        />
                      ) : (
                        <div className="product-no-image">
                          <PackageOpen size={40} />
                          <span>No Image Available</span>
                        </div>
                      )}

                      <span className="product-category">
                        {product.category}
                      </span>
                    </div>

                    <div className="product-info">
                      <div className="product-title-row">
                        <h3>{product.name}</h3>
                        <Heart size={19} />
                      </div>

                      <p className="product-description">
                        {product.description ||
                          "Pre-loved fashion waiting for a new home."}
                      </p>

                      <div className="product-details">
                        <span>Size: {product.size}</span>
                        <span>{product.condition}</span>
                      </div>

                      <div className="product-footer">
                        <div className="product-points">
                          <strong>
                            {formatPrice(product.price)}
                          </strong>

                          <small>by {product.ownerName}</small>
                        </div>

                        <button
                          onClick={() => navigate("/exchanges")}
                          className="view-product-btn"
                        >
                          View <ArrowRight size={15} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

        </main>
      </div>
    </div>
  );
}

export default BrowseClothes;

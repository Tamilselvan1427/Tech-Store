import ProductCard from "./components/ProductCard";
import "./App.css";

import products from "./Jsfiles/productArray.js";
import { useState, useEffect } from "react";

function App() {
  // Brands
  const allBrands = [...new Set(products.map((p) => p.brand))];

  // States
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setwishlist] = useState([]);
  const [searchItem, setSearchItem] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    // Get theme from localStorage or default to 'dark'
    return localStorage.getItem('theme') || 'dark';
  });

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Toggle theme
  function toggleTheme() {
    setTheme(prevTheme => prevTheme === 'dark' ? 'light' : 'dark');
  }

  // add to cart
  function addtoCart(product) {
    // check if cart item exists in cartItems (not products)
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  }

  // Calculate Total number of cart items
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Calculate total price
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // wishlist function
  function toggleWishlist(productId) {
    // Already there - Remove it
    if (wishlist.includes(productId)) {
      setwishlist(wishlist.filter((id) => id !== productId));
    } else {
      setwishlist([...wishlist, productId]);
    }
  }

  // Remove from cart
  function removeFromCart(productId) {
    setCartItems(cartItems.filter((item) => item.id !== productId));
  }

  // Update quantity
  function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCartItems(
      cartItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  }

  // Filtering and Sorting Logic
  let filteredProducts = products.filter((product) => {
    // Filter by search term (product name)
    const matchedSearch = product.name
      .toLowerCase()
      .includes(searchItem.toLowerCase());

    // Filter by brand
    const matchedBrand = selectedBrand === "All" || product.brand === selectedBrand;

    return matchedSearch && matchedBrand;
  });

  // Sorting
  if (sortBy === "priceLowToHigh") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === "priceHighToLow") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === "highestRated") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="/" className="logo">
            <span className="logo-icon">◆</span>
            TechStore
          </a>

          <ul className="nav-links">
            <li>
              <a href="#" className="nav-link">
                Products
              </a>
            </li>
            <li>
              <a href="#" className="nav-link">
                Deals
              </a>
            </li>
            <li>
              <a href="#" className="nav-link">
                Support
              </a>
            </li>
            <li>
              <a href="#" className="nav-link">
                About
              </a>
            </li>
          </ul>

          <div className="nav-actions">
            <div className="search-container">
              <input
                type="text"
                placeholder="Search products..."
                className="search-input"
                value={searchItem}
                onChange={(e) => setSearchItem(e.target.value)}
              />
            </div>
            <div
              className="cart-icon"
              onClick={() => setIsCartOpen(!isCartOpen)}
              title="Shopping Cart"
            >
              🛒
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </div>
            <div
              className="wishlist-icon"
              onClick={() => setIsWishlistOpen(!isWishlistOpen)}
              title="Wishlist"
            >
              ♥
              {wishlist.length > 0 && <span className="wishlist-badge">{wishlist.length}</span>}
            </div>
            <button className="theme-toggle" onClick={toggleTheme} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <button className="nav-btn">Sign In</button>
            <button className="nav-btn primary">Shop Now</button>
          </div>
        </div>
      </nav>

      {/* Wishlist Sidebar */}
      <div className={`wishlist-sidebar ${isWishlistOpen ? 'open' : ''}`}>
        <div className="wishlist-header">
          <h2>My Wishlist</h2>
          <button className="close-btn" onClick={() => setIsWishlistOpen(false)}>
            ✕
          </button>
        </div>
        <div className="wishlist-content">
          {wishlist.length === 0 ? (
            <div className="empty-wishlist">
              <span className="empty-icon">♥</span>
              <p>Your wishlist is empty</p>
              <small>Add items you love to your wishlist!</small>
            </div>
          ) : (
            <div className="wishlist-items">
              {products
                .filter((product) => wishlist.includes(product.id))
                .map((product) => (
                  <div key={product.id} className="wishlist-item">
                    <img src={product.image} alt={product.name} />
                    <div className="wishlist-item-info">
                      <h4>{product.name}</h4>
                      <p className="wishlist-price">₹{product.price}</p>
                      <div className="wishlist-actions">
                        <button
                          className="wishlist-add-cart"
                          onClick={() => addtoCart(product)}
                        >
                          Add to Cart
                        </button>
                        <button
                          className="wishlist-remove"
                          onClick={() => toggleWishlist(product.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>

      {/* Overlay for wishlist sidebar */}
      {isWishlistOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setIsWishlistOpen(false)}
        ></div>
      )}

      {/* Cart Sidebar */}
      <div className={`cart-sidebar ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <button className="close-btn" onClick={() => setIsCartOpen(false)}>
            ✕
          </button>
        </div>
        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <span className="empty-icon">🛒</span>
              <p>Your cart is empty</p>
              <small>Add items to your cart to get started!</small>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} />
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p className="cart-item-price">₹{item.price}</p>
                      <div className="quantity-controls">
                        <button
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          −
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="cart-item-remove"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                    <div className="cart-item-total">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
              <div className="cart-footer">
                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Subtotal ({cartCount} items)</span>
                    <span>₹{cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="summary-row">
                    <span>Shipping</span>
                    <span className="free-shipping">FREE</span>
                  </div>
                  <div className="summary-divider"></div>
                  <div className="summary-row total">
                    <span>Total</span>
                    <span>₹{cartTotal.toLocaleString()}</span>
                  </div>
                </div>
                <button className="checkout-btn">Proceed to Checkout</button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Overlay for cart sidebar */}
      {isCartOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setIsCartOpen(false)}
        ></div>
      )}

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">New Arrivals 2025</p>
          <h1 className="hero-title">
            The Future of Tech
            <br />
            <span className="hero-highlight">Is Here.</span>
          </h1>
          <p className="hero-description">
            Discover the latest in premium technology. From powerful computers
            to cutting-edge smartphones, find everything you need in one place.
          </p>
          <div className="hero-cta">
            <button className="btn-primary">Explore Products</button>
            <button className="btn-secondary">Learn More</button>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">50K+</span>
            <span className="stat-label">Happy Customers</span>
          </div>
          <div className="stat">
            <span className="stat-number">200+</span>
            <span className="stat-label">Premium Products</span>
          </div>
          <div className="stat">
            <span className="stat-number">24/7</span>
            <span className="stat-label">Customer Support</span>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="filter-section">
        <div className="filter-container">
          <div className="filter-group">
            <label htmlFor="brand-filter">Brand:</label>
            <select
              id="brand-filter"
              className="filter-select"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
            >
              <option value="All">All Brands</option>
              {allBrands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="sort-filter">Sort By:</label>
            <select
              id="sort-filter"
              className="filter-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Default</option>
              <option value="priceLowToHigh">Price: Low to High</option>
              <option value="priceHighToLow">Price: High to Low</option>
              <option value="highestRated">Highest Rated</option>
            </select>
          </div>

          <div className="filter-info">
            Showing {filteredProducts.length} of {products.length} products
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section" id="products">
        <div className="section-header">
          <h2 className="section-title">
            {selectedBrand === "All" ? "All Products" : `${selectedBrand} Products`}
          </h2>
          <p className="section-subtitle">
            {searchItem ? `Search results for "${searchItem}"` : "Our most popular products loved by customers"}
          </p>
        </div>

        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((item) => (
              <ProductCard
                key={item.id}
                id={item.id}
                name={item.name}
                price={item.price}
                rating={item.rating}
                discount={item.discount}
                originalPrice={item.originalPrice}
                image={item.image}
                isBestSeller={item.isBestSeller}
                isWhiteListed={wishlist.includes(item.id)}
                onAddtoCart={() => addtoCart(item)}
                onToggleWishlist={() => toggleWishlist(item.id)}
              />
            ))
          ) : (
            <div className="no-products">
              <p>No products found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2024 TechStore. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

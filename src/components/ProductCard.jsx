import "./ProductCard.css";

export default function ProductCard({
  id,
  image,
  name,
  price,
  originalPrice,
  discount,
  rating,
  isBestSeller,
  isWhiteListed,
  onAddtoCart,
  onToggleWishlist

}) {



  return (
    <div className="product-card">
      {/* Discount Badge */}
      {discount && <span className="discount-badge">{discount}</span>}

      <div className="hearts">
        <button className={`heart ${isWhiteListed ? "filled" : "empty"}`}
          onClick={onToggleWishlist}
        >♥</button>
      </div>

      {/* Product Image */}
      <div className="image-container">
        <img src={image} alt={name} className="product-image" />
      </div>

      {/* Content */}
      <div className="card-content">
        <h3 className="product-name">{name}</h3>

        {/* Rating */}
        <div className="rating">
          <span className="stars">
            {"★".repeat(rating)}
            {"☆".repeat(5 - Math.floor(rating))}
          </span>

          <span className="rating-value">{rating}</span>
          {isBestSeller && <span className="bestseller-tag">Best Seller</span>}
        </div>

        {/* Price */}
        <div className="price-row">
          <span className="price">₹ {price}</span>
          {originalPrice && (
            <span className="original-price">₹{originalPrice}</span>
          )}
        </div>

        {/* Button */}
        <button className="add-btn" onClick={onAddtoCart}>Add to Cart</button>
      </div>
    </div>
  );
}

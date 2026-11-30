import React from "react";


const ProductCard = ({ product, onViewDetails }) => {
  return (
    <div className="product-card">
      <img
  src={product.image || null}
  alt={product.title}
/>
      <h3>{product.title}</h3>
      <p>${product.price.toFixed(2)}</p>
      <p className="product-category">{product.category}</p>
      <button onClick={() => {console.log("Clicked:", product); onViewDetails(product);}}>View Details</button>
    </div>
  );
}

export default ProductCard;

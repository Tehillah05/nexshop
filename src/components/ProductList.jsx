import React from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ products, onViewDetails }) => {
  return (
    <div className="product-list">
      {products.map((item) => (
        <ProductCard key={item.id} product={item} onViewDetails={onViewDetails} />
      ))}
    </div>
  );
}

export default ProductList;

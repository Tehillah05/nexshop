import React from "react";


const categories = [
  { label: "All Products", value: "all" },
  { label: "Jewellery", value: "jewelery" },
  { label: "Men’s Clothing", value: "men's clothing" },
  { label: "Women’s Clothing", value: "women's clothing" },
  { label: "Electronics", value: "electronics" },
];

const Navigation = ({ selectedCategory, onCategoryChange }) => {
  return (
    <nav>
      <ul className="nav-tabs">
        {categories.map((cat) => (
          <li
            key={cat.value}
            className={selectedCategory === cat.value ? "active" : ""}
            style={{ cursor: "pointer" }}
            onClick={() => onCategoryChange(cat.value)}
          >
            {cat.label}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;

import React from "react";


const SearchBar = ({ search, onSearch, sort, onSortChange }) => {
  return (
    <div className="search-bar">
      <div className="search-bar-left">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => onSearch(e.target.value)}
        />
      </div>
      <div className="search-bar-right">
        <label htmlFor="sort-options">Sort By:</label>
        <select
          id="sort-options"
          value={sort}
          onChange={e => onSortChange(e.target.value)}
        >
          <option value="low-to-high">Price: Low to High</option>
          <option value="high-to-low">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
}

export default SearchBar;

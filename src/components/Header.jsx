import React from "react";

const Header = ({ cartCount, setView }) => {
  return (
    <header className="main-header">
      <div>
        <h1 className="shop-title">NexShop</h1>
      </div>

      <div className="header-right">
        <button onClick={() => setView("shop")}>Shop</button>

        <button onClick={() => setView("cart")}>
          Cart ({cartCount})
        </button>
      </div>
    </header>
  );
};

export default Header;
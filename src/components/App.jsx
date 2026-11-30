import React, { useEffect, useState } from "react";
import "../assets/App.css";
import Header from "./Header";
import Navigation from "./Navigation";
import ProductList from "./ProductList";
import SearchBar from "./SearchBar";
import Cart from "./cart";

const App = () => {
  const [productResult, setProductResult] = useState({
  category: null,
  products: [],
  error: null,
});

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("low-to-high");

  const [selectedProduct, setSelectedProduct] = useState(null);

  const [cart, setCart] = useState([]);
  const [view, setView] = useState("shop");

  useEffect(() => {
    let cancelled = false;

    let url = "https://fakestoreapi.com/products";

    if (selectedCategory !== "all") {
      url = `https://fakestoreapi.com/products/category/${selectedCategory}`;
    }

    fetch(url)
      .then((res) => {
          if (!res.ok) {
            throw new Error("Failed to fetch products");
          }

        return res.json();
      })
      .then((data) => {
        if (!cancelled) {
          setProductResult({
            category: selectedCategory,
            products: data,
            error: null,
          });
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setProductResult({
            category: selectedCategory,
            products: [],
            error: err.message,
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedCategory]);

  const loading = productResult.category !== selectedCategory;
  const products = loading ? [] : productResult.products;
  const error = loading ? null : productResult.error;

  let filteredProducts = products;

  if (search.trim() !== "") {
    filteredProducts = filteredProducts.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (sort === "low-to-high") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sort === "high-to-low") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  }

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleIncrease = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecrease = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const cartCount = cart.reduce((t, i) => t + i.quantity, 0);

  return (
    <div>
      <Header cartCount={cartCount} setView={setView} />

      <div className="dashboard">
        <aside className="sidebar">
          <Navigation
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </aside>

        <main className="main-content">
          {view === "shop" && (
            <>
              <SearchBar
                search={search}
                onSearch={setSearch}
                sort={sort}
                onSortChange={setSort}
              />

              <h2 className="section-title">Featured Products</h2> 

              {loading && <div className="loader">Loading products...</div>}
              {error && <p className="error">Error: {error}</p>}

              {!loading && !error && filteredProducts.length === 0 && (
                <p className="empty-state">No products found</p>
              )}

              {!loading && !error && filteredProducts.length > 0 && (
                <ProductList
                  products={filteredProducts}
                  onViewDetails={setSelectedProduct}
                />
              )}
            </>
          )}

          {view === "cart" && (
            <Cart
              cart={cart}
              onIncrease={handleIncrease}
              onDecrease={handleDecrease}
              onRemove={handleRemove}
            />
          )}
        </main>
      </div>

      <div
        className={`modal-overlay ${selectedProduct ? "show" : ""}`}
        onClick={() => setSelectedProduct(null)}
      >
        {selectedProduct && (
          <div
            className="modal-content upgraded-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
            >
              &times;
            </button>

            <div className="modal-body">
              <div className="modal-image">
                <img
                  src={selectedProduct.image || undefined}
                  alt={selectedProduct.title}
                />
              </div>

              <div className="modal-details">
                <p className="modal-category">
                  {selectedProduct.category.toUpperCase()}
                </p>

                <h2 className="modal-title">
                  {selectedProduct.title}
                </h2>

                <div className="modal-rating">
                  ⭐ {selectedProduct.rating?.rate || 4.5}
                  <span> ({selectedProduct.rating?.count || 120} reviews)</span>
                </div>

                <p className="modal-price">
                  ${selectedProduct.price.toFixed(2)}
                </p>

                <p className="modal-description">
                  {selectedProduct.description}
                </p>

                <button
                  className="add-to-cart-btn"
                  onClick={() => {handleAddToCart(selectedProduct)
                  alert("Added to cart!"); 
                  } }
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
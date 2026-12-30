import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrash,
  faHeart,
  faCartShopping,
} from "@fortawesome/free-solid-svg-icons";
import "../components/Product.css";
import heroImg from "../assets/about/product-hero.png";

const Product = () => {
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [outOfStockIds, setOutOfStockIds] = useState(new Set());

  // Load products
  const loadProducts = async () => {
    try {
      const res = await fetch(
        "http://localhost/ecommerce-backend/products.php"
      );

      const data = await res.json();

      setProducts(data);

      // Random Out of Stock
      const shuffled = [...data].sort(() => Math.random() - 0.5);

      const oos = new Set(
        shuffled.slice(0, 3).map((item) => item.id)
      );

      setOutOfStockIds(oos);

    } catch (error) {
      console.log(error);
    }
  };

  // Load Cart
  const loadCart = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) return;

      const res = await fetch(
        `http://localhost/ecommerce-backend/getcart.php?user_id=${user.id}`
      );

      const data = await res.json();

      setCart(data);

    } catch (error) {
      console.log(error);
    }
  };

  // Load Wishlist
  const loadWishlist = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) return;

      const res = await fetch(
        `http://localhost/ecommerce-backend/getwishlist.php?user_id=${user.id}`
      );

      const data = await res.json();

      setWishlist(data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadProducts();
    loadCart();
    loadWishlist();
  }, []);

  // Wishlist Check
  const isInWishlist = (id) =>
    wishlist.some(
      (item) => Number(item.product_id) === Number(id)
    );

  // Cart Check
  const isInCart = (id) =>
    cart.some(
      (item) => Number(item.product_id) === Number(id)
    );

  // Add Wishlist
  const toggleWishlist = async (product) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        alert("Please login first");
        return;
      }

      const formData = new URLSearchParams();
      formData.append("user_id", user.id);
      formData.append("product_id", product.id);

      const res = await fetch(
        "http://localhost/ecommerce-backend/addwishlist.php",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      alert(data.message);

      loadWishlist();

    } catch (error) {
      console.log(error);
    }
  };

  // Add Cart
  const toggleCart = async (product) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        alert("Please login first");
        return;
      }

      const formData = new URLSearchParams();
      formData.append("user_id", user.id);
      formData.append("product_id", product.id);

      const res = await fetch(
        "http://localhost/ecommerce-backend/addcart.php",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      alert(data.message);

      loadCart();

    } catch (error) {
      console.log(error);
    }
  };

  // Delete UI only
  const deleteUI = (id) => {
    setProducts(
      products.filter((item) => item.id !== id)
    );
  };

  // Search Filter
  const filteredProducts = products.filter((item) =>
    item.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="product-page">

      {/* Hero */}
      <section
        className="product-hero"
        style={{
          backgroundImage: `url(${heroImg})`,
        }}
      ></section>

      <div className="contai">

        {/* Search */}
        <div className="search-wrapper">
          <input
            type="text"
            className="search-input"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        {/* No Result */}
        {search &&
          filteredProducts.length === 0 && (
            <p className="no-results">
              Sorry, product not available :(
            </p>
          )}

        {/* Products */}
        <section className="cards-container">

          {filteredProducts.map((product) => {
            const oos =
              outOfStockIds.has(product.id);

            return (
              <div
                className={`box ${
                  oos ? "oos-box" : ""
                }`}
                key={product.id}
              >

                {oos && (
                  <div className="oos-badge">
                    Out of Stock
                  </div>
                )}

                {/* Wishlist */}
                <div
                  className={`wish ${
                    isInWishlist(product.id)
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    toggleWishlist(product)
                  }
                >
                  <FontAwesomeIcon
                    icon={faHeart}
                  />
                </div>

                {/* Cart */}
                <div
                  className={`cart ${
                    isInCart(product.id)
                      ? "active"
                      : ""
                  } ${
                    oos
                      ? "icon-disabled"
                      : ""
                  }`}
                  onClick={() =>
                    !oos &&
                    toggleCart(product)
                  }
                >
                  <FontAwesomeIcon
                    icon={faCartShopping}
                  />
                </div>

                {/* Image */}
                <img
                  src={product.image}
                  alt={product.name}
                />

                {/* Details */}
                <p>
                  <b>{product.name}</b>
                </p>

                <p>
                  <b>Price:</b> ₹
                  {product.price}
                </p>

                <p>
                  {product.description}
                </p>

                {oos && (
                  <p className="notify-msg">
                    You will be notified
                    when available
                  </p>
                )}

                {!oos && (
                  <div
                    className="del"
                    onClick={() =>
                      deleteUI(product.id)
                    }
                  >
                    <FontAwesomeIcon
                      icon={faTrash}
                    />
                  </div>
                )}

              </div>
            );
          })}

        </section>

      </div>
    </div>
  );
};

export default Product;
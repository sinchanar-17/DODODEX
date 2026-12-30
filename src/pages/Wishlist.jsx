import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrash,
  faCartShopping
} from "@fortawesome/free-solid-svg-icons";
import "../components/wishlist.css";
import heroImg from "../assets/about/wishlist-hero.png";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);

  // Load Wishlist from MySQL
  const loadWishlist = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        setWishlist([]);
        return;
      }

      const res = await fetch(
        `http://localhost/ecommerce-backend/getwishlist.php?user_id=${user.id}`
      );

      const data = await res.json();

      setWishlist(data);

    } catch (error) {
      console.log(error);
    }
  };

  // Load Cart from MySQL
  const loadCart = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        setCart([]);
        return;
      }

      const res = await fetch(
        `http://localhost/ecommerce-backend/getcart.php?user_id=${user.id}`
      );

      const data = await res.json();

      setCart(data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadWishlist();
    loadCart();
  }, []);

  // Check if already in cart
  const isInCart = (id) =>
    cart.some(
      (item) =>
        Number(item.product_id) === Number(id)
    );

  // Remove Wishlist Item (UI only)
  const removeWish = (id) => {
    const updated = wishlist.filter(
      (item) =>
        Number(item.id) !== Number(id)
    );

    setWishlist(updated);
  };

  // Add To Cart (MySQL)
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
          body: formData
        }
      );

      const data = await res.json();

      alert(data.message);

      loadCart();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="wishlist-page">

      {/* HERO */}
      <section
        className="wishlist-hero"
        style={{
          backgroundImage: `url(${heroImg})`
        }}
      ></section>

      {/* Heading */}
      <section className="wishlist-head">
        <h2>Your Wishlist</h2>
        <p>Saved favorites waiting for you.</p>
      </section>

      {/* Products */}
      <section className="cards-container">

        {wishlist.length === 0 ? (

          <div className="empty-wishlist">
            <h3>Your wishlist is empty</h3>
            <p>
              Add products you love and
              they’ll appear here.
            </p>
          </div>

        ) : (

          wishlist.map((product) => (
            <div
              className="box"
              key={product.id}
            >

              <img
                src={product.image}
                alt={product.name}
              />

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

              <div className="wishlist-actions">

                {/* Add Cart */}
                <div
                  className={`cart ${
                    isInCart(product.id)
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    toggleCart(product)
                  }
                >
                  <FontAwesomeIcon
                    icon={faCartShopping}
                  />
                </div>

                {/* Delete */}
                <div
                  className="del"
                  onClick={() =>
                    removeWish(product.id)
                  }
                >
                  <FontAwesomeIcon
                    icon={faTrash}
                  />
                </div>

              </div>

            </div>
          ))

        )}

      </section>

    </div>
  );
}

export default Wishlist;
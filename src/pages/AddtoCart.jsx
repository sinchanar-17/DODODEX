import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrash,
  faClockRotateLeft,
  faXmark,
  faBoxOpen
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import "../components/AddToCart.css";

function AddToCart() {
  const [cart, setCart] = useState([]);
  const [showOrders, setShowOrders] = useState(false);
  const [pastOrders, setPastOrders] = useState([]);

  const navigate = useNavigate();

  // Load cart from MySQL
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

  // Load past orders from MySQL
  const loadPastOrders = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) return;

      const res = await fetch(
        `http://localhost/ecommerce-backend/history.php?user_id=${user.id}`
      );

      const data = await res.json();
      setPastOrders(data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  // Increase quantity (UI only)
  const increaseQty = (id) => {
    const updated = cart.map((item) =>
      Number(item.product_id) === Number(id)
        ? {
            ...item,
            quantity: Number(item.quantity) + 1
          }
        : item
    );

    setCart(updated);
  };

  // Decrease quantity (UI only)
  const decreaseQty = (id) => {
    const updated = cart.map((item) =>
      Number(item.product_id) === Number(id)
        ? {
            ...item,
            quantity: Math.max(1, Number(item.quantity) - 1)
          }
        : item
    );

    setCart(updated);
  };

  // Remove from UI only
  const removeItem = (id) => {
    const updated = cart.filter(
      (item) => Number(item.product_id) !== Number(id)
    );

    setCart(updated);
  };

  const totalAmount = cart.reduce(
    (sum, item) =>
      sum + Number(item.price) * Number(item.quantity),
    0
  );

  const handleOpenOrders = () => {
    loadPastOrders();
    setShowOrders(true);
  };

  const formatDate = (dateValue) => {
    const d = new Date(dateValue);

    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="cart-page">

      {/* Top Banner */}
      <section className="cart-top-banner">
        <h1>Your Shopping Cart</h1>
        <p>Review items, manage quantities and checkout securely.</p>
      </section>

      {/* Header Row */}
      <div className="cart-header-row">
        <button
          className="past-orders-btn"
          onClick={handleOpenOrders}
        >
          <FontAwesomeIcon icon={faClockRotateLeft} />
          &nbsp; Past Orders
        </button>
      </div>

      {/* Cart Items */}
      <section className="cards-container">

        {cart.length === 0 ? (
          <p className="empty-msg">Your cart is empty.</p>
        ) : (
          cart.map((product) => (
            <div
              className="box cart-box"
              key={product.product_id}
            >
              <img
                src={product.image}
                alt={product.name}
              />

              <p>
                <b>{product.name}</b>
              </p>

              <p>
                <b>Price:</b> ₹{product.price}
              </p>

              {/* Quantity */}
              <div className="qty-controls">

                <button
                  className="qty-btn"
                  onClick={() =>
                    decreaseQty(product.product_id)
                  }
                >
                  −
                </button>

                <span className="qty-count">
                  {product.quantity}
                </span>

                <button
                  className="qty-btn"
                  onClick={() =>
                    increaseQty(product.product_id)
                  }
                >
                  +
                </button>

              </div>

              <p className="item-total">
                <b>Subtotal:</b> ₹
                {(
                  Number(product.price) *
                  Number(product.quantity)
                ).toFixed(2)}
              </p>

              {/* Delete */}
              <div
                className="del"
                onClick={() =>
                  removeItem(product.product_id)
                }
              >
                <FontAwesomeIcon icon={faTrash} />
              </div>

            </div>
          ))
        )}

      </section>

      {/* Checkout */}
      {cart.length > 0 && (
        <div className="checkout-section">

          <h2 className="total-amount">
            Total: ₹{totalAmount.toFixed(2)}
          </h2>

          <br />

          <button
            className="order-btn"
            onClick={() => navigate("/Special")}
          >
            Proceed to Order 🛍️
          </button>

        </div>
      )}

      {/* Past Orders Modal */}
      {showOrders && (
        <div
          className="modal-overlay"
          onClick={() => setShowOrders(false)}
        >
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="modal-header">
              <h2>Past Orders</h2>

              <button
                className="modal-close"
                onClick={() => setShowOrders(false)}
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>

            {pastOrders.length === 0 ? (

              <div className="no-orders">
                <FontAwesomeIcon
                  icon={faBoxOpen}
                  size="2x"
                />
                <p>No past orders found.</p>
              </div>

            ) : (

              <div className="orders-list">

                {pastOrders.map((order, idx) => (
                  <div
                    className="order-card"
                    key={idx}
                  >

                    <div className="order-card-header">

                      <span className="order-date">
                        {formatDate(order.ordered_at)}
                      </span>

                      <span className="order-badge">
                        {order.items.length} item(s)
                      </span>

                    </div>

                    <div className="order-info">
                      <p>
                        <b>Name:</b> {order.customer_name}
                      </p>

                      <p>
                        <b>Phone:</b> {order.phone}
                      </p>

                      <p>
                        <b>Address:</b> {order.address}
                      </p>

                      <p>
                        <b>Payment:</b>{" "}
                        {order.payment_method}
                      </p>
                    </div>

                    <div className="order-items">

                      {order.items.map((item, i) => (
                        <div
                          className="order-item-row"
                          key={i}
                        >
                          <span>
                            {item.product_name}
                          </span>

                          <span>
                            ×{item.quantity}
                          </span>

                          <span>
                            ₹{item.price}
                          </span>
                        </div>
                      ))}

                    </div>

                    <div className="order-total">
                      Total: ₹{order.total}
                    </div>

                  </div>
                ))}

              </div>

            )}

          </div>
        </div>
      )}

    </div>
  );
}

export default AddToCart;
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../components/Checkout.css";

function Special() {
  const navigate = useNavigate();

  const [customize, setCustomize] = useState(false);
  const [event, setEvent] = useState("");
  const [message, setMessage] = useState("");
  const [recipient, setRecipient] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("");

  useEffect(() => {
    const lastOrder = JSON.parse(
      localStorage.getItem("lastOrder") || "null"
    );

    if (lastOrder) {
      setName(lastOrder.customerName || "");
      setPhone(lastOrder.phone || "");
      setAddress(lastOrder.address || "");
      setPayment(lastOrder.paymentMethod || "");
    }
  }, []);

  const handleSubmit = async () => {
    if (!name || !phone || !address || !payment) {
      alert("Please fill all required fields");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please login first");
      return;
    }

    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];

    const total = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const formData = new URLSearchParams();
    formData.append("user_id", user.id);
    formData.append("customer_name", name);
    formData.append("phone", phone);
    formData.append("address", address);
    formData.append("payment_method", payment);
    formData.append("total", total);

    const res = await fetch(
      "http://localhost/ecommerce-backend/placeorder.php",
      {
        method: "POST",
        body: formData
      }
    );

    const data = await res.json();

    if (data.status === "success") {
      const orderData = {
        customerName: name,
        phone,
        address,
        paymentMethod: payment,
        customization: customize
          ? { event, message, recipient }
          : null,
        cartItems,
        orderedAt: new Date().toISOString()
      };

      localStorage.setItem(
        "lastOrder",
        JSON.stringify(orderData)
      );

      const existing = JSON.parse(
        localStorage.getItem("allOrders") || "[]"
      );

      existing.push(orderData);

      localStorage.setItem(
        "allOrders",
        JSON.stringify(existing)
      );

      localStorage.removeItem("cart");

      alert("Order placed successfully");

      navigate("/ThankYou");

    } else {
      alert("Order failed");
    }
  };

  return (
    <div className="custom-page">
      <h1 className="custom-title">
        Complete Your Order
      </h1>

      <div className="custom-card">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={customize}
            onChange={(e) =>
              setCustomize(e.target.checked)
            }
          />
          <span>Customize this order</span>
        </label>

        {customize && (
          <div className="custom-form-inner">

            <div className="form-group">
              <label>What event is this for?</label>

              <select
                value={event}
                onChange={(e) =>
                  setEvent(e.target.value)
                }
              >
                <option value="">
                  -- Select an event --
                </option>
                <option value="birthday">
                  Birthday
                </option>
                <option value="anniversary">
                  Anniversary
                </option>
                <option value="wedding">
                  Wedding
                </option>
                <option value="graduation">
                  Graduation
                </option>
              </select>
            </div>

            <div className="form-group">
              <label>Write a message</label>

              <textarea
                rows="4"
                value={message}
                onChange={(e) =>
                  setMessage(e.target.value)
                }
              />
            </div>

            <div className="form-group">
              <label>Recipient Name</label>

              <input
                type="text"
                value={recipient}
                onChange={(e) =>
                  setRecipient(e.target.value)
                }
              />
            </div>

          </div>
        )}
      </div>

      <div className="custom-card">
        <h2 className="section-heading">
          Delivery Details
        </h2>

        <div className="form-group">
          <label>Your Name *</label>

          <input
            type="text"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>Phone *</label>

          <input
            type="text"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>Address *</label>

          <textarea
            rows="3"
            value={address}
            onChange={(e) =>
              setAddress(e.target.value)
            }
          />
        </div>
      </div>

      <div className="custom-card">
        <h2 className="section-heading">
          Payment Method
        </h2>

        {[
          "PhonePe",
          "Google Pay",
          "Paytm",
          "Credit / Debit Card",
          "Cash on Delivery"
        ].map((method) => (
          <label key={method}>
            <input
              type="radio"
              name="payment"
              value={method}
              checked={payment === method}
              onChange={(e) =>
                setPayment(e.target.value)
              }
            />
            {method}
          </label>
        ))}
      </div>

      <button
        className="submit-btn"
        onClick={handleSubmit}
      >
        Place Order
      </button>
    </div>
  );
}

export default Special;
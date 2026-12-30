import React, { useState } from "react";

const Admin = () => {
  const [input, setInput] = useState({
    name: "",
    price: "",
    image: "",
    description: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      input.name === "" ||
      input.price === "" ||
      input.image === "" ||
      input.description === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    const formData = new URLSearchParams();
    formData.append("name", input.name);
    formData.append("price", input.price);
    formData.append("image", input.image);
    formData.append("description", input.description);

    try {
      const res = await fetch(
        "http://localhost/ecommerce-backend/admin_add_product.php",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await res.json();

      if (data.status === "success") {
        setMessage("Product added successfully!");

        setInput({
          name: "",
          price: "",
          image: "",
          description: ""
        });
      } else {
        setMessage("Failed to add product");
      }
    } catch (error) {
      console.log(error);
      setMessage("Server error");
    }
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "40px auto",
        padding: "30px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        borderRadius: "10px"
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Admin Panel
      </h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={input.name}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px"
          }}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={input.price}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px"
          }}
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={input.image}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px"
          }}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={input.description}
          onChange={handleChange}
          rows="4"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px"
          }}
        ></textarea>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            background: "black",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          Add Product
        </button>
      </form>

      <p style={{ textAlign: "center", marginTop: "15px" }}>{message}</p>
    </div>
  );
};

export default Admin;
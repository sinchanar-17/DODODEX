import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../components/SignUp.css";

const SignUp = () => {
  const [input, setInput] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!input.name || !input.email || !input.password) {
      alert("Please enter all details!");
      return;
    }

    const formData = new URLSearchParams();
    formData.append("name", input.name);
    formData.append("email", input.email);
    formData.append("password", input.password);

    const res = await fetch("http://localhost/ecommerce-backend/signup.php", {
      method: "POST",
      body: formData
    });

    const data = await res.json();

    if (data.status === "success") {
      alert("Signup successful!");
      navigate("/login");
    } else {
      alert("Signup failed!");
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        <form onSubmit={handleSubmit}>
          <h1 className="signup-title">Create Account</h1>

          <div className="signup-form">
            <input
              type="text"
              name="name"
              placeholder="Enter your Name"
              onChange={(e) =>
                setInput({ ...input, [e.target.name]: e.target.value })
              }
            />

            <input
              type="email"
              name="email"
              placeholder="Enter your Email"
              onChange={(e) =>
                setInput({ ...input, [e.target.name]: e.target.value })
              }
            />

            <input
              type="password"
              name="password"
              placeholder="Enter your Password"
              onChange={(e) =>
                setInput({ ...input, [e.target.name]: e.target.value })
              }
            />

            <button className="signup-btn">Register</button>

            <p className="signup-text">
              Already have an account? <a href="/login">Login</a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
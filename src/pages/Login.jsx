import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../components/Login.css";

const Login = ({ onLogin }) => {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const [input, setInput] = useState({
    email: "",
    password: ""
  });

  const handleLogin = async (e) => {
    e.preventDefault();

    if (input.email === "" || input.password === "") {
      alert("Please enter correct details!");
      return;
    }

    const formData = new URLSearchParams();
    formData.append("email", input.email);
    formData.append("password", input.password);

    const res = await fetch("http://localhost/ecommerce-backend/login.php", {
      method: "POST",
      body: formData
    });

    const data = await res.json();

    if (data.status === "success") {
      alert("Login successful");
      onLogin(data.user);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/");
    } else {
      setMessage(data.message);
    }
  };

  return (
    <div>
      <p className="msg">{message}</p>

      <div className="contain">
        <form onSubmit={handleLogin}>
          <h1 className="s">Login</h1>

          <div className="acc">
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

            <button className="b">Login</button>

            <p className="l">
              Don't have an Account? <a href="/signup">Create here</a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
import React, { useState } from "react";
import axios from "axios";
import "./Auth.css";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true); // toggle login/register
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle register
  const handleRegister = async () => {
    if (!formData.name || !formData.email || !formData.password) {
      setMessage("⚠️ All fields are required");
      return;
    }

    try {
      await axios.post("http://localhost:5000/users", formData);
      setMessage("✅ Registration successful! Please log in.");
      setFormData({ name: "", email: "", password: "" });
      setIsLogin(true);
    } catch (err) {
      setMessage("❌ Error during registration.");
    }
  };

  // Handle login
  const handleLogin = async () => {
    if (!formData.email || !formData.password) {
      setMessage("⚠️ Email and password are required");
      return;
    }

    try {
      const res = await axios.get(
        `http://localhost:5000/users?email=${formData.email}&password=${formData.password}`
      );

      if (res.data.length > 0) {
        setMessage(`✅ Welcome back, ${res.data[0].name}!`);
      } else {
        setMessage("❌ Invalid email or password");
      }
    } catch (err) {
      setMessage("❌ Error during login.");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>{isLogin ? "🔑 Login" : "📝 Register"}</h2>

        {!isLogin && (
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />

        <button onClick={isLogin ? handleLogin : handleRegister}>
          {isLogin ? "Login" : "Register"}
        </button>

        <p onClick={() => setIsLogin(!isLogin)} className="toggle-link">
          {isLogin ? "Create an account" : "Already have an account? Login"}
        </p>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
};

export default Auth;
12
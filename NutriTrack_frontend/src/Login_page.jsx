import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './Login.css';

const management_users = [
  { email: "dhilipkumar@gmail.com", password: "dhilip123" },
  { email: "nani@gmail.com", password: "nani143" },
];
const security_users = [
  { email: "Security1@gmail.com", password: "Gatewala123" },
  { email: "Security_nagi@gmail.com", password: "nagi143" },
];
const canteen_users = [
  { email: "Canteen@gmail.com", password: "Canteen123" }
  ];
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = management_users.find((u) => u.email === email);
const user2 = security_users.find((u) => u.email === email);
const user3 = canteen_users.find((u) => u.email === email);

if (!user && !user2 && !user3) {
  setError("User not found! Please check your email.");
  return;
}

// Check if user exists in management
if (user && user.password !== password) {
  setError("Incorrect password. Try again!");
  return;
}

// Check if user exists in security
if (user2 && user2.password !== password) {
  setError("Incorrect password. Try again!");
  return;
}
// Check if user exists in security
if (user3 && user3.password !== password) {
  setError("Incorrect password. Try again!");
  return;
}

// Navigate based on the user type
if (user) {
  navigate('/management');
} else if (user2) {
  navigate('/security');
}

else if (user3) {
  navigate('/canteen');
}
  }

  return (
    <div className="login-container">
      <h2>Login</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;

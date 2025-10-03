import React, { useState } from "react";
import api from "../../api";

export default function Login({ onAuth }) {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", form);
      localStorage.setItem("token", res.data.access_token);
      onAuth();
    } catch (err) {
      alert("Login failed: " + (err.response?.data?.detail || err.message));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} required/><br/>
      <input type="password" placeholder="Password" onChange={e => setForm({...form, password: e.target.value})} required/><br/>
      <button type="submit">Login</button>
    </form>
  );
}

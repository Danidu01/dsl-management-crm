import React, { useState } from "react";
import api from "../../api";

export default function Register({ onAuth }) {
  const [form, setForm] = useState({ username: "", email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/register", form);
      localStorage.setItem("token", res.data.access_token);
      onAuth();
    } catch (err) {
      alert("Registration failed: " + (err.response?.data?.detail || err.message));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Username" onChange={e => setForm({...form, username: e.target.value})} required/><br/>
      <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} required/><br/>
      <input type="password" placeholder="Password" onChange={e => setForm({...form, password: e.target.value})} required/><br/>
      <button type="submit">Register</button>
    </form>
  );
}

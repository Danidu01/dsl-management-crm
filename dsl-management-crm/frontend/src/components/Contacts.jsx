import React, { useEffect, useState } from "react";
import api from "../api";

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });

  const fetchContacts = async () => {
    try {
      const res = await api.get("/contacts/");
      setContacts(res.data);
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 401) {
        alert('Session expired, please login again.');
        localStorage.removeItem('token');
        window.location.reload();
      }
    }
  };

  const addContact = async (e) => {
    e.preventDefault();
    try {
      await api.post("/contacts/", form);
      setForm({ name: "", phone: "", email: "" });
      fetchContacts();
    } catch (err) {
      alert("Failed to add contact: " + (err.response?.data?.detail || err.message));
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div>
      <h2>Contacts</h2>
      <form onSubmit={addContact}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required/><br/>
        <input placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}/><br/>
        <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})}/><br/>
        <button type="submit">Add</button>
      </form>
      <ul>
        {contacts.map(c => <li key={c.id}>{c.name} - {c.phone} - {c.email}</li>)}
      </ul>
    </div>
  );
}

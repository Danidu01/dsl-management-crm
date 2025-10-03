import React, { useState } from "react";
import Register from "./components/Auth/Register";
import Login from "./components/Auth/Login";
import Contacts from "./components/Contacts";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));

  return (
    <div style={{padding:20}}>
      <h1>DSL Management CRM</h1>
      {!loggedIn ? (
        <>
          <h3>Register</h3>
          <Register onAuth={() => setLoggedIn(true)} />
          <hr />
          <h3>Login</h3>
          <Login onAuth={() => setLoggedIn(true)} />
        </>
      ) : (
        <Contacts />
      )}
    </div>
  );
}

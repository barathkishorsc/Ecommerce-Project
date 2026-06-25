import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";   // NEW

import Home     from "./components/Home";
import Products from "./components/Products";
import About    from "./components/About";
import Contact  from "./components/Contact";
import Login    from "./components/Login";
import Register from "./components/Register";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>                                       
      <BrowserRouter>
        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/products"  element={<Products />} />
          <Route path="/about"     element={<About />} />
          <Route path="/contact"   element={<Contact />} />
          <Route path="/login"     element={<Login />} />
          <Route path="/register"  element={<Register />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>                                       
  </React.StrictMode>
);
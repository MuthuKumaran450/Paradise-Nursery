import React from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { ArrowRight, Leaf, Sprout } from "lucide-react";
import Navbar from "./components/Navbar";
import AboutUs from "./components/AboutUs";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";

function Home() {
  return (
    <>
      <main className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="hero-kicker"><Leaf size={16} /> GROW A GREENER EVERYDAY</span>
          <h1>Paradise Nursery</h1>
          <p className="hero-subtitle">Bring nature home.</p>
          <p className="hero-description">
            Discover beautiful indoor plants that turn your space into a calm,
            happy, and refreshing place to be.
          </p>
          <Link to="/plants" className="hero-button">Get Started <ArrowRight size={18} /></Link>
        </div>
        <div className="hero-note"><Sprout size={18} /> Find your perfect plant</div>
      </main>
      <AboutUs />
    </>
  );
}

function NotFound() {
  return (
    <main className="empty-cart">
      <h1>Page not found</h1>
      <Link className="primary-button" to="/">Back to Home</Link>
    </main>
  );
}

export default function App() {
  const location = useLocation();
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plants" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {location.pathname !== "/" && (
        <footer className="site-footer">
          <span>© {new Date().getFullYear()} Paradise Nursery</span>
          <span>Bring nature home, one plant at a time.</span>
        </footer>
      )}
    </div>
  );
}
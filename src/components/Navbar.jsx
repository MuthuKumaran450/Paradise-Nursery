import React from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, Sprout } from "lucide-react";
import { useSelector } from "react-redux";
import { selectCartCount } from "../features/CartSlice";

export default function Navbar() {
  const cartCount = useSelector(selectCartCount);

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-mark"><Sprout size={25} /></span>
        <span>Paradise <strong>Nursery</strong></span>
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/plants">Plants</NavLink>
        <NavLink to="/cart" className="cart-link">
          <ShoppingCart size={19} />
          <span>Cart</span>
          <span className="cart-count">{cartCount}</span>
        </NavLink>
      </nav>
    </header>
  );
}
import React from "react";
import { NavLink, Link } from "react-router-dom";
import HomeIcon from "../assets/StreamList.png";
import MoviesIcon from "../assets/Movies.png";
import tvIcon from "../assets/TV.png";
import CartIcon from "../assets/Cart.png";
import AboutIcon from "../assets/About.png";
import EZTechLogo from "../assets/EZTECH.JPG";
import SubsIcon from "../assets/subs.png";

export default function Sidebar({ onLogout }) {
  return (
    <div className="sidebar">
      <div style={{ marginBottom: 20, textAlign: "center" }}>
        <Link to="/" style={{ display: "inline-block" }}>
          <img
            src={EZTechLogo}
            alt="EZ Tech Logo"
            style={{ width: 190, cursor: "pointer", transition: "opacity 0.3s" }}
            onMouseOver={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
          />
        </Link>
      </div>

      <nav style={{ width: "100%" }}>
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "navlink active" : "navlink")}
        >
          <img src={HomeIcon} alt="home" className="icon" /> <span>Home</span>
        </NavLink>

        <NavLink
          to="/movies"
          className={({ isActive }) => (isActive ? "navlink active" : "navlink")}
        >
          <img src={MoviesIcon} alt="movies" className="icon" /> <span>Movies</span>
        </NavLink>

        <NavLink
          to="/tvshows"
          className={({ isActive }) => (isActive ? "navlink active" : "navlink")}
        >
          <img src={tvIcon} alt="tv shows" className="icon" /> <span>TV Shows</span>
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) => (isActive ? "navlink active" : "navlink")}
        >
          <img src={CartIcon} alt="cart" className="icon" /> <span>Cart</span>
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? "navlink active" : "navlink")}
        >
          <img src={AboutIcon} alt="about" className="icon" /> <span>About</span>
        </NavLink>

        <NavLink
          to="/favorites"
          className={({ isActive }) => (isActive ? "navlink active" : "navlink")}
        >
          <img src={require("../assets/favorite.png")} alt="favorites" className="icon" /> <span>Favorites</span>
        </NavLink>

        {/* Subscriptions link — now consistent with others */}
        <NavLink
          to="/subscriptions"
          className={({ isActive }) => (isActive ? "navlink active" : "navlink")}
        >
          <img src={SubsIcon} alt="subscriptions" className="icon" /> <span>Subscriptions</span>
        </NavLink>
      </nav>

      <button className="logout-btn" onClick={onLogout}>
        Logout
      </button>
      <div className="watermark">© EZTech</div>
    </div>
  );
}

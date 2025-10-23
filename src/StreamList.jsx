import React, { useContext } from "react";
import { Routes, Route } from "react-router-dom"; // ✅ No BrowserRouter here
import { AuthProvider, AuthContext } from "./context/AuthContext";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Favorites from "./pages/Favorites";
import Subscriptions from "./pages/Subscriptions";
import Login from "./Login";
import "./StreamList.css";

function AppContent() {
  const { user, logout } = useContext(AuthContext);

  if (!user) {
    return <Login />;
  }

  return (
    <div className="app-container">
      <Sidebar onLogout={logout} />
      <div className="main-content">
        <div className="topbar">
          <div className="user-info">
            <img src={user.avatar} alt="User Avatar" className="user-avatar" />
            <span className="user-name">{user.name}</span>
            <button className="logout-btn" onClick={logout}>Sign Out</button>
          </div>
        </div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/subscriptions" element={<Subscriptions />} />
        </Routes>
      </div>
    </div>
  );
}

export default function StreamList() {
  return (
    <AuthProvider>
      {/* ✅ Removed inner <Router> */}
      <AppContent />
    </AuthProvider>
  );
}


import React, { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import EZTechLogo from "./assets/EZTECH.JPG";
import GoogleLogo from "./assets/google.png";
import ProfileImg from "./assets/profile.jpg";
import "./StreamList.css";

export default function Login() {
  const { login } = useContext(AuthContext);

  const handleGoogleLogin = () => {
    const testUser = {
      name: "Aaron Burroughs",
      email: "aaronburroughs@testmail.com",
      avatar: ProfileImg,
    };
    login(testUser);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <img src={EZTechLogo} alt="EZTech Logo" className="login-logo" />
        <h2 style={{ color: "white", marginBottom: "20px" }}>Sign in</h2>
        <button className="google-btn" onClick={handleGoogleLogin}>
          <img src={GoogleLogo} alt="Google" className="google-icon" />
          Sign in with Google
        </button>
      </div>
    </div>
  );
}

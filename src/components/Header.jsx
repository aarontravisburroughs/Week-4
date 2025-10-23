import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { user, signOut } = useAuth();
  return (
    <header className="header">
      <div className="searchbar">
        <input className="input" placeholder="Search movies..." />
        <button className="btn">Search</button>
      </div>
      <div>
        {user ? (
          <div className="userchip">
            <img src={user.avatar} alt={user.name} />
            <span>{user.name}</span>
            <button className="btn" onClick={signOut}>Logout</button>
          </div>
        ) : null}
      </div>
    </header>
  );
}

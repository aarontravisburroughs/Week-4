import React, { useState, useEffect } from "react";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  const removeFavorite = (id) => {
    const updated = favorites.filter((f) => f.id !== id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="favorites-page" style={{ padding: '20px', color: 'white' }}>
      <h1 style={{ marginBottom: '20px' }}>Your Favorites</h1>
      {favorites.length === 0 ? (
        <p style={{ color: '#ccc' }}>You have no favorites yet.</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '20px',
          }}
        >
          {favorites.map((fav) => (
            <div
              key={fav.id}
              style={{
                background: '#222',
                borderRadius: '10px',
                padding: '10px',
                textAlign: 'center',
              }}
            >
              {fav.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w200${fav.poster_path}`}
                  alt={fav.title}
                  style={{
                    width: '100%',
                    height: '200px',
                    borderRadius: '8px',
                    objectFit: 'cover',
                  }}
                />
              ) : (
                <div
                  style={{
                    height: '200px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#333',
                    color: '#aaa',
                    borderRadius: '8px',
                  }}
                >
                  No Image
                </div>
              )}
              <h4 style={{ marginTop: '10px' }}>{fav.title}</h4>
              <button
                onClick={() => removeFavorite(fav.id)}
                style={{
                  marginTop: '8px',
                  backgroundColor: '#c33',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  padding: '6px 10px',
                  cursor: 'pointer',
                }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

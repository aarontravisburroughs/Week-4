import React, { useState, useEffect } from "react";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [list, setList] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    const savedFavs = JSON.parse(localStorage.getItem("favorites")) || [];
    const savedList = JSON.parse(localStorage.getItem("list")) || [];
    setFavorites(savedFavs);
    setList(savedList);
  }, []);

  useEffect(() => {
    localStorage.setItem("list", JSON.stringify(list));
  }, [list]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    setSearchResults([]);
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${process.env.REACT_APP_TMDB_API_KEY}&query=${encodeURIComponent(
          searchTerm
        )}`
      );
      const data = await response.json();
      if (data.results && data.results.length > 0) {
        setSearchResults(data.results);
      } else {
        setError("No results found.");
      }
    } catch (err) {
      setError("Error fetching data from TMDB.");
    }
    setLoading(false);
  };

  const addToList = (movie) => {
    if (!list.find((m) => m.id === movie.id)) {
      const updatedList = [...list, movie];
      setList(updatedList);
    }
  };

  const removeFromList = (id) => {
    const updatedList = list.filter((m) => m.id !== id);
    setList(updatedList);
  };

  const addToFavorites = (movie) => {
    if (!favorites.find((m) => m.id === movie.id)) {
      const updatedFavs = [...favorites, movie];
      setFavorites(updatedFavs);
      localStorage.setItem("favorites", JSON.stringify(updatedFavs));
    }
  };

  const playInConsole = (movie) => {
    console.log(`🎥 Playing ${movie.title} (${movie.release_date ? movie.release_date.substring(0, 4) : "N/A"}) in console mode...`);
    setToastMessage(`▶️ Now Playing: ${movie.title}`);
    setTimeout(() => setToastMessage(""), 2000);
  };

  return (
    <div className="page" style={{ padding: "20px", color: "white" }}>
      <h1 style={{ marginBottom: "15px" }}>StreamList Search</h1>
      <form onSubmit={handleSearch} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search for a movie..."
          style={{
            padding: "10px",
            width: "60%",
            borderRadius: "8px",
            border: "none",
            marginRight: "10px",
          }}
        />
        <button
          type="submit"
          style={{
            backgroundColor: "#444",
            color: "white",
            border: "none",
            borderRadius: "6px",
            padding: "10px 16px",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </form>

      {loading && <p>Searching TMDB...</p>}
      {error && <p style={{ color: "#f88" }}>{error}</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        {searchResults.map((movie) => {
          const isInList = list.some((m) => m.id === movie.id);
          const isFavorite = favorites.some((m) => m.id === movie.id);

          return (
            <div
              key={movie.id}
              style={{
                backgroundColor: "#222",
                borderRadius: "10px",
                padding: "10px",
                textAlign: "center",
              }}
            >
              {movie.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                  alt={movie.title}
                  style={{
                    borderRadius: "8px",
                    width: "100%",
                    height: "300px",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <div
                  style={{
                    height: "300px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#333",
                    color: "#aaa",
                    borderRadius: "8px",
                  }}
                >
                  No Image
                </div>
              )}
              <h3 style={{ marginTop: "10px" }}>{movie.title}</h3>
              <p style={{ color: "#ccc" }}>
                {movie.release_date
                  ? movie.release_date.substring(0, 4)
                  : "N/A"}
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <button
                  onClick={() => addToList(movie)}
                  disabled={isInList}
                  style={{
                    backgroundColor: isInList ? "#666" : "#444",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    padding: "6px 12px",
                    cursor: isInList ? "not-allowed" : "pointer",
                  }}
                >
                  {isInList ? "Added" : "Add to List"}
                </button>
                <button
                  onClick={() => addToFavorites(movie)}
                  disabled={isFavorite}
                  style={{
                    backgroundColor: isFavorite ? "#666" : "#555",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    padding: "6px 12px",
                    cursor: isFavorite ? "not-allowed" : "pointer",
                  }}
                >
                  {isFavorite ? "Favorited" : "Add to Favorites"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <h2 style={{ marginTop: "40px" }}>Your List</h2>
      {list.length === 0 ? (
        <p style={{ color: "#ccc" }}>No movies added yet.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginTop: "15px",
          }}
        >
          {list.map((m) => (
            <div
              key={m.id}
              style={{
                background: "#222",
                borderRadius: "10px",
                padding: "10px",
                textAlign: "center",
              }}
            >
              {m.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w200${m.poster_path}`}
                  alt={m.title}
                  style={{
                    width: "100%",
                    height: "300px",
                    borderRadius: "8px",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <div
                  style={{
                    height: "300px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#333",
                    color: "#aaa",
                    borderRadius: "8px",
                  }}
                >
                  No Image
                </div>
              )}
              <h4 style={{ marginTop: "10px" }}>{m.title}</h4>
              <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
                <button
                  onClick={() => removeFromList(m.id)}
                  style={{
                    backgroundColor: "#c33",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    padding: "6px 10px",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
                <button
                  onClick={() => playInConsole(m)}
                  style={{
                    backgroundColor: "#3c3",
                    color: "black",
                    border: "none",
                    borderRadius: "5px",
                    padding: "6px 12px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  PLAY IN CONSOLE
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {toastMessage && (
        <div
          style={{
            position: "fixed",
            bottom: "30px",
            right: "30px",
            backgroundColor: "#222",
            color: "white",
            padding: "12px 18px",
            borderRadius: "8px",
            boxShadow: "0 0 10px rgba(0,0,0,0.5)",
            fontWeight: "bold",
            opacity: 0.9,
            transition: "opacity 0.5s ease",
          }}
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

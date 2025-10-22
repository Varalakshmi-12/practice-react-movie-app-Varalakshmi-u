 import React, { useState } from "react";

export default function MovieSelector() {
  const [selectedGenre, setSelectedGenre] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [movies, setMovies] = useState([]);

  
  const genreData = {
        Action : ['Rambo', 'Chucky', 'Jaws'],
        Drama : ['Out of Africa', 'Lions', "The Great Escape"],
        Comedy : [' Airplane', 'Gremilins', '9 to 5'],
    };

  const handleFetchMovies = () => {
    
    setError("");
    setMovies([]);

    if (!selectedGenre) {
      setError(" Please select a genre before fetching movies!");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setMovies(genreData[selectedGenre]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div>
      
      <select
        value={selectedGenre}
        onChange={(e) => setSelectedGenre(e.target.value)}
        style={{
          padding: "10px",
          fontSize: "16px",
          marginRight: "10px",
        }}
      >
        <option value="">-- Select Genre --</option>
        <option value="Action">Action</option>
        <option value="Comedy">Comedy</option>
        <option value="Drama">Drama</option>
      </select>

      
      <button
        onClick={handleFetchMovies}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Fetch Movies
      </button>

      {isLoading && <p style={{ color: "blue" }}> Loading movies...</p>}

      
      {error && <p style={{ color: "red" }}>{error}</p>}

      
      {!isLoading && movies.length > 0 && (
        <ul style={{ listStyle:"none",padding:30, marginTop: "20px" }}>
          {movies.map((movie, index) => (
            <li key={index} style={{ margin: "5px 0", fontSize: "18px" }}>
               {movie}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
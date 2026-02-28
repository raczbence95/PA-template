import React, { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

const Task5 = () => {
  const [movie, setMovie] = useState(null);

  const fetchByRating = async () => {
    try {
      const res = await fetch(`${API_URL}/api/v1/movies/bestRating`);
      if (!res.ok) {
        throw new Error("Fetch failed");
      }
      const data = await res.json();
      console.log(data);
      setMovie(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <button onClick={fetchByRating}>Best</button>
      <p>{movie && movie.title}</p>
    </div>
  );
};

export default Task5;

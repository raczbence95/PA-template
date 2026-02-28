import React, { useEffect, useState } from "react";
import MovieList from "./MovieList";

const URL = import.meta.env.VITE_API_URL;

const Task6 = () => {
  const [movies, setMovies] = useState([]);
  const [counter, setCounter] = useState(0);

  const increment = () => {
    setCounter((prev) => prev + 1);
  };

  useEffect(() => {
    const fetchAllMovie = async () => {
      try {
        const res = await fetch(`${URL}/api/v1/movies`);
        if (!res.ok) {
          throw new Error("Fetch failed");
        }
        const data = await res.json();
        setMovies(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchAllMovie();
  }, []);

  return (
    <div>
      <p>{counter}</p>
      <MovieList movies={movies} onIncrement={increment} />
    </div>
  );
};

export default Task6;

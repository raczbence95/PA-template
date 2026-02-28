import React from "react";
import ListElement from "./ListElement";

const MovieList = ({ movies, onIncrement }) => {
  return (
    <div>
      <h1>Movie List</h1>
      <ul>
        {movies.map((m) => (
          <ListElement key={m._id} movie={m} onIncrement={onIncrement} />
        ))}
      </ul>
    </div>
  );
};

export default MovieList;

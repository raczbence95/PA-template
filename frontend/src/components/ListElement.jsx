import React from "react";

const ListElement = ({ movie, onIncrement }) => {
  return (
    <li onClick={onIncrement}>
      <h2>{movie.title}</h2>
      <p>{movie.year}</p>
    </li>
  );
};

export default ListElement;

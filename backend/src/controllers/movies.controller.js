import { asyncHandler } from "../utils/asyncHandler.js";
import { Movie } from "../models/Movie.model.js";

export const filterByRatingAfter2023 = asyncHandler(async (req, res) => {
  const bestMovies = await Movie.find({});
  const filteredMovie = bestMovies.filter((m) => m.year >= 2023);
  const sortedRating = [...filteredMovie].sort((a, b) => b.rating - a.rating);

  const bestRating = sortedRating[0];
  if (!bestRating) {
    res.status(404).json({ message: "Not found" });
  }

  res.status(200).json(bestRating);
});

export const getAllMovies = asyncHandler(async (req, res) => {
  const allMovies = await Movie.find({});

  if (!allMovies) {
    res.status(404).json({ message: "There is no any movies" });
  }
  res.status(200).json(allMovies);
});

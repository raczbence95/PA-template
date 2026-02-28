import { Router } from "express";
import {
  filterByRatingAfter2023,
  getAllMovies,
} from "../controllers/movies.controller.js";

const movieRouter = Router();

movieRouter.get("/bestRating", filterByRatingAfter2023);
movieRouter.get("/", getAllMovies);

export default movieRouter;

import { Router } from "express";
import {
  filterByCity,
  filterByLight,
  findByWord,
  getPlantsUnder100,
  getRoses,
  searchByLifeSpan,
  searchPlantByHeight,
} from "../controllers/plants.controller.js";

const plantRouter = Router();

plantRouter.get("/roses", getRoses);
plantRouter.get("/name/:word", findByWord);
plantRouter.get("/search/:height&:poisonus", searchPlantByHeight);
plantRouter.get("/searchByLifeSpan/:lifeSpan", searchByLifeSpan);
plantRouter.get("/filterByLight/:lightRequirement", filterByLight);
plantRouter.get("/filterByRegion/:filterByCity", filterByCity);
plantRouter.get("/getPlantUnderLifeSpan/:lifeSpan", getPlantsUnder100);

export default plantRouter;

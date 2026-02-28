import { asyncHandler } from "../utils/asyncHandler.js";
import { Plant } from "../models/plant.model.js";
//task1

export const getRoses = asyncHandler(async (req, res) => {
  /* const includeRoses = await Plant.find({ name: "/rózsa/" }); */
  const includeRoses = await Plant.find({
    name: { $regex: "rózsa", $options: "i" },
  });

  if (!includeRoses) {
    return res.status(404).json({ message: "Cant find any roses" });
  }

  res.status(200).json(includeRoses);
});

export const findByWord = asyncHandler(async (req, res) => {
  const { word } = req.params;

  /* const plant = await Plant.find({
    scientificName: { $regex: word, $options: "i" },
  }); */
  const plant = await Plant.find({ scientificName: new RegExp(word, "i") });

  if (!plant) {
    return res.status(404).json({ message: "Can not find any Roses" });
  }
  res.status(200).json(plant);
});

//Milyen magasság és hogy ne legyen poisonos, másfél méter alatt van és nem mérgező

export const searchPlantByHeight = asyncHandler(async (req, res) => {
  const { height, poisonus } = req.params;
  const plant = await Plant.find({
    height: { $lt: height },
    poisonus: poisonus,
  });

  if (!plant) {
    res.status(404).json({ message: "Not found" });
  }

  res.status(200).json(plant);
});

export const searchByLifeSpan = asyncHandler(async (req, res) => {
  const { lifeSpan } = req.params;

  const plants = await Plant.find({ lifeSpan: { $gte: lifeSpan } });

  if (!plants) {
    return res.status(404).json({ message: "Can not find plants" });
  }
  res.status(200).json({ plants });
});

export const filterByLight = asyncHandler(async (req, res) => {
  const { lightRequirement } = req.params;
  console.log(lightRequirement);

  const plants = await Plant.find({ lightRequirement: lightRequirement });

  if (!plants) {
    res.status(404).json({ message: "Plant not found" });
  }

  res.status(200).json({ plants });
});

export const filterByCity = asyncHandler(async (req, res) => {
  const { nativeRegion } = req.params;

  const plants = await Plant.find({
    nativeRegion: new RegExp(nativeRegion, "i"),
  });

  if (!plants) {
    res.status(404).json({ message: "Plant not found" });
  }

  res.status(200).json({ plants });
});

export const getPlantsUnder100 = asyncHandler(async (req, res) => {
  const { lifeSpan } = req.params;

  const plants = await Plant.find({
    lifeSpan: { $lte: lifeSpan },
  });
  if (!plants) {
    res.status(404).json({ message: "There is no any plants" });
  }
  res.status(200).json({ plants });
});

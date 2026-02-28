import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    year: {
      type: Number,
      min: 1888,
    },
    releaseDate: {
      type: Date,
    },
    rating: {
      type: Number,
      min: 0,
      max: 10,
    },
    isClassic: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

export const Movie = mongoose.model("Movie", movieSchema);

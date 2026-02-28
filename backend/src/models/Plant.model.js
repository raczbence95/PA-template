import mongoose from "mongoose";

const plantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 4,
      maxlength: 50,
    },
    scientificName: {
      type: String,
      required: [true, "Latin Name is required"],
      trim: true,
      minlength: 4,
      maxlength: 50,
    },
    poisonous: {
      type: Boolean,
      required: true,
    },
    lifeSpan: {
      type: Number,
      min: 1,
      max: 1000,
    },
    foundationDate: {
      type: Date,
      trim: true,
      min: ["400-01-01", "Can not be so old"],
      max: [Date.now, "Can not be in the future"],
    },
    height: {
      type: Number,
      required: true,
      min: 0,
      max: 3000,
    },
    lightRequirement: {
      type: String,
      trim: true,
      enum: [
        "Full Sun",
        "Partial Shade",
        "Shade",
        "Sun to Shade",
        "Partial Shade to Shade",
        "Partial Shade to Full Sun",
      ],
    },
    waterRequirement: {
      type: String,
      trim: true,
      enum: [
        "Very Low",
        "Low",
        "Low to Moderate",
        "Moderate",
        "High",
        "High (Wetlands)",
        "High (Aquatic)",
      ],
    },
    nativeRegion: {
      type: String,
      trim: true,
      required: true,
    },
  },
  { timestamps: true },
);

export const Plant = mongoose.model("Plant", plantSchema);

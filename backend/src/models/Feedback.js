import mongoose from "mongoose";

const PORTFOLIO_PAGES = [
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Achievements",
  "Contact",
];

const feedbackSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      maxlength: 80,
      default: "",
    },
    designation: {
      type: String,
      trim: true,
      maxlength: 100,
      default: "",
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    bestPage: {
      type: String,
      enum: ["", ...PORTFOLIO_PAGES],
      default: "",
    },
    bestPageReason: {
      type: String,
      trim: true,
      maxlength: 600,
      default: "",
    },
    improvePage: {
      type: String,
      enum: ["", ...PORTFOLIO_PAGES],
      default: "",
    },
    improveDetails: {
      type: String,
      trim: true,
      maxlength: 600,
      default: "",
    },
    generalFeedback: {
      type: String,
      trim: true,
      maxlength: 1500,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export const Feedback = mongoose.model("Feedback", feedbackSchema);
export { PORTFOLIO_PAGES };
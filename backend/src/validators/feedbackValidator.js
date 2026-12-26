import { PORTFOLIO_PAGES } from "../models/Feedback.js";

function cleanText(value, maxLen) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export function validateFeedbackPayload(body = {}) {
  const errors = [];

  const rating = Number(body.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    errors.push("Rating must be an integer between 1 and 5.");
  }

  const bestPage = cleanText(body.bestPage, 40);
  if (bestPage && !PORTFOLIO_PAGES.includes(bestPage)) {
    errors.push("Invalid bestPage selection.");
  }

  const improvePage = cleanText(body.improvePage, 40);
  if (improvePage && !PORTFOLIO_PAGES.includes(improvePage)) {
    errors.push("Invalid improvePage selection.");
  }

  const data = {
    name: cleanText(body.name, 80),
    designation: cleanText(body.designation, 100),
    rating: Number.isInteger(rating) ? rating : 0,
    bestPage,
    bestPageReason: cleanText(body.bestPageReason, 600),
    improvePage,
    improveDetails: cleanText(body.improveDetails, 600),
    generalFeedback: cleanText(body.generalFeedback, 1500),
  };

  return { valid: errors.length === 0, errors, data };
}
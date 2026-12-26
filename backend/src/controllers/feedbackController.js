import { Feedback } from "../models/Feedback.js";
import { validateFeedbackPayload } from "../validators/feedbackValidator.js";

export async function createFeedback(req, res, next) {
  try {
    const { valid, errors, data } = validateFeedbackPayload(req.body);
    if (!valid) {
      return res.status(400).json({ message: errors[0], errors });
    }

    const doc = await Feedback.create(data);
    return res.status(201).json({
      message: "Feedback saved",
      data: {
        id: doc._id,
        rating: doc.rating,
        bestPage: doc.bestPage,
        createdAt: doc.createdAt,
      },
    });
  } catch (err) {
    return next(err);
  }
}

export async function getFeedbackSummary(req, res, next) {
  try {
    const [stats] = await Feedback.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          averageRating: { $avg: "$rating" },
        },
      },
    ]);

    return res.json({
      total: stats?.total ?? 0,
      averageRating: stats ? Number(stats.averageRating.toFixed(1)) : 0,
    });
  } catch (err) {
    return next(err);
  }
}
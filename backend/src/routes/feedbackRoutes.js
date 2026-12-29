
import { Router } from "express";
import {
  createFeedback,
  getFeedbackSummary,
} from "../controllers/feedbackController.js";

const router = Router();

/**
 * @openapi
 * /api/feedback:
 *   post:
 *     summary: Submit portfolio feedback
 *     description: Saves visitor feedback to MongoDB.
 *     tags:
 *       - Feedback
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - rating
 *             properties:
 *               name:
 *                 type: string
 *                 example: Aasif
 *               designation:
 *                 type: string
 *                 example: Full Stack Developer
 *               rating:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *                 example: 5
 *               bestPage:
 *                 type: string
 *                 example: Projects
 *               bestPageReason:
 *                 type: string
 *                 example: I liked the project presentation.
 *               improvePage:
 *                 type: string
 *                 example: Skills
 *               improveDetails:
 *                 type: string
 *                 example: Add more technical details.
 *               generalFeedback:
 *                 type: string
 *                 example: Great portfolio!
 *     responses:
 *       201:
 *         description: Feedback saved successfully
 *       400:
 *         description: Invalid feedback data
 *       500:
 *         description: Server error
 */
router.post("/", createFeedback);

/**
 * @openapi
 * /api/feedback/summary:
 *   get:
 *     summary: Get feedback summary
 *     description: Returns total feedback count and average rating.
 *     tags:
 *       - Feedback
 *     responses:
 *       200:
 *         description: Feedback summary retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                   example: 9
 *                 averageRating:
 *                   type: number
 *                   example: 4.8
 *       500:
 *         description: Server error
 */
router.get("/summary", getFeedbackSummary);

export default router;

import { Router } from "express";
import {
  createFeedback,
  getFeedbackSummary,
} from "../controllers/feedbackController.js";

const router = Router();

router.post("/", createFeedback);
router.get("/summary", getFeedbackSummary);

export default router;
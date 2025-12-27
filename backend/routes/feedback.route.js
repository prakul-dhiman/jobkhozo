import express from "express";
import { submitFeedback } from "../controllers/feedback.controller.js";

const router = express.Router();

router.route("/submit").post(submitFeedback);

export default router;
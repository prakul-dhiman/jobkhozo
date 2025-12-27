import express from "express";
import { sendMessage } from "../controllers/chatbot.controller.js";

const router = express.Router();

router.route("/message").post(sendMessage);

export default router;
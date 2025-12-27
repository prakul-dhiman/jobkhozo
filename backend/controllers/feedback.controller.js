import { Feedback } from "../models/feedback.model.js";

export const submitFeedback = async (req, res) => {
    try {
        const { name, email, message } = req.body;
        
        if (!name || !email || !message) {
            return res.status(400).json({
                message: "All fields are required",
                success: false
            });
        }

        const feedback = await Feedback.create({
            name,
            email,
            message
        });

        return res.status(201).json({
            message: "Feedback submitted successfully",
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error",
            success: false
        });
    }
};
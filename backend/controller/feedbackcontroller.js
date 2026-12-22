const Feedback = require("../models/feedbackmodels");
const createFeedback = async (req, res) => {
    try {
        const { name, rating, comments } = req.body;
        const newFeedback = new Feedback({ name, rating, comments });

        await newFeedback.save();

        res.status(201).json({ message: "Feedback submitted successfully", feedback: newFeedback });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getFeedback = async (req, res) => {
    try {
        const feedbacks = await Feedback.find();

        res.status(200).json({ message: "Feedback fetched successfully", feedbacks });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const deleteFeedback = async (req, res) => {
    try {
        const { id } = req.params;

        const feedback = await Feedback.findByIdAndDelete(id);

        if (!feedback) {
            return res.status(404).json({
                message: "Feedback not found"
            });
        }

        res.status(200).json({
            message: "Feedback deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = { createFeedback, getFeedback, deleteFeedback };

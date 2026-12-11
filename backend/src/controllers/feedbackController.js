const Feedback = require('../models/Feedback');

const submitFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.create(req.validatedFeedback);

    return res.status(201).json({
      message: 'Feedback submitted successfully',
      feedback,
    });
  } catch (error) {
    console.error('Failed to submit feedback:', error);

    if (
      error &&
      (error.name === 'ValidationError' || error.name === 'CastError')
    ) {
      return res.status(400).json({
        message: 'Invalid feedback data',
      });
    }

    return res.status(500).json({
      message: 'Unable to submit feedback',
    });
  }
};

module.exports = {
  submitFeedback,
};

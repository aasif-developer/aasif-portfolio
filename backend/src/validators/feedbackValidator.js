const MAX_NAME_LENGTH = 100;
const MAX_MESSAGE_LENGTH = 1000;

const validateFeedback = (req, res, next) => {
  const errors = [];
  const sanitizedFeedback = {};

  if (
    !req.body ||
    typeof req.body !== 'object' ||
    Array.isArray(req.body)
  ) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: [
        {
          field: 'body',
          message: 'Request body must be a JSON object.',
        },
      ],
    });
  }

  const { name, rating, message } = req.body;

  if (name !== undefined) {
    if (typeof name !== 'string') {
      errors.push({
        field: 'name',
        message: 'Name must be a string.',
      });
    } else {
      const trimmedName = name.trim();

      if (trimmedName.length > MAX_NAME_LENGTH) {
        errors.push({
          field: 'name',
          message: `Name cannot exceed ${MAX_NAME_LENGTH} characters.`,
        });
      } else if (trimmedName) {
        sanitizedFeedback.name = trimmedName;
      }
    }
  }

  if (rating === undefined || rating === null || rating === '') {
    errors.push({
      field: 'rating',
      message: 'Rating is required.',
    });
  } else if (typeof rating !== 'number' || !Number.isFinite(rating)) {
    errors.push({
      field: 'rating',
      message: 'Rating must be a number.',
    });
  } else if (rating < 1 || rating > 5) {
    errors.push({
      field: 'rating',
      message: 'Rating must be between 1 and 5.',
    });
  } else {
    sanitizedFeedback.rating = rating;
  }

  if (message !== undefined) {
    if (typeof message !== 'string') {
      errors.push({
        field: 'message',
        message: 'Message must be a string.',
      });
    } else {
      const trimmedMessage = message.trim();

      if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
        errors.push({
          field: 'message',
          message: `Message cannot exceed ${MAX_MESSAGE_LENGTH} characters.`,
        });
      } else if (trimmedMessage) {
        sanitizedFeedback.message = trimmedMessage;
      }
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      message: 'Validation failed',
      errors,
    });
  }

  req.validatedFeedback = sanitizedFeedback;
  return next();
};

module.exports = validateFeedback;

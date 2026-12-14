const prisma = require('../config/db');

// POST /api/feedback
const createFeedback = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.sanitizedFeedback;

    const savedFeedback = await prisma.feedback.create({
      data: {
        name,
        email,
        subject,
        message,
      },
    });

    return res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully.',
      data: savedFeedback,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/feedback (Admin only)
const getAllFeedback = async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100);
    const skip = (page - 1) * limit;

    const [totalCount, feedbacks] = await Promise.all([
      prisma.feedback.count(),
      prisma.feedback.findMany({
        orderBy: { submittedAt: 'desc' },
        skip,
        take: limit,
      }),
    ]);

    return res.status(200).json({
      success: true,
      count: feedbacks.length,
      total: totalCount,
      page,
      totalPages: Math.ceil(totalCount / limit),
      data: feedbacks,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createFeedback,
  getAllFeedback,
};
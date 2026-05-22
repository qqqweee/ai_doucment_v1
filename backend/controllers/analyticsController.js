import ExtractionAnalytics from "../models/ExtractionAnalytics.js";

export const getAnalytics = async (req, res) => {
  try {
    const totalInvoices = await ExtractionAnalytics.countDocuments();

    const successfulExtractions = await ExtractionAnalytics.countDocuments({
      extractionSuccess: true,
    });

    const failedExtractions = await ExtractionAnalytics.countDocuments({
      extractionSuccess: false,
    });

    const analytics = await ExtractionAnalytics.aggregate([
      {
        $group: {
          _id: null,

          averageConfidence: {
            $avg: "$confidenceScore",
          },

          averageExecutionTime: {
            $avg: "$executionTime",
          },

          totalTokenUsage: {
            $sum: "$tokenUsage",
          },

          totalEstimatedCost: {
            $sum: "$estimatedCost",
          },

          averageExtractionScore: {
            $avg: "$extractionScore.extractionScore",
          },
        },
      },
    ]);

    const modelUsage = await ExtractionAnalytics.aggregate([
      {
        $group: {
          _id: "$modelUsed",

          count: {
            $sum: 1,
          },
        },
      },

      {
        $sort: {
          count: -1,
        },
      },
    ]);

    const dailyExtractions = await ExtractionAnalytics.aggregate([
      {
        $group: {
          _id: "$dayKey",

          count: {
            $sum: 1,
          },
        },
      },

      {
        $sort: {
          _id: 1,
        },
      },
    ]);

    return res.status(200).json({
      success: true,

      data: {
        totalInvoices,

        successfulExtractions,

        failedExtractions,

        averageConfidence: analytics[0]?.averageConfidence || 0,

        averageExecutionTime: analytics[0]?.averageExecutionTime || 0,

        totalTokenUsage: analytics[0]?.totalTokenUsage || 0,

        totalEstimatedCost: analytics[0]?.totalEstimatedCost || 0,

        averageExtractionScore: analytics[0]?.averageExtractionScore || 0,

        modelUsage,

        dailyExtractions,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

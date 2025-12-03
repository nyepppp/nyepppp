const Analytics = require('../models/Analytics');
const APIActivity = require('../models/APIActivity');
const { exportAnalyticsToCSV } = require('../utils/csvExport');
const fs = require('fs');
const path = require('path');

const getBusinessOverview = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;

    const query = {};
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const analytics = await Analytics.find(query).sort({ date: -1 });

    let summary = {
      totalDAU: 0,
      totalMAU: 0,
      totalApiCalls: 0,
      avgConversionRate: 0,
    };

    if (analytics.length > 0) {
      summary = {
        totalDAU: analytics.reduce((sum, a) => sum + a.dau, 0),
        totalMAU: analytics[0].mau,
        totalApiCalls: analytics.reduce((sum, a) => sum + a.totalApiCalls, 0),
        avgConversionRate: (
          analytics.reduce((sum, a) => sum + a.userConversionRate, 0) / analytics.length
        ).toFixed(4),
      };
    }

    res.json({ data: summary, details: analytics });
  } catch (error) {
    next(error);
  }
};

const getTokenConsumptionDashboard = async (req, res, next) => {
  try {
    const { startDate, endDate, interval = 'daily' } = req.query;

    const query = {};
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const analytics = await Analytics.find(query).sort({ date: 1 });

    const chartData = analytics.map(a => ({
      date: a.date.toISOString().split('T')[0],
      tokenConsumption: a.tokenConsumption,
      cost: a.totalCost,
    }));

    res.json({ data: chartData });
  } catch (error) {
    next(error);
  }
};

const getMonthlyBudgetComparison = async (req, res, next) => {
  try {
    const currentMonth = new Date();
    currentMonth.setDate(1);

    const analytics = await Analytics.findOne({
      date: { $gte: currentMonth },
    }).sort({ date: -1 });

    const data = analytics
      ? {
          budget: analytics.monthlyBudget,
          spent: analytics.totalCost,
          remaining: analytics.monthlyBudget - analytics.totalCost,
          percentageUsed: (
            (analytics.totalCost / analytics.monthlyBudget) *
            100
          ).toFixed(2),
        }
      : { budget: 0, spent: 0, remaining: 0, percentageUsed: 0 };

    res.json({ data });
  } catch (error) {
    next(error);
  }
};

const getBudgetAlerts = async (req, res, next) => {
  try {
    const alerts = await Analytics.find({
      budgetAlerts: { $elemMatch: { triggered: true } },
    }).sort({ date: -1 });

    res.json({ data: alerts });
  } catch (error) {
    next(error);
  }
};

const createBudgetAlert = async (req, res, next) => {
  try {
    const { threshold, message } = req.body;

    const latestAnalytics = await Analytics.findOne().sort({ date: -1 });

    if (!latestAnalytics) {
      return res.status(404).json({ message: 'No analytics data found' });
    }

    latestAnalytics.budgetAlerts.push({
      threshold,
      triggered: false,
      triggeredAt: null,
    });

    await latestAnalytics.save();

    res.status(201).json({ data: latestAnalytics });
  } catch (error) {
    next(error);
  }
};

const getFeatureUsageRanking = async (req, res, next) => {
  try {
    const { limit = 10 } = req.query;

    const latestAnalytics = await Analytics.findOne().sort({ date: -1 });

    if (!latestAnalytics) {
      return res.status(404).json({ message: 'No analytics data found' });
    }

    const featureUsage = Array.from(latestAnalytics.featureUsage.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, parseInt(limit));

    res.json({
      data: {
        featureUsage,
        wordProcessorToggleRate: latestAnalytics.wordProcessorToggleRate,
        screenshotUsageFrequency: latestAnalytics.screenshotUsageFrequency,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getPerformanceMetrics = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;

    const query = {};
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const analytics = await Analytics.find(query).sort({ date: -1 });

    const apiMetrics = await APIActivity.aggregate([
      {
        $match: {
          createdAt: {
            $gte: startDate ? new Date(startDate) : new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
            $lte: endDate ? new Date(endDate) : new Date(),
          },
        },
      },
      {
        $group: {
          _id: null,
          totalRequests: { $sum: 1 },
          avgResponseTime: { $avg: '$responseTime' },
          errorCount: {
            $sum: {
              $cond: [{ $gte: ['$statusCode', 400] }, 1, 0],
            },
          },
        },
      },
    ]);

    const metrics = apiMetrics[0]
      ? {
          apiFailureRate: (
            (apiMetrics[0].errorCount / apiMetrics[0].totalRequests) *
            100
          ).toFixed(2),
          avgResponseLatency: apiMetrics[0].avgResponseTime.toFixed(2),
          clientErrorCount: apiMetrics[0].errorCount,
        }
      : {
          apiFailureRate: 0,
          avgResponseLatency: 0,
          clientErrorCount: 0,
        };

    res.json({ data: metrics, details: analytics });
  } catch (error) {
    next(error);
  }
};

const exportAnalyticsCSV = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;

    const query = {};
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const analytics = await Analytics.find(query).sort({ date: -1 });

    const fileName = `analytics_${Date.now()}.csv`;
    const filePath = path.join(process.cwd(), 'temp', fileName);

    if (!fs.existsSync(path.dirname(filePath))) {
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
    }

    await exportAnalyticsToCSV(analytics, filePath);

    res.download(filePath, fileName, (err) => {
      if (err) {
        console.error('Error downloading file:', err);
      }
      fs.unlink(filePath, (error) => {
        if (error) console.error('Error deleting temp file:', error);
      });
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getBusinessOverview,
  getTokenConsumptionDashboard,
  getMonthlyBudgetComparison,
  getBudgetAlerts,
  createBudgetAlert,
  getFeatureUsageRanking,
  getPerformanceMetrics,
  exportAnalyticsCSV,
};

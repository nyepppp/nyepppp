const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/business-overview', authenticate, authorize('admin', 'operator', 'viewer'), analyticsController.getBusinessOverview);
router.get('/token-consumption', authenticate, authorize('admin', 'operator', 'viewer'), analyticsController.getTokenConsumptionDashboard);
router.get('/budget-comparison', authenticate, authorize('admin', 'operator', 'viewer'), analyticsController.getMonthlyBudgetComparison);
router.get('/budget-alerts', authenticate, authorize('admin', 'operator'), analyticsController.getBudgetAlerts);
router.post('/budget-alerts', authenticate, authorize('admin'), analyticsController.createBudgetAlert);
router.get('/feature-usage', authenticate, authorize('admin', 'operator', 'viewer'), analyticsController.getFeatureUsageRanking);
router.get('/performance-metrics', authenticate, authorize('admin', 'technician', 'viewer'), analyticsController.getPerformanceMetrics);
router.get('/export', authenticate, authorize('admin', 'operator'), analyticsController.exportAnalyticsCSV);

module.exports = router;

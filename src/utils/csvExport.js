const { createObjectCsvWriter } = require('csv-writer');

const exportUsersToCSV = async (users, filePath) => {
  const records = users.map(user => ({
    uid: user.uid,
    email: user.email,
    phone: user.phone || 'N/A',
    registrationTime: user.registrationTime.toISOString(),
    lastActiveTime: user.lastActiveTime.toISOString(),
    isFrozen: user.isFrozen ? 'Yes' : 'No',
  }));

  const csvWriter = createObjectCsvWriter({
    path: filePath,
    header: [
      { id: 'uid', title: 'UID' },
      { id: 'email', title: 'Email' },
      { id: 'phone', title: 'Phone' },
      { id: 'registrationTime', title: 'Registration Time' },
      { id: 'lastActiveTime', title: 'Last Active Time' },
      { id: 'isFrozen', title: 'Frozen Status' },
    ],
  });

  await csvWriter.writeRecords(records);
};

const exportAnalyticsToCSV = async (analytics, filePath) => {
  const records = analytics.map(data => ({
    date: data.date.toISOString(),
    dau: data.dau,
    mau: data.mau,
    totalApiCalls: data.totalApiCalls,
    userConversionRate: `${(data.userConversionRate * 100).toFixed(2)}%`,
    tokenConsumption: data.tokenConsumption,
    totalCost: `${data.totalCost.toFixed(2)}`,
    apiFailureRate: `${(data.apiFailureRate * 100).toFixed(2)}%`,
    avgResponseLatency: `${data.avgResponseLatency}ms`,
  }));

  const csvWriter = createObjectCsvWriter({
    path: filePath,
    header: [
      { id: 'date', title: 'Date' },
      { id: 'dau', title: 'DAU' },
      { id: 'mau', title: 'MAU' },
      { id: 'totalApiCalls', title: 'Total API Calls' },
      { id: 'userConversionRate', title: 'Conversion Rate' },
      { id: 'tokenConsumption', title: 'Token Consumption' },
      { id: 'totalCost', title: 'Total Cost' },
      { id: 'apiFailureRate', title: 'API Failure Rate' },
      { id: 'avgResponseLatency', title: 'Avg Response Latency' },
    ],
  });

  await csvWriter.writeRecords(records);
};

module.exports = {
  exportUsersToCSV,
  exportAnalyticsToCSV,
};

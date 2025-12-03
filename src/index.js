const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const { connectDB } = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

const userRoutes = require('./routes/userRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const modelConfigRoutes = require('./routes/modelConfigRoutes');
const featureMappingRoutes = require('./routes/featureMappingRoutes');
const promptTemplateRoutes = require('./routes/promptTemplateRoutes');
const systemSwitchRoutes = require('./routes/systemSwitchRoutes');
const adminUserRoutes = require('./routes/adminUserRoutes');
const versionManagementRoutes = require('./routes/versionManagementRoutes');

const app = express();

connectDB();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/users', userRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/model-configs', modelConfigRoutes);
app.use('/api/feature-mappings', featureMappingRoutes);
app.use('/api/prompt-templates', promptTemplateRoutes);
app.use('/api/system-switches', systemSwitchRoutes);
app.use('/api/admin-users', adminUserRoutes);
app.use('/api/versions', versionManagementRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Admin backend system is running' });
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Admin backend system listening on port ${PORT}`);
});

module.exports = app;

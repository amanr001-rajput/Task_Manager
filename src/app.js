 const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const { protect } = require('./middleware/authMiddleware.js');
const taskRoutes = require('./routes/taskRoutes');

const errorHandler = require('./middleware/errorMiddleware');

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

const app = express();

// CORS Configuration
const corsOptions = {
  origin: 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(express.json());
app.use(cors(corsOptions));
app.use('/api/v1/tasks', taskRoutes);
app.use('/api/v1/auth', authRoutes);
app.use(errorHandler);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/', (req, res) => {
  res.send('API is running...');
});

app.get('/api/v1/protected', protect, (req, res) => {
  res.json({
    message: "Access granted",
    user: req.user
  });
});

module.exports = app;
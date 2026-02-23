const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB } = require('./config/db');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Database Connection (Supabase Client used directly in models)
console.log('Connected to Supabase via HTTPS');

// Routes
const incidentRoutes = require('./routes/incident.routes');
const mlRoutes = require('./routes/ml.routes');
const uploadRoutes = require('./routes/upload.routes');
const userRoutes = require('./routes/user.routes');
const announcementRoutes = require('./routes/announcement.routes');

app.use('/api/incidents', incidentRoutes);
app.use('/api/predict-severity', mlRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/users', userRoutes);
app.use('/api/announcements', announcementRoutes);
// app.use('/api/auth', require('./routes/auth.routes')); // Placeholder

app.get('/', (req, res) => {
  res.send('Grid Incident Reporting System API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

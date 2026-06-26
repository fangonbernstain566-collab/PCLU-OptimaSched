import express from 'express';
import cors from 'cors';
import scheduleRoutes from './modules/schedules/schedule.routes';
import fs from 'fs';
import path from 'path';

const app = express();

app.use(cors());
app.use(express.json());

// Ensure U: Drive storage directories exist on boot
const logPath = process.env.LOG_PATH || path.join(__dirname, '../../storage/logs');
if (!fs.existsSync(logPath)) {
    fs.mkdirSync(logPath, { recursive: true });
}

// Routes
app.use('/api/schedules', scheduleRoutes);

// Basic health check
app.get('/health', (req, res) => {
    res.json({ status: 'OptimaSched API is running smoothly.' });
});

export default app;
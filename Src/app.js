import express from 'express';
import schedulerRoutes from './routes/schedulerRoutes.js';

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server healthy'
    });
});

app.use('/api', schedulerRoutes);

export default app;
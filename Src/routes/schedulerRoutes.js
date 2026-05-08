import express from 'express';

import {
    scheduleVehicles
} from '../controllers/schedulerController.js';

const router = express.Router();

router.get('/schedule', scheduleVehicles);

export default router;
import {
    getDepots
} from '../services/depotService.js';

import {
    getVehicles
} from '../services/vehicleService.js';

import {
    optimizeTasks
} from '../services/knapsackService.js';

export const scheduleVehicles = async (req, res) => {

    try {

        const token =
            req.headers.authorization?.replace(
                'Bearer ',
                ''
            );

        console.log('TOKEN:', token);

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Token missing'
            });
        }

        const depots = await getDepots(token);

        const vehicles = await getVehicles(token);

        const results = depots.map((depot) => {

            const optimized = optimizeTasks(
                vehicles,
                depot.MechanicHours
            );

           return {
    depotId: depot.ID,
    availableHours: depot.MechanicHours,

    totalTasksSelected:
        optimized.selectedTasks.length,

    totalImpact:
        optimized.totalImpact,

    totalDuration:
        optimized.selectedTasks.reduce(
            (sum, task) =>
                sum + task.Duration,
            0
        ),

    remainingHours:
        depot.MechanicHours -
        optimized.selectedTasks.reduce(
            (sum, task) =>
                sum + task.Duration,
            0
        ),

    selectedTasks:
        optimized.selectedTasks
};
        });

        res.status(200).json({
            success: true,
            data: results
        });

    } catch (error) {

        console.log(
            'ERROR:',
            error.response?.data || error.message
        );

        res.status(500).json({
            success: false,
            message:
                error.response?.data ||
                error.message
        });
    }
};
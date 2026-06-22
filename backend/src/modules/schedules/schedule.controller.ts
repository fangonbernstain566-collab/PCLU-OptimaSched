import { Request, Response } from 'express';
import { ScheduleService } from './schedule.service';

export const getSchedules = async (req: Request, res: Response) => {
    try {
        const schedules = await ScheduleService.getAllSchedules();
        res.json(schedules);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving schedules', error });
    }
};

export const createSchedule = async (req: Request, res: Response) => {
    try {
        const newSchedule = await ScheduleService.createSchedule(req.body);
        res.status(201).json({ message: 'Schedule created successfully', data: newSchedule });
    } catch (error: any) {
        // Check if error is from our conflict engine
        try {
            const conflicts = JSON.parse(error.message);
            res.status(409).json({ message: 'Scheduling Conflict', conflicts });
        } catch {
            res.status(500).json({ message: 'Server error', error: error.message });
        }
    }
};
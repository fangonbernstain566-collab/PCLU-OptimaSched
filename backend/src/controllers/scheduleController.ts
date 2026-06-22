import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Fetch all schedules with their related Room and Subject data
export const getSchedules = async (req: Request, res: Response) => {
    try {
        const schedules = await prisma.schedule.findMany({
            include: {
                room: true,
                subject: true,
            },
        });
        res.json(schedules);
    } catch (error) {
        console.error("Error fetching schedules:", error);
        res.status(500).json({ error: "Failed to fetch schedules" });
    }
};

// Create a new schedule entry
export const createSchedule = async (req: Request, res: Response) => {
    const { day_of_week, start_time, end_time, room_id, subject_id } = req.body;
    
    try {
        const newSchedule = await prisma.schedule.create({
            data: {
                day_of_week,
                start_time,
                end_time,
                room_id: Number(room_id),
                subject_id: Number(subject_id),
            },
        });
        res.status(201).json(newSchedule);
    } catch (error) {
        console.error("Error creating schedule:", error);
        res.status(400).json({ error: "Could not create schedule" });
    }
};
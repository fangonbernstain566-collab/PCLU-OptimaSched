import { pool } from '../../config/database';
import { detectConflicts, ScheduleInput } from '../../utils/conflictEngine';

export class ScheduleService {
    
    static async getAllSchedules() {
        const result = await pool.query(`
            SELECT s.*, i.first_name, i.last_name, r.room_name, sub.subject_code, sec.section_name 
            FROM schedules s
            JOIN instructors i ON s.instructor_id = i.id
            JOIN rooms r ON s.room_id = r.id
            JOIN subjects sub ON s.subject_id = sub.id
            JOIN sections sec ON s.section_id = sec.id
        `);
        return result.rows;
    }

    static async createSchedule(data: ScheduleInput) {
        // Fetch existing schedules to check for conflicts
        const existingSchedulesReq = await pool.query(`
            SELECT * FROM schedules 
            WHERE day_of_week = $1 AND semester = $2 AND academic_year = $3
        `, [data.day_of_week, data.semester, data.academic_year]);

        const conflicts = detectConflicts(data, existingSchedulesReq.rows);
        
        if (conflicts.length > 0) {
            throw new Error(JSON.stringify(conflicts)); // Throwing for controller to catch
        }

        const insertQuery = `
            INSERT INTO schedules 
            (subject_id, instructor_id, room_id, section_id, day_of_week, start_time, end_time, academic_year, semester)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *;
        `;
        
        const result = await pool.query(insertQuery, [
            data.subject_id, data.instructor_id, data.room_id, data.section_id, 
            data.day_of_week, data.start_time, data.end_time, 
            data.academic_year, data.semester
        ]);

        return result.rows[0];
    }
}
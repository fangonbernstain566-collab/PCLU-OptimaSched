export interface ScheduleInput {
    id?: number;
    subject_id: number;
    instructor_id: number;
    room_id: number;
    section_id: number;
    day_of_week: string;
    start_time: string; // Format "HH:mm:ss"
    end_time: string;   // Format "HH:mm:ss"
    semester: string;
    academic_year: string;
}

export const detectConflicts = (newSched: ScheduleInput, existingSchedules: ScheduleInput[]) => {
    const conflicts = [];

    for (const sched of existingSchedules) {
        // Only check same semester/year and day
        if (sched.semester !== newSched.semester || 
            sched.academic_year !== newSched.academic_year || 
            sched.day_of_week !== newSched.day_of_week) {
            continue;
        }

        // Ignore self if updating
        if (newSched.id && sched.id === newSched.id) continue;

        // Time overlap logic: startA < endB AND endA > startB
        const isOverlapping = (newSched.start_time < sched.end_time) && (newSched.end_time > sched.start_time);

        if (isOverlapping) {
            if (sched.instructor_id === newSched.instructor_id) {
                conflicts.push(`Instructor double-booked from ${sched.start_time} to ${sched.end_time}.`);
            }
            if (sched.room_id === newSched.room_id) {
                conflicts.push(`Room double-booked from ${sched.start_time} to ${sched.end_time}.`);
            }
            if (sched.section_id === newSched.section_id) {
                conflicts.push(`Section has another class from ${sched.start_time} to ${sched.end_time}.`);
            }
        }
    }

    return conflicts;
};
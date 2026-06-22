import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3000/api',
});

// Phase 2: Create Schedule
export const createSchedule = (data: any) => api.post('/schedules', data);

// Phase 4: Fetch Data
export const getSchedules = () => api.get('/schedules');
export const getRooms = () => api.get('/rooms');
export const getInstructors = () => api.get('/instructors');

export default api;
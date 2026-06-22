import { useState } from 'react';
import { Calendar as CalendarIcon, MapPin } from 'lucide-react';

// Temporary mock data so you can see the matrix immediately before seeding the database
const mockSchedules = [
    { id: 1, room_id: 1, subject: 'CS101 - Intro to Programming', day: 'Monday', start: '09:00', end: '10:30', instructor: 'Prof. Dela Cruz' },
    { id: 2, room_id: 1, subject: 'CS102 - Data Structures', day: 'Wednesday', start: '13:00', end: '15:00', instructor: 'Prof. Santos' },
    { id: 3, room_id: 2, subject: 'MATH201 - Calculus', day: 'Tuesday', start: '10:00', end: '11:30', instructor: 'Prof. Reyes' },
];

const mockRooms = [
    { id: 1, name: 'CompLab 1', capacity: 40 },
    { id: 2, name: 'Lec Rm 202', capacity: 50 },
];

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const timeSlots = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

export const RoomMatrix = () => {
    const [selectedRoom, setSelectedRoom] = useState(mockRooms[0].id);
    const [schedules] = useState(mockSchedules);

    // Filter schedules for the currently selected room
    const currentRoomSchedules = schedules.filter(s => s.room_id === selectedRoom);

    // Helper to check if a schedule exists in a specific time/day cell
    const getScheduleForSlot = (day: string, time: string) => {
        return currentRoomSchedules.find(s => s.day === day && s.start === time);
    };

    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                    <CalendarIcon className="text-indigo-500" size={32} />
                    Room Matrix
                </h1>
                
                {/* Room Selector */}
                <div className="flex items-center gap-3 bg-slate-800 p-2 rounded-lg border border-slate-700">
                    <MapPin className="text-slate-400 ml-2" size={20} />
                    <select 
                        className="bg-transparent text-white outline-none p-2 cursor-pointer font-medium"
                        value={selectedRoom}
                        onChange={(e) => setSelectedRoom(Number(e.target.value))}
                    >
                        {mockRooms.map(room => (
                            <option key={room.id} value={room.id}>{room.name} (Cap: {room.capacity})</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* The Matrix Grid */}
            <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden shadow-lg overflow-x-auto min-h-[500px]">
                <table className="w-full text-left border-collapse min-w-[800px]">
                    <thead>
                        <tr>
                            <th className="p-4 border-b border-r border-slate-700 bg-slate-900/50 w-24 text-slate-400 font-semibold text-center">Time</th>
                            {days.map(day => (
                                <th key={day} className="p-4 border-b border-slate-700 bg-slate-900/50 text-slate-300 font-semibold text-center w-48">
                                    {day}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {timeSlots.map(time => (
                            <tr key={time} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
                                <td className="p-4 border-r border-slate-700 text-slate-400 font-medium text-center bg-slate-900/20">
                                    {time}
                                </td>
                                {days.map(day => {
                                    const sched = getScheduleForSlot(day, time);
                                    return (
                                        <td key={`${day}-${time}`} className="p-2 border-r border-slate-700/50 relative h-24">
                                            {sched ? (
                                                <div className="absolute inset-2 bg-indigo-600/20 border border-indigo-500/50 rounded-md p-2 flex flex-col justify-center shadow-inner overflow-hidden">
                                                    <span className="text-indigo-300 font-bold text-xs truncate">{sched.subject}</span>
                                                    <span className="text-slate-400 text-[10px] truncate mt-0.5">{sched.instructor}</span>
                                                </div>
                                            ) : (
                                                <div className="h-full w-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                                    <button className="text-slate-500 text-xs hover:text-indigo-400">+ Add</button>
                                                </div>
                                            )}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
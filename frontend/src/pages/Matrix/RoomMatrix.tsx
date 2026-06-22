import { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, MapPin, Loader2 } from 'lucide-react';

// Interfaces for type safety
interface Schedule {
    id: number;
    day_of_week: string;
    start_time: string;
    end_time: string;
    room_id: number;
    subject: { name: string }; // Assuming your API returns nested subject data
}

export const RoomMatrix = () => {
    const [selectedRoom, setSelectedRoom] = useState<number>(1);
    const [schedules, setSchedules] = useState<Schedule[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [rooms, setRooms] = useState<any[]>([]); // To store real rooms from DB

    // 1. Fetch data from your Express API
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                // Fetch both rooms and schedules
                const [schedRes, roomRes] = await Promise.all([
                    fetch('http://localhost:3000/api/schedules'),
                    fetch('http://localhost:3000/api/rooms')
                ]);
                
                const schedData = await schedRes.json();
                const roomData = await roomRes.json();
                
                setSchedules(schedData);
                setRooms(roomData);
            } catch (err) {
                console.error("Error fetching data:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const timeSlots = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

    const getScheduleForSlot = (day: string, time: string) => {
        return schedules.find(s => s.day_of_week === day && s.start_time === time && s.room_id === selectedRoom);
    };

    if (loading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin text-indigo-500" size={48} /></div>;

    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            {/* ... Header and Room Selector (Ensure you map 'rooms' here instead of mockRooms) */}
            <select value={selectedRoom} onChange={(e) => setSelectedRoom(Number(e.target.value))}>
                {rooms.map(room => <option key={room.id} value={room.id}>{room.name}</option>)}
            </select>

            {/* Grid Remains Mostly the Same, just using 'schedules' state */}
            {/* ... */}
        </div>
    );
};
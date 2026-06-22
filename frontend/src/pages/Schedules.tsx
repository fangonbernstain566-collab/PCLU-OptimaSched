import { useState, FormEvent } from 'react';
import { createSchedule } from '../api'; // Assume this is from your Phase 2 api/index.ts
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

export const Schedules = () => {
    const [conflicts, setConflicts] = useState<string[]>([]);
    const [successMessage, setSuccessMessage] = useState('');

    // Temporary mock IDs for testing the form
    const [formData, setFormData] = useState({
        subject_id: 1,
        instructor_id: 1,
        room_id: 1,
        section_id: 1,
        day_of_week: 'Monday',
        start_time: '09:00:00',
        end_time: '10:30:00',
        semester: '1st Semester',
        academic_year: '2026-2027'
    });

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setConflicts([]);
        setSuccessMessage('');

        try {
            await createSchedule(formData);
            setSuccessMessage('Schedule successfully created with zero conflicts!');
        } catch (error: any) {
            if (error.response?.status === 409) {
                // The Node backend caught an overlap!
                setConflicts(error.response.data.conflicts);
            } else {
                setConflicts(['A server error occurred. Ensure backend is running.']);
            }
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold text-white mb-8">Schedule Management</h1>

            {/* Conflict Alert Banner */}
            {conflicts.length > 0 && (
                <div className="bg-red-500/10 border-l-4 border-red-500 p-4 rounded-r-lg">
                    <div className="flex items-center gap-3 mb-2">
                        <AlertTriangle className="text-red-500" />
                        <h3 className="text-red-500 font-bold text-lg">Scheduling Conflict Detected</h3>
                    </div>
                    <ul className="list-disc ml-10 text-red-400">
                        {conflicts.map((c, i) => <li key={i}>{c}</li>)}
                    </ul>
                </div>
            )}

            {/* Success Banner */}
            {successMessage && (
                <div className="bg-emerald-500/10 border-l-4 border-emerald-500 p-4 rounded-r-lg flex items-center gap-3">
                    <CheckCircle2 className="text-emerald-500" />
                    <p className="text-emerald-400 font-bold">{successMessage}</p>
                </div>
            )}

            {/* Minimalist Form */}
            <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-xl border border-slate-700 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Day of Week</label>
                        <select 
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={formData.day_of_week}
                            onChange={(e) => setFormData({...formData, day_of_week: e.target.value})}
                        >
                            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => (
                                <option key={day} value={day}>{day}</option>
                            ))}
                        </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">Start Time</label>
                            <input 
                                type="time" step="1800"
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                                value={formData.start_time}
                                onChange={(e) => setFormData({...formData, start_time: e.target.value + ":00"})}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">End Time</label>
                            <input 
                                type="time" step="1800"
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                                value={formData.end_time}
                                onChange={(e) => setFormData({...formData, end_time: e.target.value + ":00"})}
                            />
                        </div>
                    </div>
                </div>
                <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-colors w-full md:w-auto">
                    Save Schedule
                </button>
            </form>
        </div>
    );
};
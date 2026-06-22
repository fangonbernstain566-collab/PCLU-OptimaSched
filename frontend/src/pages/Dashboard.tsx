import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, Layers, BookOpen, AlertTriangle } from 'lucide-react';

const mockUtilizationData = [
    { name: 'CompLab 1', rate: 85 },
    { name: 'Lec Rm 202', rate: 60 },
    { name: 'Sci Lab A', rate: 45 },
    { name: 'Main Hall', rate: 90 },
    { name: 'Room 101', rate: 30 },
];

export const Dashboard = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-white mb-8">System Overview</h1>
            
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { title: 'Total Instructors', value: '142', icon: Users, color: 'text-blue-400' },
                    { title: 'Active Rooms', value: '45', icon: Layers, color: 'text-indigo-400' },
                    { title: 'Subjects Offered', value: '89', icon: BookOpen, color: 'text-emerald-400' },
                    { title: 'Conflicts Prevented', value: '12', icon: AlertTriangle, color: 'text-amber-400' },
                ].map((stat) => (
                    <div key={stat.title} className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm flex items-center gap-4">
                        <div className={`p-4 rounded-lg bg-slate-900 ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm font-medium">{stat.title}</p>
                            <p className="text-2xl font-bold text-white">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="mt-8 bg-slate-800 p-6 rounded-xl border border-slate-700">
                <h3 className="text-xl font-bold text-white mb-6">Room Utilization Rates</h3>
                <div className="h-80 w-full text-sm">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={mockUtilizationData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                            <XAxis dataKey="name" stroke="#94a3b8" />
                            <YAxis stroke="#94a3b8" tickFormatter={(value) => `${value}%`} />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                                itemStyle={{ color: '#818cf8' }}
                            />
                            <Bar dataKey="rate" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};
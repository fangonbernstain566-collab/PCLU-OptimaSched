import { LayoutDashboard, Calendar, Users, Home, BookOpen, Layers, BarChart3 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Schedules', path: '/schedules', icon: Calendar },
    { name: 'Room Matrix', path: '/matrix/rooms', icon: Home },
    { name: 'Instructor Matrix', path: '/matrix/instructors', icon: Users },
    { name: 'Subjects', path: '/subjects', icon: BookOpen },
    { name: 'Rooms', path: '/rooms', icon: Layers },
    { name: 'Reports', path: '/reports', icon: BarChart3 },
];

export const Sidebar = () => {
    const location = useLocation();
    return (
        <aside className="w-64 bg-slate-900 h-screen text-white fixed left-0 top-0 overflow-y-auto">
            <div className="p-6 text-2xl font-bold border-b border-slate-800">OptimaSched</div>
            <nav className="mt-6">
                {navItems.map((item) => (
                    <Link key={item.name} to={item.path}
                        className={`flex items-center px-6 py-4 transition-colors ${
                            location.pathname === item.path ? 'bg-indigo-600' : 'hover:bg-slate-800'
                        }`}>
                        <item.icon className="w-5 h-5 mr-3" />
                        {item.name}
                    </Link>
                ))}
            </nav>
        </aside>
    );
};
import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';

interface MainLayoutProps {
    children: ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
    return (
        <div className="flex h-screen bg-slate-900 text-slate-200 font-sans overflow-hidden">
            {/* Sidebar remains fixed */}
            <Sidebar />
            
            {/* Main Content Area */}
            {/* Added flex-grow to ensure the main container occupies available height */}
            <main className="flex-1 ml-64 flex flex-col h-screen overflow-hidden">
                {/* Topbar */}
                <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-8 shrink-0">
                    <h2 className="text-lg font-semibold text-slate-300">PCLU Administrator</h2>
                    <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white shadow-lg">
                            A
                        </div>
                    </div>
                </header>
                
                {/* Page Content Injection */}
                {/* overflow-y-auto allows the page to scroll independently of the sidebar/header */}
                <div className="flex-1 p-8 overflow-y-auto">
                    {children}
                </div>
            </main>
        </div>
    );
};
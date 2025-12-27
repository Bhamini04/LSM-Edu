import React from 'react';
import { Link } from 'react-router-dom';
import { useNotifications } from '@/contexts/NotificationContext';
import { Button } from '@/components/ui/button';
import { BookOpen, HelpCircle, MessageSquare } from 'lucide-react';

const iconMap = {
    course: <BookOpen className="w-5 h-5 text-blue-400" />,
    quiz: <HelpCircle className="w-5 h-5 text-purple-400" />,
    message: <MessageSquare className="w-5 h-5 text-green-400" />,
};

const NotificationDropdown = () => {
    const { notifications, markAsRead } = useNotifications();

    return (
        <div className="p-2">
            <div className="flex justify-between items-center px-2 pb-2 border-b border-purple-500/20">
                <h4 className="font-bold text-white">Notifications</h4>
                <Link to="/student/notifications" className="text-sm text-blue-400 hover:underline">View All</Link>
            </div>
            <div className="max-h-80 overflow-y-auto mt-2 space-y-1">
                {notifications.length > 0 ? notifications.slice(0, 5).map(n => (
                    <div key={n.id} onClick={() => markAsRead(n.id)} className={`flex items-start gap-3 p-2 rounded-lg cursor-pointer transition-colors ${n.read ? 'hover:bg-slate-800/50' : 'bg-blue-500/10 hover:bg-blue-500/20'}`}>
                        <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            {iconMap[n.type] || <BookOpen />}
                        </div>
                        <div className="flex-1">
                            <p className="text-sm text-gray-300">{n.message}</p>
                            <p className="text-xs text-gray-500">{n.time}</p>
                        </div>
                        {!n.read && <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />}
                    </div>
                )) : (
                    <p className="text-center text-sm text-gray-500 py-8">No new notifications</p>
                )}
            </div>
        </div>
    );
};

export default NotificationDropdown;
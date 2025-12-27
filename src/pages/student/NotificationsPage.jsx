import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useNotifications } from '@/contexts/NotificationContext';
import { Button } from '@/components/ui/button';
import { BookOpen, HelpCircle, MessageSquare, Check } from 'lucide-react';

const iconMap = {
    course: <BookOpen className="w-5 h-5 text-blue-400" />,
    quiz: <HelpCircle className="w-5 h-5 text-purple-400" />,
    message: <MessageSquare className="w-5 h-5 text-green-400" />,
};

const NotificationsPage = () => {
    const { notifications, markAsRead, markAllAsRead, clearAll } = useNotifications();

    return (
        <>
            <Helmet>
                <title>Notifications - EduPro LMS</title>
            </Helmet>
            <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold text-foreground">Notifications</h1>
                    <div className="flex gap-2">
                        <Button onClick={markAllAsRead} variant="outline">Mark all as read</Button>
                        <Button onClick={clearAll} variant="destructive">Clear all</Button>
                    </div>
                </div>

                <div className="space-y-4">
                    {notifications.length > 0 ? notifications.map((notification, index) => (
                        <motion.div
                            key={notification.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative p-4 rounded-2xl border backdrop-blur-sm flex items-start gap-4 transition-colors ${notification.read ? 'bg-card/30 border-border' : 'bg-card/70 border-primary/50'}`}
                        >
                            <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                                {iconMap[notification.type] || <BookOpen />}
                            </div>
                            <div className="flex-1">
                                <p className="text-foreground">{notification.message}</p>
                                <p className="text-sm text-muted-foreground">{notification.time}</p>
                            </div>
                            {!notification.read && (
                                <Button onClick={() => markAsRead(notification.id)} variant="ghost" size="icon" className="group">
                                    <Check className="w-5 h-5 text-muted-foreground group-hover:text-green-500" />
                                </Button>
                            )}
                        </motion.div>
                    )) : (
                        <div className="text-center py-16 text-muted-foreground">
                            <p>You have no notifications.</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default NotificationsPage;
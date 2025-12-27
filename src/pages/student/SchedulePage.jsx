import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const events = {
    '2025-11-10': [{ time: '10:00 AM', title: 'React Hooks Deep Dive', type: 'class' }],
    '2025-11-12': [{ time: '2:00 PM', title: 'Project Submission', type: 'deadline' }],
    '2025-11-17': [{ time: '11:00 AM', title: 'Data Structures Mid-term', type: 'exam' }],
    '2025-11-25': [{ time: '3:00 PM', title: 'Guest Lecture: Scaling Apps', type: 'class' }],
};

const SchedulePage = () => {
    const [currentDate, setCurrentDate] = useState(new Date(2025, 10, 29));

    const changeMonth = (amount) => {
        setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + amount, 1));
    };

    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
    const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();

    const renderDays = () => {
        const daySquares = [];
        for (let i = 0; i < firstDayOfMonth; i++) {
            daySquares.push(<div key={`empty-${i}`} className="border-t border-r border-border"></div>);
        }
        for (let i = 1; i <= daysInMonth; i++) {
            const dateStr = `${currentDate.getFullYear()}-${(currentDate.getMonth() + 1).toString().padStart(2, '0')}-${i.toString().padStart(2, '0')}`;
            daySquares.push(
                <div key={i} className="p-2 border-t border-r border-border h-32 flex flex-col">
                    <p>{i}</p>
                    <div className="flex-1 overflow-y-auto text-xs">
                        {events[dateStr] && events[dateStr].map((event, idx) => (
                            <div key={idx} className={`p-1 rounded mb-1 ${event.type === 'class' ? 'bg-blue-500/30' : event.type === 'exam' ? 'bg-red-500/30' : 'bg-yellow-500/30'}`}>
                                <p className="font-semibold">{event.title}</p>
                                <p>{event.time}</p>
                            </div>
                        ))}
                    </div>
                </div>
            );
        }
        return daySquares;
    };

    return (
        <>
            <Helmet>
                <title>My Schedule - EduPro LMS</title>
            </Helmet>
            <div className="space-y-8">
                <h1 className="text-3xl font-bold text-foreground">My Schedule</h1>
                <motion.div initial={{opacity: 0}} animate={{opacity: 1}} className="relative bg-card p-6 rounded-2xl border border-border backdrop-blur-sm bg-card/50">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold">{months[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
                        <div className="flex gap-2">
                            <Button variant="outline" size="icon" onClick={() => changeMonth(-1)}><ChevronLeft /></Button>
                            <Button variant="outline" size="icon" onClick={() => changeMonth(1)}><ChevronRight /></Button>
                        </div>
                    </div>
                    <div className="grid grid-cols-7">
                        {days.map(day => <div key={day} className="text-center font-semibold p-2 border-t border-r border-b border-border">{day}</div>)}
                        {renderDays()}
                    </div>
                </motion.div>
            </div>
        </>
    );
};

export default SchedulePage;
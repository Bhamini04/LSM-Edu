import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

const UpcomingClasses = () => {
    const targetTime = new Date();
    targetTime.setHours(targetTime.getHours() + 2);

    const calculateTimeLeft = () => {
        const difference = +targetTime - +new Date();
        let timeLeft = {};
        if (difference > 0) {
            timeLeft = {
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
        return () => clearTimeout(timer);
    });

    return (
        <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            className="relative bg-card p-6 rounded-2xl border border-border backdrop-blur-sm bg-card/50 h-full flex flex-col justify-between"
        >
            <div>
                <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    <h3 className="text-xl font-bold text-foreground">Upcoming Class</h3>
                </div>
                <p className="font-semibold text-lg text-foreground">Advanced React Patterns</p>
                <p className="text-sm text-muted-foreground">with Sarah Johnson</p>
            </div>
            <div className="flex gap-4 text-center">
                {Object.entries(timeLeft).length > 0 ? Object.entries(timeLeft).map(([unit, value]) => (
                    <div key={unit}>
                        <p className="text-3xl font-bold text-primary">{String(value).padStart(2, '0')}</p>
                        <p className="text-xs text-muted-foreground uppercase">{unit}</p>
                    </div>
                )) : (
                    <p className="text-lg font-semibold text-green-400">Class is starting!</p>
                )}
            </div>
        </motion.div>
    );
};

export default UpcomingClasses;
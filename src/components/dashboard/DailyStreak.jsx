import React from 'react';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

const FireParticle = ({ delay }) => (
    <motion.div
        className="absolute bottom-0 w-2 h-2 bg-orange-400 rounded-full particle"
        style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${delay}s`,
        }}
    />
);

const DailyStreak = ({ streak = 15 }) => {
    return (
        <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            className="relative bg-card p-6 rounded-2xl border border-border backdrop-blur-sm bg-card/50 h-full flex flex-col justify-center items-center text-center"
        >
            <div className="relative w-24 h-24 mb-2">
                <div className="absolute inset-0 flex items-center justify-center">
                    <Flame className="w-16 h-16 text-orange-500" />
                </div>
                <div className="absolute inset-0 fire-animation">
                    {[...Array(15)].map((_, i) => (
                        <FireParticle key={i} delay={i * 0.1} />
                    ))}
                </div>
            </div>
            <h3 className="text-4xl font-bold text-foreground">{streak}</h3>
            <p className="text-sm text-muted-foreground">Day Streak</p>
        </motion.div>
    );
};

export default DailyStreak;
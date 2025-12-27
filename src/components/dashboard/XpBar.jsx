import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const XpBar = ({ xp = 1250, level = 12 }) => {
    const xpForNextLevel = level * 100;
    const currentLevelXp = xp % xpForNextLevel;
    const progress = (currentLevelXp / xpForNextLevel) * 100;

    return (
        <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            className="relative bg-card p-6 rounded-2xl border border-border backdrop-blur-sm bg-card/50 h-full flex flex-col justify-between"
        >
            <div>
                <h3 className="text-xl font-bold text-foreground">Experience Points</h3>
                <p className="text-sm text-muted-foreground">Level up by learning!</p>
            </div>
            <div className="space-y-2">
                <div className="flex justify-between items-end">
                    <div className="flex items-center gap-2">
                        <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
                        <div>
                            <p className="text-lg font-bold">Level {level}</p>
                            <p className="text-sm text-muted-foreground">{xp.toLocaleString()} XP Total</p>
                        </div>
                    </div>
                    <p className="font-semibold text-primary">{currentLevelXp} / {xpForNextLevel}</p>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                    />
                </div>
            </div>
        </motion.div>
    );
};

export default XpBar;
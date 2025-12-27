import React from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const leaderboardData = [
    { name: 'Sarah J.', xp: 15200, avatar: 'SJ' },
    { name: 'You', xp: 12500, avatar: 'U' },
    { name: 'Alex T.', xp: 11800, avatar: 'AT' },
    { name: 'Maria K.', xp: 10500, avatar: 'MK' },
    { name: 'David L.', xp: 9800, avatar: 'DL' },
];

const Leaderboard = () => {
    return (
        <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            className="relative bg-card p-6 rounded-2xl border border-border backdrop-blur-sm bg-card/50 h-full"
        >
            <div className="flex items-center gap-2 mb-4">
                <Trophy className="w-6 h-6 text-yellow-400" />
                <h3 className="text-xl font-bold text-foreground">Leaderboard</h3>
            </div>
            <ul className="space-y-3">
                {leaderboardData.map((player, index) => (
                    <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + index * 0.1 }}
                        className={`flex items-center justify-between p-3 rounded-lg ${player.name === 'You' ? 'bg-primary/20' : 'bg-secondary'}`}
                    >
                        <div className="flex items-center gap-3">
                            <span className="font-bold text-muted-foreground w-6 text-center">{index + 1}</span>
                            <Avatar className="w-8 h-8">
                                <AvatarFallback className={`${player.name === 'You' ? 'bg-primary text-primary-foreground' : 'bg-background'}`}>{player.avatar}</AvatarFallback>
                            </Avatar>
                            <span className="font-semibold text-foreground">{player.name}</span>
                        </div>
                        <span className="font-bold text-primary">{player.xp.toLocaleString()} XP</span>
                    </motion.li>
                ))}
            </ul>
        </motion.div>
    );
};

export default Leaderboard;
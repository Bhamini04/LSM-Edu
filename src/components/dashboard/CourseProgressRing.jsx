import React from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useTheme } from '@/contexts/ThemeContext';

const CourseProgressRing = ({ progress = 75 }) => {
    const { themeColors } = useTheme();

    // ✅ FIX: safe fallback (NO UI CHANGE)
    const safeThemeColors = themeColors || {
        '--primary': 'hsl(217.2 91.2% 59.8%)',
        '--muted': 'hsl(217.2 32.6% 17.5%)',
    };

    const data = [
        { name: 'Completed', value: progress },
        { name: 'Remaining', value: 100 - progress },
    ];

    const COLORS = [
        safeThemeColors['--primary'],
        safeThemeColors['--muted'],
    ];

    return (
        <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            className="relative bg-card p-6 rounded-2xl border border-border backdrop-blur-sm bg-card/50 h-full flex flex-col justify-between"
        >
            <div>
                <h3 className="text-xl font-bold text-foreground">Overall Progress</h3>
                <p className="text-sm text-muted-foreground">Across all courses</p>
            </div>

            <div className="relative h-40">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            startAngle={90}
                            endAngle={450}
                            paddingAngle={0}
                            dataKey="value"
                            stroke="none"
                        >
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[index % COLORS.length]}
                                />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>

                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-4xl font-bold text-foreground"
                    >
                        {progress}%
                    </motion.span>
                </div>
            </div>
        </motion.div>
    );
};

export default CourseProgressRing;

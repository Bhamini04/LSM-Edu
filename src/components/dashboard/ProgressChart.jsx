import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const ProgressChart = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const weeklyData = [
    { day: 'Mon', hours: 2.5 },
    { day: 'Tue', hours: 3.2 },
    { day: 'Wed', hours: 1.8 },
    { day: 'Thu', hours: 4.1 },
    { day: 'Fri', hours: 2.9 },
    { day: 'Sat', hours: 5.2 },
    { day: 'Sun', hours: 3.5 },
  ];

  const maxHours = Math.max(...weeklyData.map(d => d.hours));

  return (
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl blur-xl" />
      <div className="relative bg-slate-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-6">Weekly Learning Activity</h3>
        
        <div className="flex items-end justify-between h-64 gap-4">
          {weeklyData.map((data, index) => {
            const height = (data.hours / maxHours) * 100;
            return (
              <div key={data.day} className="flex-1 flex flex-col items-center gap-2">
                <div className="relative w-full h-full flex items-end">
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={isVisible ? { height: `${height}%`, opacity: 1 } : {}}
                    transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                    className="w-full bg-gradient-to-t from-blue-500 to-purple-600 rounded-t-lg relative group cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 px-2 py-1 rounded text-xs text-white whitespace-nowrap">
                      {data.hours}h
                    </div>
                  </motion.div>
                </div>
                <span className="text-sm text-gray-400 font-medium">{data.day}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">23.2h</div>
            <div className="text-sm text-gray-400">This Week</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">89.5h</div>
            <div className="text-sm text-gray-400">This Month</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">+12%</div>
            <div className="text-sm text-gray-400">vs Last Week</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressChart;
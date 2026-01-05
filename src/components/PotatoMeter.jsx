import React from 'react';
import { motion } from 'framer-motion';

const PotatoMeter = ({ level = 0 }) => {
    // level is 0 to 100

    const getLabel = (l) => {
        if (l < 30) return '🥔 בטטה גולמית'; // Raw Potato
        if (l < 70) return '🍟 צ׳יפס בתנור'; // Oven Chips
        return '👑 פירה מלכותי'; // Royal Mash
    };

    return (
        <div className="w-full max-w-xs mx-auto mb-4">
            <div className="flex justify-between items-end mb-2 px-2">
                <span className="text-potato-text font-bold text-sm">מד עצלנות</span>
                <span className="text-potato-text/60 text-xs font-mono">{level}%</span>
            </div>

            {/* Soft Bar Container */}
            <div className="h-6 w-full bg-white/50 rounded-full p-1 shadow-inner relative overflow-hidden">
                <motion.div
                    className="h-full rounded-full bg-potato-yellow shadow-sm"
                    initial={{ width: 0 }}
                    animate={{ width: `${level}%` }}
                    transition={{ type: "spring", stiffness: 40, damping: 10 }}
                />
            </div>

            <div className="text-center mt-2 text-sm font-bold text-potato-text">
                {getLabel(level)}
            </div>
        </div>
    );
};

export default PotatoMeter;

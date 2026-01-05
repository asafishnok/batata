import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

const TaskCard = ({ task, onComplete, onNext }) => {
    const [done, setDone] = useState(false);

    // Reset state when task changes
    React.useEffect(() => {
        setDone(false);
    }, [task]);

    const handleComplete = () => {
        if (done) return;
        setDone(true);
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FFC107', '#FFF8E7', '#5D4037'],
        });
        if (onComplete) onComplete();
    };

    return (
        <div className="relative group">
            {/* Sticky Note Effect (Rotation & Shadow) */}
            <motion.div
                className="bg-[#FFF9C4] w-full p-8 shadow-lg transform rotate-[-2deg] hover:rotate-0 transition-all duration-300 relative z-10 font-sans text-potato-text text-center border-t-[12px] border-[#FFF9C4]/80"
                style={{ clipPath: "polygon(0 0, 100% 0, 100% 95%, 98% 100%, 0 100%)" }} // Slight tear
            >
                {/* Tape or Pin visual could go here, keeping it simple for now */}

                <div className="mb-6">
                    <span className="inline-block px-3 py-1 bg-potato-text/10 rounded-full text-xs font-bold uppercase tracking-wide opacity-60">
                        משימה יומית (בכאילו)
                    </span>
                </div>

                <h2 className="text-3xl font-bold leading-tight mb-8 drop-shadow-sm font-sans">
                    {task}
                </h2>

                {!done ? (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handleComplete}
                        className="bg-potato-red text-white font-bold py-3 px-8 rounded-full shadow-md hover:bg-red-500 transition-colors text-lg"
                    >
                        זהו, עשיתי.
                    </motion.button>
                ) : (
                    <div className="space-y-4">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-potato-green font-bold text-xl"
                        >
                            🎉 כל הכבוד! (עכשיו לנוח)
                        </motion.div>

                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.5 }}
                            onClick={() => {
                                setDone(false);
                                onNext();
                            }}
                            className="bg-white/50 hover:bg-white text-potato-text/60 text-sm py-2 px-4 rounded-lg transition-all"
                        >
                            נו יש לי עוד כוח... (טעות)
                        </motion.button>
                    </div>
                )}
            </motion.div>

            {/* Background shadow for depth */}
            <div className="absolute inset-0 bg-black/5 rounded-sm transform rotate-[-3deg] z-0 blur-sm translate-y-2 translate-x-2"></div>
        </div>
    );
};

export default TaskCard;

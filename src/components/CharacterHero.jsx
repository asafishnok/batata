import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo.png';

const quotes = [
    "מה אתה מסתכל עליי? לך תביא חטיף.",
    "רמה 1? פחחח... אפילו לא ציפס.",
    "המאמץ היחיד שאני מעריך זה לעוס.",
    "אל תזוז מהר מדי, תקבל סחרחורת.",
    "שמעתי שמנוי לחדר כושר זה יקר. פיצה עולה פחות."
];

const CharacterHero = () => {
    const [quote, setQuote] = useState(quotes[0]);
    const [isTalking, setIsTalking] = useState(true);

    const handlePoke = () => {
        setIsTalking(false);
        setTimeout(() => setIsTalking(true), 100);
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        setQuote(randomQuote);
    };

    return (
        <div className="flex flex-col items-center justify-center pt-8 pb-4 relative z-10">
            {/* Speech Bubble */}
            <AnimatePresence mode='wait'>
                {isTalking && (
                    <motion.div
                        key={quote}
                        initial={{ opacity: 0, scale: 0.8, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: -10 }}
                        className="mb-4 bg-white text-potato-dark px-6 py-3 rounded-2xl rounded-bl-none shadow-lg border-4 border-potato-raw max-w-[280px] text-center font-bold relative"
                    >
                        "{quote}"
                        {/* Triangle for bubble */}
                        <div className="absolute -bottom-3 right-8 w-0 h-0 border-l-[10px] border-l-transparent border-t-[12px] border-t-potato-raw border-r-[10px] border-r-transparent"></div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Hero Character */}
            <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                animate={{
                    y: [0, -15, 0],
                    rotate: [0, 2, -2, 0]
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                onClick={handlePoke}
                className="cursor-pointer relative"
            >
                {/* Glow Effect behind */}
                <div className="absolute inset-0 bg-potato-fries/40 blur-3xl rounded-full scale-110 z-0 animate-pulse"></div>

                {/* Image with Sticker Effect (Rounded + Border) */}
                <img
                    src={logo}
                    alt="Potato Hero"
                    className="w-48 h-48 object-cover relative z-10 drop-shadow-2xl bg-white/10 rounded-full border-4 border-potato-fries/50 p-1"
                />
            </motion.div>

            <h1 className="mt-4 text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-potato-raw via-potato-fries to-potato-raw drop-shadow-sm tracking-wider">
                בטטה קואוץ'
            </h1>
            <p className="text-white/60 text-sm font-mono tracking-widest mt-1">
                LEVEL 1 CROUCH POTATO
            </p>
        </div>
    );
};

export default CharacterHero;

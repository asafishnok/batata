import React from 'react';
import { motion } from 'framer-motion';
import logo from '../assets/logo.png';

const Header = () => {
    return (
        <header className="p-4 bg-white/10 backdrop-blur-md border-b border-potato-dark/20 sticky top-0 z-50 flex items-center justify-center gap-2 shadow-sm">
            <motion.img
                src={logo}
                alt="Batata Coach Logo"
                className="w-10 h-10 object-contain drop-shadow-sm"
                initial={{ rotate: -20, scale: 0.8 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
            />
            <h1 className="text-2xl font-black text-potato-dark tracking-wide">
                בטטה קואוץ'
            </h1>
        </header>
    );
};

export default Header;

import React, { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo.png';

const ChatInterface = ({ messages, onSendMessage, isTyping }) => {
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!input.trim()) return;
        onSendMessage(input);
        setInput('');
    };

    return (
        <div className="flex flex-col h-[500px] w-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-white/20">
            {/* Chat Header */}
            <div className="bg-potato-dark p-4 flex items-center gap-3 text-white shdaow-md">
                <div className="bg-potato-raw p-1.5 rounded-full">
                    <img src={logo} alt="Batata" className="w-8 h-8 object-contain" />
                </div>
                <div>
                    <h3 className="font-bold text-sm">בטטה קואוץ'</h3>
                    <p className="text-xs text-white/70">מחובר (אבל עייף)</p>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed">
                {messages.map((msg, idx) => (
                    <div
                        key={idx}
                        className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-sm relative ${msg.isUser
                                ? 'bg-potato-baked text-white rounded-br-none'
                                : 'bg-white text-potato-dark rounded-bl-none border border-gray-100'
                                }`}
                        >
                            {msg.text}
                            <span className={`text-[10px] block mt-1 opacity-70 ${msg.isUser ? 'text-white/80' : 'text-gray-400'}`}>
                                {msg.time}
                            </span>
                        </div>
                    </div>
                ))}
                {isTyping && (
                    <div className="flex justify-start">
                        <div className="bg-white text-gray-400 rounded-2xl rounded-bl-none px-4 py-2 text-sm shadow-sm border border-gray-100 italic">
                            בטטה מקליד...
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-gray-100">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="כתוב הודעה..."
                        className="flex-1 bg-gray-100 rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-potato-raw/50 transition-all text-right"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim()}
                        className="bg-potato-raw hover:bg-potato-baked text-white p-3 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Send size={18} className={input.trim() ? "translate-x-0.5 ml-0.5" : ""} />
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ChatInterface;

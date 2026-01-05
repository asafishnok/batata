import React, { useState, useEffect } from 'react';
import CharacterHero from './components/CharacterHero';
import PotatoMeter from './components/PotatoMeter';
import TaskCard from './components/TaskCard';
import ChatInterface from './components/ChatInterface';
import { motion } from 'framer-motion';
import { sendToBatataAI, generateTaskAI, generateComplainAI } from './services/ai';
import '@fontsource/comic-neue';

function App() {
  const [level, setLevel] = useState(10); // Start as 10% raw potato
  const [currentTask, setCurrentTask] = useState('');
  const [messages, setMessages] = useState([
    { text: 'שלום, אני הבטטה שלך. זוז מפה.', isUser: false, time: '10:00' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    // Load AI task on start
    const loadTask = async () => {
      const task = await generateTaskAI();
      setCurrentTask(task);
    };
    loadTask();
  }, []);

  const handleNextTask = async () => {
    // Get sarcastic complaint from AI
    const complaint = await generateComplainAI();

    setMessages(prev => [...prev, {
      text: complaint,
      isUser: false,
      time: new Date().toLocaleTimeString().slice(0, 5)
    }]);

    // Get new AI task
    const task = await generateTaskAI();
    setCurrentTask(task);
  };

  // Real AI Response
  const handleSendMessage = async (text) => {
    // Add User Message
    const newMsg = { text, isUser: true, time: new Date().toLocaleTimeString().slice(0, 5) };
    setMessages(prev => [...prev, newMsg]);
    setIsTyping(true);

    // Get AI Response
    try {
      const response = await sendToBatataAI(text);
      setMessages(prev => [...prev, response]);
    } catch (err) {
      setMessages(prev => [...prev, {
        text: "הבטטה ישנה... נסה שוב אחר כך.",
        isUser: false,
        time: new Date().toLocaleTimeString().slice(0, 5)
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleTaskComplete = () => {
    setLevel(prev => Math.min(prev + 10, 100));
  };

  return (
    <div className="min-h-screen pb-safe overflow-x-hidden">
      <CharacterHero />

      <main className="max-w-md mx-auto p-4 space-y-8 relative z-20">
        {/* Progress Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <PotatoMeter level={level} />
        </motion.section>

        {/* Daily Task Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <TaskCard
            task={currentTask}
            onComplete={handleTaskComplete}
            onNext={handleNextTask}
          />
        </motion.section>

        {/* Chat Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-lg font-bold text-potato-fries mb-3 px-1 tracking-wider uppercase text-center opacity-80">
            Chat Mission Control
          </h2>
          <ChatInterface
            messages={messages}
            onSendMessage={handleSendMessage}
            isTyping={isTyping}
          />
        </motion.section>
      </main>

      {/* Credits / Footer */}
      <footer className="text-center p-6 text-xs text-gray-400">
        נבנה ע״י בטטה גאה © 2026
      </footer>
    </div>
  );
}

export default App;

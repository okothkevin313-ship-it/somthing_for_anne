/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, MousePointer2 } from 'lucide-react';

const MESSAGES = [
  "Hey Anne 😊",
  "I made you something small… don’t rush it.",
  "Click again… it gets more interesting 👀",
  "You’re actually one of my favorite people.",
  "Like… dangerously easy to talk to 😌",
  "You’ve got that kind of vibe 😏",
  "The kind that makes someone curious...",
  "Maybe a little too curious.",
  "Anyway… don’t let this get to your head 😂"
];

const Typewriter = ({ text, onComplete }: { text: string; onComplete?: () => void }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setDisplayedText("");
    setCurrentIndex(0);
  }, [text]);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 40);
      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, text, onComplete]);

  return <span>{displayedText}</span>;
};

export default function App() {
  const [step, setStep] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const isLastStep = step === MESSAGES.length - 1;

  const handleNext = () => {
    if (step < MESSAGES.length - 1) {
      setStep((prev) => prev + 1);
      setIsTyping(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center p-6 overflow-hidden font-sans selection:bg-pink-500/30">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] animate-pulse delay-700" />
      </div>

      <main className="relative z-10 w-full max-w-2xl text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 1.05 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="min-h-[160px] flex items-center justify-center"
          >
            <h1 className="text-3xl md:text-5xl font-medium tracking-tight leading-tight text-balance">
              <Typewriter 
                text={MESSAGES[step]} 
                onComplete={() => setIsTyping(false)} 
              />
              {isTyping && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="inline-block w-1 h-8 md:h-12 bg-pink-500 ml-1 align-middle"
                />
              )}
            </h1>
          </motion.div>
        </AnimatePresence>

        <div className="mt-16 h-20 flex items-center justify-center">
          <AnimatePresence>
            {!isLastStep && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5, filter: "blur(10px)" }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(236, 72, 153, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNext}
                disabled={isTyping}
                className={`
                  group relative px-8 py-4 bg-white text-black rounded-full font-semibold text-lg
                  transition-all duration-300 flex items-center gap-3
                  ${isTyping ? 'opacity-50 cursor-not-allowed' : 'opacity-100 cursor-pointer'}
                `}
              >
                <span className="relative z-10">Reveal Next</span>
                <motion.div
                  animate={!isTyping ? { x: [0, 5, 0] } : {}}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <MousePointer2 className="w-5 h-5 group-hover:text-pink-600 transition-colors" />
                </motion.div>
                
                {/* Button Glow Effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
              </motion.button>
            )}
          </AnimatePresence>

          {isLastStep && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", damping: 12, stiffness: 100, delay: 0.5 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="flex gap-2">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <Heart className="w-8 h-8 text-pink-500 fill-pink-500" />
                </motion.div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2, delay: 0.3 }}
                >
                  <Sparkles className="w-8 h-8 text-yellow-400" />
                </motion.div>
              </div>
              <p className="text-zinc-500 text-sm font-medium uppercase tracking-widest">The End</p>
            </motion.div>
          )}
        </div>
      </main>

      {/* Progress indicator */}
      <div className="fixed bottom-12 left-1/2 -translate-x-1/2 flex gap-2">
        {MESSAGES.map((_, i) => (
          <div
            key={i}
            className={`h-1 rounded-full transition-all duration-500 ${
              i === step ? 'w-8 bg-pink-500' : 'w-2 bg-zinc-800'
            }`}
          />
        ))}
      </div>

      <footer className="fixed bottom-6 text-zinc-600 text-xs tracking-tight">
        Made with a little extra care
      </footer>
    </div>
  );
}


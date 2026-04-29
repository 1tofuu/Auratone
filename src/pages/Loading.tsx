import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Sparkles } from 'lucide-react';

const Loading = () => {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const navigate = useNavigate();

  const statuses = [
    "Detecting skin tone...",
    "Reading undertone...",
    "Finding best T-shirt colors...",
    "Preparing your results..."
  ];

  const location = useLocation();

  // Simulate progress up to 100% over 6 seconds
  useEffect(() => {
    const totalDuration = 6000; 
    const intervalTime = 50;
    const increment = 100 / (totalDuration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + increment;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  // Update status text based on progress
  useEffect(() => {
    if (progress < 25) setStatusIndex(0);
    else if (progress < 50) setStatusIndex(1);
    else if (progress < 75) setStatusIndex(2);
    else setStatusIndex(3);

    // Navigate when complete
    if (progress >= 100) {
      const timeout = setTimeout(() => navigate('/result', { state: location.state }), 400); 
      return () => clearTimeout(timeout);
    }
  }, [progress, navigate, location.state]);

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#fafafa] dark:bg-[#050505] transition-colors duration-500 flex items-center justify-center relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-grid-pattern dark:bg-grid-pattern-dark opacity-30 dark:opacity-10 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"></div>
      
      {/* Soft animated glow behind the loader */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-tr from-primary-400/30 to-indigo-400/30 dark:from-primary-600/20 dark:to-indigo-600/20 rounded-full blur-[80px] pointer-events-none"
      ></motion.div>

      <div className="max-w-2xl w-full mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center">
        
        {/* Animated Rings & Icon */}
        <div className="relative mb-12 flex items-center justify-center">
          {/* Outer rotating dashed ring */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-20px] rounded-full border border-dashed border-slate-300 dark:border-slate-700 opacity-50"
          ></motion.div>

          {/* Main SVG Progress Ring */}
          <div className="relative w-32 h-32 md:w-40 md:h-40">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle 
                cx="50" 
                cy="50" 
                r="46" 
                fill="transparent" 
                strokeWidth="2" 
                className="stroke-slate-200 dark:stroke-slate-800"
              />
              {/* Progress circle */}
              <motion.circle 
                cx="50" 
                cy="50" 
                r="46" 
                fill="transparent" 
                strokeWidth="3" 
                strokeLinecap="round"
                className="stroke-primary-600 dark:stroke-primary-400 drop-shadow-md"
                strokeDasharray={2 * Math.PI * 46}
                strokeDashoffset={2 * Math.PI * 46 * (1 - progress / 100)}
              />
            </svg>
            
            {/* Center Icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ scale: [0.95, 1.05, 0.95] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-16 h-16 md:w-20 md:h-20 bg-white dark:bg-[#111] rounded-full premium-shadow dark:shadow-none border border-slate-100 dark:border-white/10 flex items-center justify-center"
              >
                <Sparkles className="w-8 h-8 text-primary-500" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="text-center w-full">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-display font-medium tracking-tight text-slate-900 dark:text-white mb-6"
          >
            Analyzing Your Photo
          </motion.h1>

          <div className="h-8 relative mb-8 flex justify-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={statusIndex}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.3 }}
                className="absolute text-lg md:text-xl text-primary-600 dark:text-primary-400 font-medium tracking-tight"
              >
                {statuses[statusIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Linear Progress Bar */}
          <div className="w-full max-w-sm mx-auto mb-4 bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-primary-500 to-indigo-500 rounded-full"
              style={{ width: `${progress}%` }}
              layout
            ></motion.div>
          </div>
          
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-12">
            Usually takes a few seconds
          </p>

          {/* Trust Text */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="inline-flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400 bg-white/50 dark:bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full border border-black/5 dark:border-white/5"
          >
            <ShieldCheck className="w-4 h-4 text-green-500" />
            <span>Your image stays completely private and secure</span>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default Loading;

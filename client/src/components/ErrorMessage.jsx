import { useEffect, useState } from 'react';

const ErrorMessage = ({ message }) => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    setVisible(true);
    setProgress(100);
    
    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => Math.max(0, prev - 2));
    }, 100);
    
    // Auto-hide after 5 seconds
    const timer = setTimeout(() => {
      setVisible(false);
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearInterval(progressInterval);
    };
  }, [message]);

  if (!visible) return null;

  return (
    <div className="glass rounded-2xl p-6 border-2 border-red-500/30 bg-red-500/10 animate-shake shadow-2xl relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-pink-500/10 animate-pulse-slow"></div>
      
      <div className="relative z-10">
        <div className="flex items-start gap-4">
          {/* Animated error icon */}
          <div className="relative">
            <svg
              className="w-8 h-8 text-red-400 animate-pulse-slow"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div className="absolute inset-0 bg-red-400 rounded-full blur-xl opacity-30 animate-pulse"></div>
          </div>
          
          <div className="flex-1">
            <h3 className="text-red-200 font-semibold text-lg mb-1">Oops! Something went wrong</h3>
            <p className="text-red-200/80">{message}</p>
          </div>
          
          {/* Close button */}
          <button
            onClick={() => setVisible(false)}
            className="p-2 rounded-full hover:bg-red-500/20 transition-all duration-300 group"
          >
            <svg
              className="w-5 h-5 text-red-300 group-hover:text-red-200 group-hover:rotate-90 transition-all duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        
        {/* Progress bar */}
        <div className="mt-4 h-1 bg-red-900/30 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-red-400 to-pink-400 rounded-full transition-all duration-100"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;

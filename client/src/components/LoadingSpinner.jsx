const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
      <div className="relative">
        {/* Outer ring */}
        <div className="spinner"></div>
        
        {/* Inner ring */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-transparent border-t-purple-500 border-r-pink-500 rounded-full animate-rotate" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
        </div>
        
        {/* Center dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-4 h-4 bg-gradient-to-r from-primary-500 to-purple-600 rounded-full animate-pulse-slow"></div>
        </div>
        
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-purple-600 rounded-full blur-2xl opacity-30 animate-pulse-slow"></div>
      </div>
      
      <div className="mt-8 text-center">
        <p className="text-white/80 text-xl font-semibold mb-2">Fetching weather data...</p>
        <div className="flex gap-2 justify-center">
          <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;

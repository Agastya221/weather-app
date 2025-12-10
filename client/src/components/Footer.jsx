const Footer = () => {
  const backendUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  return (
    <footer className="mt-auto pt-12 text-center animate-fade-in">
      <div className="glass rounded-3xl p-6 shadow-xl">
        <p className="text-white/60 mb-4 font-medium">
          Built with <span className="text-red-400 animate-pulse-slow">❤️</span> using React, Node.js & Docker
        </p>
        <div className="flex justify-center items-center gap-4 flex-wrap">
          <a
            href={`${backendUrl}/api/health`}
            target="_blank"
            rel="noopener noreferrer"
            className="glass glass-hover px-6 py-3 rounded-full text-sm font-semibold text-white/70 hover:text-white transition-all duration-300 flex items-center gap-2 group"
          >
            <svg className="w-4 h-4 text-green-400 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Health Check</span>
          </a>
          <span className="text-white/30">•</span>
          <a
            href={`${backendUrl}/api/metrics`}
            target="_blank"
            rel="noopener noreferrer"
            className="glass glass-hover px-6 py-3 rounded-full text-sm font-semibold text-white/70 hover:text-white transition-all duration-300 flex items-center gap-2 group"
          >
            <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <span>Metrics</span>
          </a>
        </div>
        <div className="mt-4 pt-4 border-t border-white/10">
          <p className="text-white/40 text-xs font-mono">Powered by OpenWeatherMap API</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

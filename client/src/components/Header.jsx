const Header = () => {
  return (
    <header className="flex justify-between items-center animate-slide-down">
      <div className="flex items-center gap-4 group cursor-pointer">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-purple-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity animate-pulse-slow"></div>
          <div className="relative glass p-3 rounded-2xl group-hover:scale-110 transition-transform duration-300">
            <svg
              className="w-10 h-10 text-primary-400"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.79 1.42-1.41zM4 10.5H1v2h3v-2zm9-9.95h-2V3.5h2V.55zm7.45 3.91l-1.41-1.41-1.79 1.79 1.41 1.41 1.79-1.79zm-3.21 13.7l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM20 10.5v2h3v-2h-3zm-8-5c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm-1 16.95h2V19.5h-2v2.95zm-7.45-3.91l1.41 1.41 1.79-1.8-1.41-1.41-1.79 1.8z"/>
            </svg>
          </div>
        </div>
        <div>
          <h1 className="text-4xl font-bold gradient-text">WeatherNow</h1>
          <p className="text-white/50 text-sm font-medium mt-1">Real-time Weather Insights</p>
        </div>
      </div>
      
      <div className="glass rounded-full px-6 py-3 flex items-center gap-3 shadow-lg hover:shadow-xl transition-all duration-300 group">
        <div className="relative">
          <span className="w-3 h-3 bg-green-400 rounded-full block status-pulse animate-pulse"></span>
          <span className="absolute inset-0 w-3 h-3 bg-green-400 rounded-full animate-ping"></span>
        </div>
        <span className="text-sm text-white/70 font-semibold group-hover:text-white transition-colors">Live</span>
      </div>
    </header>
  );
};

export default Header;

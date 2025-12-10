import { useEffect, useState } from 'react';

const weatherIcons = {
  '01d': '☀️', '01n': '🌙',
  '02d': '⛅', '02n': '☁️',
  '03d': '☁️', '03n': '☁️',
  '04d': '☁️', '04n': '☁️',
  '09d': '🌧️', '09n': '🌧️',
  '10d': '🌦️', '10n': '🌧️',
  '11d': '⛈️', '11n': '⛈️',
  '13d': '❄️', '13n': '❄️',
  '50d': '🌫️', '50n': '🌫️'
};

const WeatherCard = ({ data }) => {
  const [displayTemp, setDisplayTemp] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  
  useEffect(() => {
    // Animate temperature counting
    let start = 0;
    const end = data.temperature;
    const duration = 1200;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayTemp(end);
        clearInterval(timer);
      } else {
        setDisplayTemp(Math.round(start));
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [data.temperature]);

  const formatTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getWeatherGradient = (temp) => {
    if (temp < 10) return 'from-blue-500 via-cyan-500 to-blue-600';
    if (temp < 20) return 'from-green-500 via-teal-500 to-emerald-600';
    if (temp < 30) return 'from-yellow-500 via-orange-500 to-amber-600';
    return 'from-red-500 via-pink-500 to-rose-600';
  };

  return (
    <div 
      className="perspective-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="glass rounded-[2rem] p-8 shadow-2xl animate-scale-in card-3d relative overflow-hidden">
        {/* Animated background gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${getWeatherGradient(data.temperature)} opacity-5 animate-pulse-slow`}></div>
        
        {/* Content */}
        <div className="relative z-10">
          {/* Header */}
          <div className="flex justify-between items-start mb-8">
            <div className="flex items-center gap-4">
              <div className="relative">
                <svg
                  className="w-8 h-8 text-primary-400 animate-pulse-slow"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h2 className="text-3xl font-bold gradient-text">{data.city}</h2>
                {data.country && (
                  <p className="text-white/60 text-sm font-medium mt-1">{data.country}</p>
                )}
              </div>
            </div>
            <div className="text-right">
              <div className="text-white/80 font-semibold">{formatDate(data.timestamp)}</div>
              <div className="text-white/50 text-sm mt-1">{formatTime(data.timestamp)}</div>
            </div>
          </div>

          {/* Main Temperature Display */}
          <div className="flex justify-between items-center mb-8 relative">
            <div className="flex items-start gap-2">
              <span className="temp-display" style={{ fontSize: isHovered ? '7rem' : '6rem', transition: 'font-size 0.3s' }}>
                {displayTemp}
              </span>
              <div className="flex flex-col mt-4">
                <span className="text-4xl font-bold text-white/70">°C</span>
                {data.feelsLike && (
                  <span className="text-sm text-white/50 mt-2">
                    Feels {data.feelsLike}°
                  </span>
                )}
              </div>
            </div>
            <div className="weather-icon text-8xl">
              {weatherIcons[data.icon] || '🌡️'}
            </div>
          </div>

          {/* Description with animated underline */}
          <div className="mb-8 relative">
            <p className="text-2xl text-white/90 capitalize font-medium">
              {data.description}
            </p>
            <div className="h-1 bg-gradient-to-r from-primary-500 to-purple-600 rounded-full mt-2 animate-pulse-slow"></div>
          </div>

          {/* Min/Max Temperature Bar */}
          {data.tempMin && data.tempMax && (
            <div className="mb-8 glass rounded-2xl p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-white/60">Temperature Range</span>
                <span className="text-sm font-semibold text-white/80">{data.tempMin}° - {data.tempMax}°</span>
              </div>
              <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="absolute h-full bg-gradient-to-r from-blue-400 via-yellow-400 to-red-400 rounded-full animate-pulse-slow"
                  style={{ width: '100%' }}
                ></div>
              </div>
            </div>
          )}

          {/* Weather Details Grid with enhanced cards */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <DetailCard
              icon={
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              }
              label="Humidity"
              value={`${data.humidity}%`}
              gradient="from-blue-500 to-cyan-500"
            />
            
            <DetailCard
              icon={
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              }
              label="Wind Speed"
              value={`${data.windSpeed} m/s`}
              gradient="from-green-500 to-emerald-500"
            />

            {data.pressure && (
              <DetailCard
                icon={
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                }
                label="Pressure"
                value={`${data.pressure} hPa`}
                gradient="from-purple-500 to-pink-500"
              />
            )}

            {data.visibility && (
              <DetailCard
                icon={
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                }
                label="Visibility"
                value={`${(data.visibility / 1000).toFixed(1)} km`}
                gradient="from-yellow-500 to-orange-500"
              />
            )}
          </div>

          {/* Sunrise/Sunset with enhanced design */}
          {data.sunrise && data.sunset && (
            <div className="glass rounded-2xl p-6 mt-6">
              <div className="flex justify-around items-center">
                <SunTimeCard 
                  icon="🌅" 
                  label="Sunrise" 
                  time={formatTime(data.sunrise)}
                  gradient="from-orange-400 to-yellow-500"
                />
                <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
                <SunTimeCard 
                  icon="🌇" 
                  label="Sunset" 
                  time={formatTime(data.sunset)}
                  gradient="from-purple-400 to-pink-500"
                />
              </div>
            </div>
          )}

          {/* Coordinates info */}
          {data.coordinates && (
            <div className="mt-6 text-center">
              <p className="text-xs text-white/40 font-mono">
                {data.coordinates.lat}°N, {data.coordinates.lon}°E
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const DetailCard = ({ icon, label, value, gradient }) => (
  <div className="detail-card glass glass-hover rounded-2xl p-5 flex items-center gap-4 group">
    <div className={`p-3 rounded-xl bg-gradient-to-br ${gradient} bg-opacity-20 group-hover:scale-110 transition-transform duration-300`}>
      <div className="text-white">{icon}</div>
    </div>
    <div className="flex-1">
      <div className="text-white/60 text-sm font-medium mb-1">{label}</div>
      <div className="text-2xl font-bold text-white">{value}</div>
    </div>
  </div>
);

const SunTimeCard = ({ icon, label, time, gradient }) => (
  <div className="text-center group cursor-pointer">
    <div className={`text-5xl mb-3 inline-block p-4 rounded-2xl bg-gradient-to-br ${gradient} bg-opacity-10 group-hover:scale-110 transition-transform duration-300`}>
      {icon}
    </div>
    <div className="text-white/60 text-sm font-medium mb-1">{label}</div>
    <div className="text-xl font-bold text-white">{time}</div>
  </div>
);

export default WeatherCard;

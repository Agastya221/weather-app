import { useEffect, useState } from 'react';

const BackgroundAnimation = ({ temperature = 20 }) => {
  const [particles, setParticles] = useState([]);
  const [cloudColor, setCloudColor] = useState('rgba(102, 126, 234, 0.15)');

  useEffect(() => {
    // Generate particles
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 20}s`,
      animationDuration: `${15 + Math.random() * 10}s`,
    }));
    setParticles(newParticles);
  }, []);

  useEffect(() => {
    if (temperature < 10) {
      // Cold - blue tones
      setCloudColor('rgba(79, 172, 254, 0.2)');
    } else if (temperature > 25) {
      // Hot - warm tones
      setCloudColor('rgba(245, 87, 108, 0.2)');
    } else {
      // Moderate - default purple
      setCloudColor('rgba(102, 126, 234, 0.15)');
    }
  }, [temperature]);

  return (
    <>
      {/* Main gradient background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none bg-gradient-to-br from-[#0a0e27] via-[#1a1a3e] to-[#0a0e27]">
        {/* Animated gradient orbs */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full blur-[120px] animate-float opacity-30"
          style={{
            background: `radial-gradient(circle, ${cloudColor} 0%, transparent 70%)`,
            top: '-15%',
            left: '-15%',
          }}
        />
        <div
          className="absolute w-[500px] h-[500px] rounded-full blur-[100px] animate-float opacity-30"
          style={{
            background: `radial-gradient(circle, ${cloudColor} 0%, transparent 70%)`,
            top: '50%',
            right: '-15%',
            animationDelay: '5s',
          }}
        />
        <div
          className="absolute w-[700px] h-[700px] rounded-full blur-[130px] animate-float opacity-30"
          style={{
            background: `radial-gradient(circle, ${cloudColor} 0%, transparent 70%)`,
            bottom: '-25%',
            left: '30%',
            animationDelay: '10s',
          }}
        />

        {/* Additional gradient layers for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/10 via-transparent to-blue-900/10"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 via-transparent to-cyan-500/5"></div>

        {/* Floating particles */}
        <div className="particle-bg">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="particle"
              style={{
                left: particle.left,
                animationDelay: particle.animationDelay,
                animationDuration: particle.animationDuration,
              }}
            />
          ))}
        </div>

        {/* Grid overlay for depth */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />

        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/30"></div>
      </div>

      {/* Animated stars */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 100 }).map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse-slow"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.2,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
    </>
  );
};

export default BackgroundAnimation;

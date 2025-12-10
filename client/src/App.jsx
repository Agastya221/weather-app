import { useState, useEffect } from 'react';
import WeatherCard from './components/WeatherCard';
import SearchBar from './components/SearchBar';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import BackgroundAnimation from './components/BackgroundAnimation';
import Header from './components/Header';
import Footer from './components/Footer';
import { getWeatherByCity } from './services/api';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [city, setCity] = useState('London');

  useEffect(() => {
    // Load default city on mount
    fetchWeather('London');
  }, []);

  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await getWeatherByCity(cityName);
      setWeatherData(data);
      setCity(cityName);
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (cityName) => {
    if (cityName.trim()) {
      fetchWeather(cityName);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <BackgroundAnimation temperature={weatherData?.temperature} />
      
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-2xl min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 flex flex-col gap-8 mt-8">
          <SearchBar onSearch={handleSearch} defaultValue={city} />
          
          {loading && <LoadingSpinner />}
          
          {error && <ErrorMessage message={error} />}
          
          {weatherData && !loading && !error && (
            <WeatherCard data={weatherData} />
          )}
        </main>
        
        <Footer />
      </div>
    </div>
  );
}

export default App;

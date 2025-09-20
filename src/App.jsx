import React, { useEffect, useState } from "react";
import "./App.css";
import SearchBar from "./Components/SearchBar";
import Loader from "./Components/Loader";
import WeatherCard from "./Components/WeatherCard";
import Error from "./Components/Error";
import { WiCloud, WiDaySunny } from "react-icons/wi";

const App = () => {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showLoader, setShowLoader] = useState(true); // New state for initial loader

  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleSearch = async () => {
    if (!city) return;
    setLoading(true);
    setError("");
    setWeatherData(null);

    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      );
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setError("City not found!");
        setLoading(false);
        return;
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherJson = await weatherRes.json();
      setWeatherData({ ...weatherJson, name, country });
    } catch (err) {
      setError("Failed to fetch weather data." + err);
    } finally {
      setLoading(false);
    }
  };

  const getBackground = () => {
    if (!weatherData) return "from-sky-300 to-blue-600";
    const code = weatherData.current_weather.weathercode;
    if (code === 0) return "from-yellow-200 to-orange-400";
    if ([1, 2].includes(code)) return "from-gray-300 to-gray-800";
    if ([3, 4].includes(code)) return "from-blue-400 to-indigo-700";
    if ([5, 6].includes(code)) return "from-blue-100 to-white";
    return "from-sky-300 to-blue-600";
  };

  // Show only loader for first 2 seconds
  if (showLoader) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-300 to-blue-600">
        <Loader />
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen px-6 py-10 bg-gradient-to-br ${getBackground()} grid grid-cols-1 md:grid-cols-2 gap-10`}
    >
      {/* Left Hero Section */}
      <div className="flex flex-col items-center justify-center text-center md:text-left">
        <div className="flex gap-4 text-white mb-6 justify-center md:justify-start">
          <WiDaySunny size={100} className="drop-shadow-lg" />
          <WiCloud size={100} className="drop-shadow-lg" />
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg">
          Weather Now
        </h1>
        <p className="text-lg md:text-xl text-white/90 mt-3 text-center font-medium max-w-md">
          ☀️ Your Daily Sky Guide – Check forecasts instantly 🌍
        </p>
      </div>

      {/* Right Weather/Search Section */}
      <div className="flex flex-col items-center justify-center">
        {/* Search Bar */}
        <div className="w-full max-w-md mb-6">
          <SearchBar
            city={city}
            setCity={setCity}
            handleSearch={handleSearch}
          />
        </div>

        {/* Loader / Error / Weather Card */}
        <div className="flex flex-col items-center w-full max-w-md gap-4">
          {loading && <Loader />}
          {error && <Error message={error} />}
          {weatherData && <WeatherCard weatherData={weatherData} />}
        </div>
      </div>
    </div>
  );
};

export default App;

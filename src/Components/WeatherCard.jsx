import {
  WiDaySunny,
  WiCloud,
  WiRain,
  WiSnow,
  WiStrongWind,
  WiThermometer,
} from "react-icons/wi";

function getWeatherIcon(code) {
  if (code === 0) return <WiDaySunny size={64} />;
  if ([1, 2].includes(code)) return <WiCloud size={64} />;
  if ([3, 4].includes(code)) return <WiRain size={64} />;
  if ([5, 6].includes(code)) return <WiSnow size={64} />;
  return <WiDaySunny size={64} />;
}

function getWindDirection(deg) {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const index = Math.round(deg / 45) % 8;
  return directions[index];
}

export default function WeatherCard({ weatherData }) {
  const { temperature, windspeed, winddirection, weathercode } =
    weatherData.current_weather;
  const { name, country } = weatherData;

  return (
    <div className="mt-8 max-w-md w-full">
      <div className="p-6 bg-white/20 backdrop-blur-lg rounded-2xl shadow-xl text-center transform hover:scale-105 transition-transform duration-500">
        <h2 className="text-2xl font-bold text-white drop-shadow-md">
          {name}, {country}
        </h2>

        {/* Main Weather Icon */}
        <div className="my-4 flex justify-center">
          {getWeatherIcon(weathercode)}
        </div>

        {/* Temperature Card */}
        <div className="flex flex-col items-center bg-white/10 p-4 rounded-xl shadow-md mb-4">
          <WiThermometer size={32} className="mb-1" />
          <p className="font-medium text-3xl text-white">Temperature</p>
          <p className="text-lg font-semibold text-white">{temperature}°C</p>
        </div>

        {/* Extra Weather Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-white text-lg mt-2">
          <div className="flex flex-col items-center bg-white/10 p-3 rounded-xl shadow-md">
            <WiStrongWind size={32} />
            <p className="font-medium">Wind Speed</p>
            <p>{windspeed} km/h</p>
          </div>

          <div className="flex flex-col items-center bg-white/10 p-3 rounded-xl shadow-md">
            <WiStrongWind size={32} />
            <p className="font-medium">Wind Direction</p>
            <p>{getWindDirection(winddirection)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

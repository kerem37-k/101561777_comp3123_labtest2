
function WeatherCard({ weather }) {
  return (
    <div className="weather-card">
      <div className="weather-main">
        <h2>{weather.name}, {weather.sys.country}</h2>

        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
          alt={weather.weather[0].description}
        />

        <h1>{Math.round(weather.main.temp)}°C</h1>
        <p>{weather.weather[0].description}</p>
      </div>

      <div className="weather-details">
        <div className="detail">
          <span>Feels Like</span>
          <strong>{weather.main.feels_like}°C</strong>
        </div>

        <div className="detail">
          <span>Humidity</span>
          <strong>{weather.main.humidity}%</strong>
        </div>

        <div className="detail">
          <span>Wind Speed</span>
          <strong>{weather.wind.speed} m/s</strong>
        </div>

        <div className="detail">
          <span>Pressure</span>
          <strong>{weather.main.pressure} hPa</strong>
        </div>

        <div className="detail">
          <span>Today's Min</span>
          <strong>{weather.main.temp_min}°C</strong>
        </div>

        <div className="detail">
          <span>Today's Max</span>
          <strong>{weather.main.temp_max}°C</strong>
        </div>



        <div className="detail">
          <span>Cloudiness</span>
          <strong>{weather.clouds.all}%</strong>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;

import WeatherCard from './WeatherCard';
import { useState, useEffect } from 'react';
import { getWeather } from './weatherService';
import './App.css';


function App() {
  const [city, setCity] = useState('Toronto');
  const [search, setSearch] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setError('');

    const subscription = getWeather(city).subscribe({
      next: (response) => {
        setWeather(response.data);
        setLoading(false);
      },
      error: (err) => {
  setError(err.response?.data?.message || err.message);
  setLoading(false);
}
    });

    return () => subscription.unsubscribe();
  }, [city]);

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      setCity(search.trim());
      setSearch('');
    }
  };

  return (
    <div className="app">
      <h1>Weather Dashboard</h1>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for a city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

           {loading && <p>Loading weather...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && weather && (
        <WeatherCard weather={weather} />
      )}
    </div>
  );
}

export default App;

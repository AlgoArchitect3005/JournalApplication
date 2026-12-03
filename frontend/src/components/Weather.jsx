import { useState } from 'react';
import { api } from '../api.js';

export default function Weather() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const lookup = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    setLoading(true);
    setError('');
    setWeather(null);
    try {
      setWeather(await api.getWeather(city.trim()));
    } catch {
      setError('Could not fetch weather for that city.');
    } finally {
      setLoading(false);
    }
  };

  const icon = (main) => {
    switch (main) {
      case 'Clear': return '☀️';
      case 'Clouds': return '☁️';
      case 'Rain':
      case 'Drizzle': return '🌧️';
      case 'Thunderstorm': return '⛈️';
      case 'Snow': return '❄️';
      default: return '🌤️';
    }
  };

  return (
    <section className="weather-view">
      <div className="weather-card">
        <h2>Weather</h2>
        <form className="weather-form" onSubmit={lookup}>
          <input
            type="text"
            placeholder="City name…"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? '…' : 'Check'}
          </button>
        </form>

        {error && <div className="form-error">{error}</div>}

        {weather && (
          <div className="weather-result">
            <div className="weather-icon">{icon(weather.weather?.[0]?.main)}</div>
            <div>
              <h3>{weather.city}</h3>
              <p className="weather-temp">{Math.round(weather.main?.temp)}°C</p>
              <p className="muted">
                {weather.weather?.[0]?.description} · feels like{' '}
                {Math.round(weather.main?.feelsLike)}°C · humidity {weather.main?.humidity}% · wind{' '}
                {weather.wind?.speed} m/s
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

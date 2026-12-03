
import axios from 'axios';
import { defer } from 'rxjs';

export const getWeather = (city) => {
  return defer(async () => {
    const location = await axios.get(
      'https://geocoding-api.open-meteo.com/v1/search',
      {
        params: { name: city, count: 1 }
      }
    );

    if (!location.data.results?.length) {
      throw new Error('City not found');
    }

    const place = location.data.results[0];

    const response = await axios.get(
      'https://api.open-meteo.com/v1/forecast',
      {
        params: {
          latitude: place.latitude,
          longitude: place.longitude,
          current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,surface_pressure,cloud_cover,is_day',
          daily: 'temperature_2m_min,temperature_2m_max',
          wind_speed_unit: 'ms',
          timezone: 'auto',
          forecast_days: 1
        }
      }
    );

    const current = response.data.current;
    const daily = response.data.daily;
    const code = current.weather_code;

    let description = 'Cloudy';
    let icon = '03';

    if (code === 0) {
      description = 'Clear sky';
      icon = '01';
    } else if (code <= 2) {
      description = 'Partly cloudy';
      icon = '02';
    } else if (code === 45 || code === 48) {
      description = 'Fog';
      icon = '50';
    } else if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
      description = 'Snow';
      icon = '13';
    } else if (code >= 95) {
      description = 'Thunderstorm';
      icon = '11';
    } else if (code >= 51) {
      description = 'Rain';
      icon = '10';
    }

    return {
      data: {
        name: place.name,
        sys: { country: place.country_code },
        main: {
          temp: current.temperature_2m,
          feels_like: current.apparent_temperature,
          humidity: current.relative_humidity_2m,
          pressure: current.surface_pressure,
          temp_min: daily.temperature_2m_min[0],
          temp_max: daily.temperature_2m_max[0]
        },
        weather: [{
          description,
          icon: icon + (current.is_day ? 'd' : 'n')
        }],
        wind: { speed: current.wind_speed_10m },
        clouds: { all: current.cloud_cover }
      }
    };
  });
};

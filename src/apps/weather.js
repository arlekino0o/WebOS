async function getJSON(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error('Ошибка API: ' + response.status);
  return response.json();
}

export async function getWeather(city) {
  const query = new URLSearchParams({ name: city, count: 1, language: 'ru' });
  const search = await getJSON('https://geocoding-api.open-meteo.com/v1/search?' + query);
  const place = search.results?.[0];
  if (!place) return null;

  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code',
    daily: 'temperature_2m_max,temperature_2m_min,weather_code',
    wind_speed_unit: 'ms',
    timezone: 'auto',
    forecast_days: 5,
  });
  const { current, daily } = await getJSON('https://api.open-meteo.com/v1/forecast?' + params);

  if (!Number.isFinite(current?.temperature_2m) ||
      !Number.isFinite(current.relative_humidity_2m) ||
      !Number.isFinite(current.wind_speed_10m) || !daily?.time?.length) {
    throw new Error('Нет данных о погоде');
  }

  return {
    city: place.name,
    country: place.country,
    temperature: Math.round(current.temperature_2m),
    description: describe(current.weather_code),
    humidity: current.relative_humidity_2m,
    wind: current.wind_speed_10m,
    days: daily.time.map((date, i) => ({
      date,
      min: Math.round(daily.temperature_2m_min[i]),
      max: Math.round(daily.temperature_2m_max[i]),
      description: describe(daily.weather_code[i]),
    })),
  };
}

function describe(code) {
  if (code === 0) return '☀️ Ясно';
  if (code === 1) return '🌤️ Малооблачно';
  if (code === 2) return '⛅ Переменная облачность';
  if (code === 3) return '☁️ Пасмурно';
  if ([45, 48].includes(code)) return '🌫️ Туман';
  if (code >= 51 && code <= 57) return '🌦️ Морось';
  if (code >= 61 && code <= 67) return '🌧️ Дождь';
  if (code >= 80 && code <= 82) return '🌧️ Ливень';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return '❄️ Снег';
  if (code >= 95) return '⛈️ Гроза';
  return 'Нет данных';
}

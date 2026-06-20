const API_KEY = '32313790e88d41dce83a4980e8fc64e2';

function getWeatherIcon(condition) {
  const c = condition.toLowerCase();
  if (c.includes('clear')) return '☀️';
  if (c.includes('cloud')) return '☁️';
  if (c.includes('rain')) return '🌧️';
  if (c.includes('drizzle')) return '🌦️';
  if (c.includes('thunder')) return '⛈️';
  if (c.includes('snow')) return '❄️';
  if (c.includes('mist') || c.includes('fog')) return '🌫️';
  return '🌤️';
}

async function fetchWeather(url) {
  try {
    document.getElementById('error').textContent = '';
    const res = await fetch(url);
    if (!res.ok) throw new Error('City not found');
    const data = await res.json();
    displayWeather(data);
  } catch (err) {
    document.getElementById('error').textContent = '❌ ' + err.message;
    document.getElementById('weatherCard').style.display = 'none';
  }
}

function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  if (!city) return;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
  fetchWeather(url);
}

function getLocation() {
  if (!navigator.geolocation) return alert('Geolocation not supported');
  navigator.geolocation.getCurrentPosition(pos => {
    const { latitude, longitude } = pos.coords;
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;
    fetchWeather(url);
  });
}

function displayWeather(data) {
  document.getElementById('cityName').textContent = `${data.name}, ${data.sys.country}`;
  document.getElementById('temp').textContent = `${Math.round(data.main.temp)}°C`;
  document.getElementById('desc').textContent = data.weather[0].description;
  document.getElementById('icon').textContent = getWeatherIcon(data.weather[0].main);
  document.getElementById('humidity').textContent = `${data.main.humidity}%`;
  document.getElementById('wind').textContent = `${Math.round(data.wind.speed)} m/s`;
  document.getElementById('feels').textContent = `${Math.round(data.main.feels_like)}°C`;
  document.getElementById('date').textContent = new Date().toDateString();
  document.getElementById('weatherCard').style.display = 'block';
}

document.getElementById('cityInput').addEventListener('keypress', e => {
  if (e.key === 'Enter') getWeather();
});
const apiKey = "41d0e4de873a4e9cbf425427250811";

const $ = sel => document.querySelector(sel);
const cityInput = $("#city");
const btn = $("#btn");
const output = $("#output");
const hint = $("#hint");
const tempEl = $("#temp");
const descEl = $("#desc");
const metaEl = $("#meta");
const iconEl = $("#icon");

async function fetchWeather(city) {
  if (!city) return showHint("Please enter a city name.");
  showHint("Loading...");

  try {
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=yes`;
    const res = await fetch(url);

    if (!res.ok) {
      // try to show more accurate error if possible
      const txt = await res.text().catch(()=>null);
      throw new Error(txt || "City not found");
    }

    const data = await res.json();
    render(data);
  } catch (err) {
    showHint(err.message || "Error fetching weather");
    console.error(err);
  }
}

function render(d) {
  tempEl.textContent = d.current.temp_c + "°C";
  descEl.textContent = d.current.condition.text;
  metaEl.textContent = `Humidity: ${d.current.humidity}% • Wind: ${d.current.wind_kph} kph`;
  // WeatherAPI returns an icon string starting with // so prefix with https:
  iconEl.innerHTML = `<img src="https:${d.current.condition.icon}" alt="icon">`;

  output.style.display = "block";
  hint.style.display = "none";
}

function showHint(text) {
  hint.style.display = "block";
  hint.textContent = text;
  output.style.display = "none";
}

btn.addEventListener("click", () => fetchWeather(cityInput.value.trim()));
cityInput.addEventListener("keypress", e => {
  if (e.key === "Enter") fetchWeather(cityInput.value.trim());
});
const timeEl = document.getElementById('time');
const dateEl = document.getElementById('date');
const weatherEl = document.getElementById('weather');
const btcEl = document.getElementById('btc');
const ethEl = document.getElementById('eth');

const coins = {
  BTC: btcEl,
  ETH: ethEl,
};

function updateClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  timeEl.textContent = `${hours}:${minutes}`;

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const day = days[now.getDay()];
  const date = now.getDate();
  dateEl.textContent = `${day} ${date}`;
}

function updatePrices() {
  Object.keys(coins).forEach(coin => {
    const symbol = `${coin}USDT`;
    fetch(`https://api.binance.com/api/v3/ticker/24hr?symbol=${symbol}`)
      .then(response => response.json())
      .then(data => {
        const price = parseFloat(data.lastPrice);
        const change = parseFloat(data.priceChangePercent);
        const priceEl = coins[coin];

        priceEl.innerHTML = `
          <span>${coin}</span>
          <span class="${change > 0 ? 'price-up' : 'price-down'}">${Math.floor(price)}</span>
        `;
      })
      .catch(error => console.error(`Error fetching ${coin}:`, error));
  });
}

function getWeather() {
  fetch("https://api.open-meteo.com/v1/forecast?latitude=35.1631&longitude=129.1636&current_weather=true")
    .then(response => response.json())
    .then(data => {
      const temp = Math.round(data.current_weather.temperature);
      weatherEl.textContent = `${temp}°C`;
    })
    .catch(error => {
      console.error('Weather fetch error:', error);
      weatherEl.textContent = "Weather Error";
    });
}

// Initial calls
updateClock();
updatePrices();
getWeather();

// Set intervals
setInterval(updateClock, 1000);
setInterval(updatePrices, 10000); // 10초
setInterval(getWeather, 3600000); // 1시간
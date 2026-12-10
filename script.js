/* ===== Crypto & Weather Dashboard ===== */
/* APIs used:
   1. Open-Meteo  – https://api.open-meteo.com/v1/forecast
   2. CoinGecko   – https://api.coingecko.com/api/v3/...
*/

const citySelect = document.getElementById("city-select");
const refreshBtn = document.getElementById("refresh-btn");
const statusEl = document.getElementById("status");

const currentTempEl = document.getElementById("current-temp");
const currentHumidityEl = document.getElementById("current-humidity");
const btcPriceEl = document.getElementById("btc-price");
const btcChangeEl = document.getElementById("btc-change");

let tempChart, cryptoChart, btcChart;

/* ---------- Helpers ---------- */
function setStatus(message, type = "") {
  statusEl.textContent = message;
  statusEl.className = "status " + type;
}

function formatNumber(num, decimals = 0) {
  return Number(num).toLocaleString("en-US", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  });
}

function formatCurrency(num) {
  if (num >= 1e12) return "$" + (num / 1e12).toFixed(2) + "T";
  if (num >= 1e9) return "$" + (num / 1e9).toFixed(2) + "B";
  if (num >= 1e6) return "$" + (num / 1e6).toFixed(2) + "M";
  return "$" + formatNumber(num, 2);
}

/* ---------- Chart.js defaults ---------- */
Chart.defaults.color = "#94a3b8";
Chart.defaults.borderColor = "rgba(148, 163, 184, 0.15)";
Chart.defaults.font.family = "system-ui, sans-serif";

/* ---------- API 1: Open-Meteo Weather ---------- */
async function fetchWeather(lat, lon) {
  // Example request URL:
  // https://api.open-meteo.com/v1/forecast?latitude=51.5074&longitude=-0.1278&daily=temperature_2m_max,temperature_2m_min&current=temperature_2m,relative_humidity_2m&timezone=auto
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min&current=temperature_2m,relative_humidity_2m&timezone=auto`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Weather API error: " + res.status);
  return res.json();
}

/* ---------- API 2: CoinGecko Crypto ---------- */
async function fetchTopCryptos() {
  // Example request URL:
  // https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=6&page=1&sparkline=false
  const url =
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=6&page=1&sparkline=false";

  const res = await fetch(url);
  if (!res.ok) throw new Error("CoinGecko markets error: " + res.status);
  return res.json();
}

async function fetchBtcHistory() {
  // Example request URL:
  // https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=14
  const url =
    "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=14";

  const res = await fetch(url);
  if (!res.ok) throw new Error("CoinGecko history error: " + res.status);
  return res.json();
}

/* ---------- Render Charts ---------- */
function renderTempChart(daily) {
  const labels = daily.time.map((d) => {
    const date = new Date(d);
    return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  });

  const ctx = document.getElementById("tempChart").getContext("2d");

  if (tempChart) tempChart.destroy();

  tempChart = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Max °C",
          data: daily.temperature_2m_max,
          borderColor: "#f87171",
          backgroundColor: "rgba(248, 113, 113, 0.15)",
          tension: 0.35,
          fill: false,
          pointRadius: 4,
        },
        {
          label: "Min °C",
          data: daily.temperature_2m_min,
          borderColor: "#38bdf8",
          backgroundColor: "rgba(56, 189, 248, 0.15)",
          tension: 0.35,
          fill: false,
          pointRadius: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "top" },
      },
      scales: {
        y: {
          title: { display: true, text: "Temperature (°C)" },
        },
      },
    },
  });
}

function renderCryptoChart(coins) {
  const labels = coins.map((c) => c.name);
  const data = coins.map((c) => c.market_cap);

  const ctx = document.getElementById("cryptoChart").getContext("2d");

  if (cryptoChart) cryptoChart.destroy();

  cryptoChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Market Cap (USD)",
          data,
          backgroundColor: [
            "#f7931a",
            "#627eea",
            "#26a17b",
            "#f3ba2f",
            "#ea3943",
            "#8247e5",
          ],
          borderRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => formatCurrency(ctx.raw),
          },
        },
      },
      scales: {
        y: {
          ticks: {
            callback: (value) => formatCurrency(value),
          },
        },
      },
    },
  });
}

function renderBtcChart(prices) {
  // prices is array of [timestamp, price]
  const labels = prices.map((p) => {
    const d = new Date(p[0]);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  });
  const data = prices.map((p) => p[1]);

  const ctx = document.getElementById("btcChart").getContext("2d");

  if (btcChart) btcChart.destroy();

  btcChart = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "BTC Price (USD)",
          data,
          borderColor: "#f7931a",
          backgroundColor: "rgba(247, 147, 26, 0.15)",
          tension: 0.3,
          fill: true,
          pointRadius: 3,
          pointHoverRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => "$" + formatNumber(ctx.raw, 2),
          },
        },
      },
      scales: {
        y: {
          ticks: {
            callback: (value) => "$" + formatNumber(value, 0),
          },
        },
      },
    },
  });
}

/* ---------- Main load function ---------- */
async function loadDashboard() {
  const [lat, lon] = citySelect.value.split(",").map(Number);
  const cityName = citySelect.options[citySelect.selectedIndex].text;

  setStatus(`Loading data for ${cityName}…`, "loading");
  refreshBtn.disabled = true;

  try {
    // Fetch all data in parallel
    const [weather, coins, btcHistory] = await Promise.all([
      fetchWeather(lat, lon),
      fetchTopCryptos(),
      fetchBtcHistory(),
    ]);

    // Update stats
    currentTempEl.textContent = weather.current.temperature_2m.toFixed(1) + " °C";
    currentHumidityEl.textContent = weather.current.relative_humidity_2m + "%";

    const btc = coins.find((c) => c.id === "bitcoin");
    if (btc) {
      btcPriceEl.textContent = "$" + formatNumber(btc.current_price, 0);
      const change = btc.price_change_percentage_24h;
      btcChangeEl.textContent = (change >= 0 ? "+" : "") + change.toFixed(2) + "%";
      btcChangeEl.className = "stat-value " + (change >= 0 ? "up" : "down");
    }

    // Render charts
    renderTempChart(weather.daily);
    renderCryptoChart(coins);
    renderBtcChart(btcHistory.prices);

    setStatus(`Data updated · ${cityName} · ${new Date().toLocaleTimeString()}`, "success");
  } catch (err) {
    console.error(err);
    setStatus("Failed to load data. Please try again. (" + err.message + ")", "error");
  } finally {
    refreshBtn.disabled = false;
  }
}

/* ---------- Events ---------- */
citySelect.addEventListener("change", loadDashboard);
refreshBtn.addEventListener("click", loadDashboard);

// Initial load
loadDashboard();

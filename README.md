# Crypto & Weather Dashboard

A responsive web dashboard that integrates **two public APIs** and visualizes their data in **three interactive charts**.

Built with vanilla HTML, CSS, and JavaScript. Deployed on Vercel.

---

## Live Demo

🔗 **[Your Vercel URL here]** (replace after deploying)

---

## APIs Used

### 1. Open-Meteo (Weather)
- **Purpose**: 7-day temperature forecast + current conditions
- **Docs**: https://open-meteo.com/
- **No API key required**
- **Example request URL**:
  ```
  https://api.open-meteo.com/v1/forecast?latitude=51.5074&longitude=-0.1278&daily=temperature_2m_max,temperature_2m_min&current=temperature_2m,relative_humidity_2m&timezone=auto
  ```

### 2. CoinGecko (Cryptocurrency)
- **Purpose**: Top cryptocurrencies by market cap + Bitcoin price history
- **Docs**: https://www.coingecko.com/en/api
- **No API key required** (free public endpoints)
- **Example request URLs**:
  ```
  https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=6&page=1&sparkline=false
  ```
  ```
  https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=14
  ```

---

## Charts

| # | Chart | Data Source | Type | Reason |
|---|-------|-------------|------|--------|
| 1 | 7-Day Temperature Forecast | Open-Meteo | Line | Shows daily max/min temperatures clearly over time |
| 2 | Top 6 Cryptos by Market Cap | CoinGecko | Bar | Easy comparison of market sizes |
| 3 | Bitcoin Price – Last 14 Days | CoinGecko | Area/Line | Visualizes recent price trend |

---

## Features

- Fully responsive (works well on phones)
- City selector (London, New York, Tokyo, Paris, Singapore, Sydney, Mumbai, Moscow)
- Live stats cards (current temp, humidity, BTC price, 24h change)
- Loading & error states
- Refresh button
- Dark modern UI

---

## How to Run Locally

1. Clone the repo
2. Open `index.html` in a browser  
   **or** use a simple local server:
   ```bash
   npx serve .
   ```

---

## Deploy to Vercel

1. Push this folder to a public GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project → Import the repo
3. Deploy (no build settings needed – pure static site)
4. Copy the live URL and paste it into the lab submission

---

## Project Structure

```
two-api-dashboard/
├── index.html      # Main page
├── style.css       # Responsive dark theme
├── script.js       # API calls + Chart.js rendering
└── README.md       # This file
```

---

## Tech Stack

- HTML5 + CSS3 (Flexbox/Grid)
- Vanilla JavaScript (Fetch API)
- Chart.js 4 (via CDN)

---

## Author

Lab 1 · Your own two-API dashboard

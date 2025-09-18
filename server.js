const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// Mock API endpoints
app.get("/api/balances", (req, res) => {
  res.json({
    balances: [
      { asset: "BTC", amount: 0.52 },
      { asset: "ETH", amount: 12.4 },
      { asset: "USDT", amount: 1500 }
    ]
  });
});

app.get("/api/watchlist", (req, res) => {
  res.json({
    watchlist: ["BTC", "ETH", "ADA", "XRP"]
  });
});

app.get("/api/leaderboard", (req, res) => {
  res.json({
    leaders: [
      { user: "TraderA", profit: 1200 },
      { user: "TraderB", profit: 980 },
      { user: "TraderC", profit: 870 }
    ]
  });
});

app.get("/api/chart", (req, res) => {
  res.json({
    chartData: [
      { time: "09:00", price: 27000 },
      { time: "12:00", price: 27300 },
      { time: "15:00", price: 26850 }
    ]
  });
});

app.get("/api/news", (req, res) => {
  res.json({
    news: [
      { title: "Bitcoin hits $27K", source: "CryptoNews" },
      { title: "Ethereum gas fees drop", source: "CoinDesk" },
      { title: "XRP lawsuit update", source: "Reuters" }
    ]
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Backend running on port ${PORT}`);
});

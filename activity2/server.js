const express = require("express");
const { createClient } = require("redis");

const app = express();

const redisClient = createClient({
  url: "redis://localhost:6379",
});

redisClient.on("error", (err) => {
  console.log("Redis down, falling back to DB");
});

app.get("/product/:id", async (req, res) => {
  const cacheKey = `product:${req.params.id}`;
  let cachedData = null;

  try {
    cachedData = await redisClient.get(cacheKey);
  } catch (err) {
    console.log("Redis down, fetching from database...");
  }

  if (cachedData) {
    return res.json({
      source: "Redis Cache",
      data: JSON.parse(cachedData),
    });
  }

  // Simulated Database
  const product = {
    id: req.params.id,
    name: "Laptop",
    price: 50000,
  };

  try {
    await redisClient.set(cacheKey, JSON.stringify(product), {
      EX: 60,
    });
  } catch (err) {}

  res.json({
    source: "Database",
    data: product,
  });
});

async function start() {
  try {
    await redisClient.connect();
  } catch (err) {
    console.log("Redis is not running");
  }

  app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
  });
}

start();
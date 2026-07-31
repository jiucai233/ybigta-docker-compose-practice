
const express = require('express');
const { Pool } = require('pg');
const redis = require('redis');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;
const TARGET_NUMBER = 42;

// PostgreSQL Connection
const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'user',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'game_db',
  port: 5432,
});

// Redis Connection for Real-time Analytics
const redisClient = redis.createClient({
  url: `redis://${process.env.REDIS_HOST || 'redis'}:6379`
});
redisClient.on('error', (err) => console.log('Redis Client Error', err));
redisClient.connect();

app.get('/api/health', (req, res) => res.send('Backend is running with Redis Analytics'));

app.post('/api/guess', async (req, res) => {
  const { name, department, age, guess } = req.body;
  const userKey = `user:${name}:${department}`;
  
  let result;
  const diff = guess - TARGET_NUMBER;
  if (diff === 0) result = 'CORRECT';
  else if (diff > 0) result = 'TOO_HIGH';
  else result = 'TOO_LOW';

  try {
    // 1. Save Raw Data to RDB (PostgreSQL)
    const query = 'INSERT INTO game_history (name, department, age, guess, result, distance) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *';
    const dbResult = await pool.query(query, [name, department, age, guess, result, Math.abs(diff)]);
    
    // 2. Aggregate Stats in Redis
    // Increments total attempts and correct answers atomically
    await redisClient.hIncrBy(userKey, 'totalAttempts', 1);
    if (result === 'CORRECT') {
      await redisClient.hIncrBy(userKey, 'correctAnswers', 1);
    }
    await redisClient.hSet(userKey, 'lastActive', new Date().toISOString());
    
    res.status(201).json(dbResult.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Application error' });
  }
});

// Get Aggregated Stats from Redis
app.get('/api/stats', async (req, res) => {
  try {
    const keys = await redisClient.keys('user:*');
    const stats = await Promise.all(keys.map(async (key) => {
      const data = await redisClient.hGetAll(key);
      const parts = key.split(':');
      return {
        name: parts[1],
        department: parts[2],
        totalAttempts: parseInt(data.totalAttempts || 0),
        correctAnswers: parseInt(data.correctAnswers || 0),
        accuracyRate: data.totalAttempts ? Math.round((data.correctAnswers / data.totalAttempts) * 100) : 0,
        lastActive: data.lastActive
      };
    }));
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: 'Stats Fetch failed' });
  }
});

app.get('/api/history', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM game_history ORDER BY id DESC LIMIT 50');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'DB Fetch failed' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

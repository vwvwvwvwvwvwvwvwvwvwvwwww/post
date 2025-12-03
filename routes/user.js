
const express = require('express');
const Database = require('better-sqlite3');
const path = require('path');
const dbPath = path.join(__dirname, '../db/app.db');
const db = new Database(dbPath);

const router = express.Router();

router.post('/', (req, res) => {
  if (!req.body) {
    return res.status(400).json({ error: 'Тело запроса отсутствует' });
  }
  
  const { username, email } = req.body || {};

  if (!username) {
    return res.status(400).json({ error: 'username обязателен' });
  }

  try {
    const stmt = db.prepare('INSERT INTO users (username, email) VALUES (?, ?)');
    const info = stmt.run(username, email || null);
    res.status(201).json({ id: info.lastInsertRowid, username, email });
  } catch (e) {
    if (e.message.includes('UNIQUE constraint')) {
      return res.status(400).json({ error: 'Пользователь с таким именем уже существует' });
    }
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;
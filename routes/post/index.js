
const express = require('express');
const multer = require('multer');
const path = require('path');
const Database = require('better-sqlite3');
const dbPath = path.join(__dirname, '../../db/app.db');
const db = new Database(dbPath);

const router = express.Router();


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });


router.post('/', upload.single('file'), (req, res) => {
  const { user_id, title, content } = req.body;
  const filePath = req.file ? req.file.filename : null;

  if (!user_id) {
    return res.status(400).json({ error: 'user_id обязателен' });
  }

  const stmt = db.prepare(`
    INSERT INTO posts (user_id, title, content, file_path)
    VALUES (?, ?, ?, ?)
  `);
  const info = stmt.run(user_id, title || null, content || null, filePath);

  res.status(201).json({
    id: info.lastInsertRowid,
    user_id,
    title,
    content,
    file_path: filePath,
    created_at: new Date().toISOString()
  });
});


router.get('/', (req, res) => {
  const posts = db.prepare(`
    SELECT p.*, u.username
    FROM posts p
    JOIN users u ON p.user_id = u.id
    ORDER BY p.created_at DESC
  `).all();

  res.json(posts);
});

module.exports = router;
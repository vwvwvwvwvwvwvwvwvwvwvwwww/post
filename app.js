
const express = require('express');
const path = require('path');
const postRoutes = require('./routes/post');
const userRoutes = require('./routes/user');

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.static('public'));

app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Добро пожаловать в Post App!' });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
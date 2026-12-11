require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const { sequelize, User } = require('./models');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));   // раздача frontend

app.get('/api', (req, res) => res.json({ message: 'Blog API работает' }));

// маршруты
app.use('/api/auth',     require('./routes/auth'));
app.use('/api/comments', require('./routes/comments'));
app.use('/api/tags',     require('./routes/tags'));
app.use('/api/posts',    require('./routes/posts'));

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log('Подключение к PostgreSQL успешно');

    await sequelize.sync();
    console.log('Таблицы синхронизированы');

    // создаём админа при первом запуске
    const admin = await User.findOne({ where: { email: 'admin@blog.local' } });
    if (!admin) {
      const hash = await bcrypt.hash('admin123', 10);
      await User.create({
        username: 'admin',
        email: 'admin@blog.local',
        password_hash: hash,
        role: 'admin'
      });
      console.log('Создан админ: admin@blog.local / admin123');
    }

    app.listen(PORT, () => console.log('Сервер запущен на порту ' + PORT));
  } catch (e) {
    console.error('Ошибка подключения к БД:', e.message);
  }
}

start();
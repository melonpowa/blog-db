const router = require('express').Router();
const { Post, User, Tag, Comment } = require('../models');
const auth = require('../middleware/auth');

// GET /api/posts
router.get('/', async (req, res) => {
  try {
    const posts = await Post.findAll({
      include: [
        { model: User, as: 'author', attributes: ['id', 'username'] },
        { model: Tag,  through: { attributes: [] }, attributes: ['name'] }
      ],
      order: [['created_at', 'DESC']]
    });
    res.json(posts);
  } catch (e) { console.error(e); res.status(500).json({ error: 'Ошибка сервера' }); }
});

// GET /api/posts/:id
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id, {
      include: [
        { model: User, as: 'author', attributes: ['id', 'username'] },
        { model: Tag,  through: { attributes: [] }, attributes: ['name'] },
        { model: Comment,
          include: [{ model: User, as: 'author', attributes: ['id', 'username'] }] }
      ]
    });
    if (!post) return res.status(404).json({ error: 'Пост не найден' });
    res.json(post);
  } catch (e) { console.error(e); res.status(500).json({ error: 'Ошибка сервера' }); }
});

// POST /api/posts
router.post('/', auth, async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: 'Заголовок и текст обязательны' });
    }
    const post = await Post.create({ title, content, user_id: req.user.id });

    if (Array.isArray(tags) && tags.length > 0) {
      const tagRecords = [];
      for (const raw of tags) {
        const name = String(raw).trim().toLowerCase();
        if (!name) continue;
        const [tag] = await Tag.findOrCreate({ where: { name } });
        tagRecords.push(tag);
      }
      await post.setTags(tagRecords);
    }
    res.status(201).json(post);
  } catch (e) { console.error(e); res.status(500).json({ error: 'Ошибка сервера' }); }
});

// PUT /api/posts/:id
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: 'Заголовок и текст обязательны' });
    }
    const post = await Post.findByPk(req.params.id);
    if (!post) return res.status(404).json({ error: 'Пост не найден' });
    if (post.user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Нет прав' });
    }
    post.title = title;
    post.content = content;
    await post.save();

    if (Array.isArray(tags)) {
      const tagRecords = [];
      for (const raw of tags) {
        const name = String(raw).trim().toLowerCase();
        if (!name) continue;
        const [tag] = await Tag.findOrCreate({ where: { name } });
        tagRecords.push(tag);
      }
      await post.setTags(tagRecords);
    }
    res.json(post);
  } catch (e) { console.error(e); res.status(500).json({ error: 'Ошибка сервера' }); }
});

// DELETE /api/posts/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id);
    if (!post) return res.status(404).json({ error: 'Пост не найден' });
    if (post.user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Нет прав' });
    }
    await post.destroy();
    res.json({ message: 'Удалено' });
  } catch (e) { console.error(e); res.status(500).json({ error: 'Ошибка сервера' }); }
});

// POST /api/posts/:id/comments — создать комментарий к посту
router.post('/:id/comments', auth, async (req, res) => {
  try {
    const { body } = req.body;
    if (!body || !body.trim()) {
      return res.status(400).json({ error: 'Текст комментария обязателен' });
    }
    const post = await Post.findByPk(req.params.id);
    if (!post) return res.status(404).json({ error: 'Пост не найден' });

    const comment = await Comment.create({
      body: body.trim(),
      post_id: post.id,
      user_id: req.user.id
    });
    res.status(201).json(comment);
  } catch (e) { console.error(e); res.status(500).json({ error: 'Ошибка сервера' }); }
});

module.exports = router;
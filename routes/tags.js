const router = require('express').Router();
const { Tag } = require('../models');
const auth = require('../middleware/auth');

// GET /api/tags
router.get('/', async (req, res) => {
  try {
    const tags = await Tag.findAll({ order: [['name', 'ASC']] });
    res.json(tags);
  } catch (e) { console.error(e); res.status(500).json({ error: 'Ошибка сервера' }); }
});

// DELETE /api/tags/:id (только админ)
router.delete('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Только для админа' });
    }
    const tag = await Tag.findByPk(req.params.id);
    if (!tag) return res.status(404).json({ error: 'Тег не найден' });
    await tag.destroy();
    res.json({ message: 'Удалено' });
  } catch (e) { console.error(e); res.status(500).json({ error: 'Ошибка сервера' }); }
});

module.exports = router;
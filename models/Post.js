const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Post = sequelize.define('Post', {
  title:   { type: DataTypes.STRING(200), allowNull: false },
  content: { type: DataTypes.TEXT,        allowNull: false }
}, {
  tableName: 'posts',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = Post;
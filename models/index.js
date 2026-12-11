const sequelize = require('../db');
const User      = require('./User');
const Post      = require('./Post');
const Comment   = require('./Comment');
const Tag       = require('./Tag');

// users 1 — N posts
User.hasMany(Post, { foreignKey: 'user_id', onDelete: 'CASCADE' });
Post.belongsTo(User, { foreignKey: 'user_id', as: 'author' });

// users 1 — N comments
User.hasMany(Comment, { foreignKey: 'user_id', onDelete: 'CASCADE' });
Comment.belongsTo(User, { foreignKey: 'user_id', as: 'author' });

// posts 1 — N comments
Post.hasMany(Comment, { foreignKey: 'post_id', onDelete: 'CASCADE' });
Comment.belongsTo(Post, { foreignKey: 'post_id' });

// posts N — M tags → таблица-связка post_tags
Post.belongsToMany(Tag, { through: 'post_tags', foreignKey: 'post_id', otherKey: 'tag_id' });
Tag.belongsToMany(Post, { through: 'post_tags', foreignKey: 'tag_id', otherKey: 'post_id' });

module.exports = { sequelize, User, Post, Comment, Tag };
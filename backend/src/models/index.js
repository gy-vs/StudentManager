const sequelize = require('../config/database');
const User = require('./User');
const Student = require('./Student');

module.exports = {
  sequelize,
  User,
  Student
};

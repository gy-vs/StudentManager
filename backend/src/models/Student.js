const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Student = sequelize.define('Student', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  studentId: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: true,
    field: 'student_id',
    validate: {
      notEmpty: true
    }
  },
  name: {
    type: DataTypes.STRING(50),
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  gender: {
    type: DataTypes.ENUM('男', '女'),
    allowNull: false,
    defaultValue: '男'
  },
  age: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 150
    }
  },
  className: {
    type: DataTypes.STRING(100),
    allowNull: false,
    field: 'class_name'
  },
  phone: {
    type: DataTypes.STRING(20),
    allowNull: true
  }
}, {
  tableName: 'students'
});

module.exports = Student;

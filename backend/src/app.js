require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { sequelize, User, Student } = require('./models');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', routes);

app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    code: 500,
    message: '服务器内部错误'
  });
});

const initDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ 数据库连接成功');
    
    await sequelize.sync({ alter: true });
    console.log('✅ 数据库表同步完成');
    
    const adminUser = await User.findOne({ where: { username: 'admin' } });
    if (!adminUser) {
      await User.create({
        username: 'admin',
        password: '123456'
      });
      console.log('✅ 默认管理员账号创建成功 (admin/123456)');
    }
    
    const studentCount = await Student.count();
    if (studentCount === 0) {
      await Student.bulkCreate([
        { studentId: '2024001', name: '陈明辉', gender: '男', age: 20, className: '软件工程2401班', phone: '138-9527-6183' },
        { studentId: '2024002', name: '林雨薇', gender: '女', age: 19, className: '软件工程2401班', phone: '139-7832-4561' },
        { studentId: '2024003', name: '周浩然', gender: '男', age: 21, className: '软件工程2402班', phone: '137-6294-8173' },
        { studentId: '2024004', name: '杨思琪', gender: '女', age: 20, className: '计算机科学2401班', phone: '136-8417-2953' },
        { studentId: '2024005', name: '刘子轩', gender: '男', age: 22, className: '计算机科学2402班', phone: '135-2748-9361' }
      ]);
      console.log('✅ 初始学生数据创建成功');
    }
    
  } catch (error) {
    console.error('❌ 数据库初始化失败:', error);
    process.exit(1);
  }
};

const startServer = async () => {
  await initDatabase();
  
  app.listen(PORT, '0.0.0.0', () => {
    console.log('');
    console.log('========================================');
    console.log('   Startup Success - Backend Ready');
    console.log('========================================');
    console.log('');
    console.log('  学生管理系统后端服务已启动');
    console.log('');
    console.log(`  API URL:    http://localhost:${PORT}`);
    console.log('');
    console.log('========================================');
    console.log('');
  });
};

startServer();

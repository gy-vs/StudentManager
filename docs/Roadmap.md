# 学生管理系统 - 开发路线图

## 项目概览

| 属性 | 值 |
|------|-----|
| 项目名称 | 学生后台管理系统 |
| 前端框架 | Vue 3 + Element Plus |
| 后端框架 | Node.js + Express |
| 数据库 | MySQL 8.0 |
| 容器化 | Docker + Docker Compose |
| 目标端口 | 前端 9080 / 后端 3000 |

---

## 文件结构

```
label-03135/
├── docs/                        # 项目文档
│   ├── Requirements.md
│   ├── Roadmap.md
│   ├── DesignSpec.md
│   └── SelfTestReport.md
├── frontend-admin/              # 前端管理后台
│   ├── src/
│   │   ├── api/                 # API 封装
│   │   ├── assets/styles/
│   │   ├── layouts/
│   │   ├── router/
│   │   ├── views/
│   │   ├── App.vue
│   │   └── main.js
│   ├── public/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── vite.config.js
├── backend/                     # 后端 API 服务
│   ├── src/
│   │   ├── config/              # 数据库配置
│   │   ├── controllers/         # 控制器
│   │   ├── middleware/          # 中间件
│   │   ├── models/              # 数据模型
│   │   └── routes/              # 路由
│   │   └── app.js               # 入口文件
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
├── .sop
├── .gitignore
└── README.md
```

---

## 开发阶段

### Phase 1: 项目初始化 ✅
- [x] 创建 .sop 文件
- [x] 初始化文档目录
- [x] 创建 Requirements.md
- [x] 创建 Roadmap.md
- [x] 创建 .gitignore
- [x] 初始化 docker-compose.yml 骨架

### Phase 2: UI 设计规范 ✅
- [x] 创建 DesignSpec.md
- [x] 定义配色方案 (暗色主题 + 玻璃拟态)
- [x] 定义字体规范
- [x] 定义组件样式规范
- [x] 定义动效规范

### Phase 3: 前端开发 ✅
- [x] 初始化 Vue 3 + Vite 项目
- [x] 配置 Element Plus
- [x] 实现全局样式系统
- [x] 实现登录页面
- [x] 实现主布局框架
- [x] 实现首页（开发者简历）
- [x] 实现学生管理页面
- [x] 实现 CRUD 弹窗交互
- [x] API 封装与集成

### Phase 4: 后端开发 ✅
- [x] 初始化 Node.js + Express 项目
- [x] 配置 Sequelize ORM
- [x] 创建 User 模型
- [x] 创建 Student 模型
- [x] 实现认证接口 (登录/JWT)
- [x] 实现学生 CRUD 接口
- [x] 配置 CORS 和安全中间件

### Phase 5: 数据库 ✅
- [x] MySQL 8.0 Docker 配置
- [x] 数据库表自动同步
- [x] 初始化默认管理员账号
- [x] 初始化示例学生数据

### Phase 6: 容器化部署 ✅
- [x] 前端 Dockerfile (多阶段构建)
- [x] 后端 Dockerfile
- [x] docker-compose.yml 三服务编排
- [x] Nginx 反向代理配置
- [x] 健康检查配置

### Phase 7: 验证与交付 🔄
- [x] Docker Compose 启动测试
- [ ] 功能完整性验证
- [ ] 删除 node_modules
- [ ] 项目重命名为 张龙康

---

## 服务访问

| 服务 | URL |
|------|-----|
| 前端管理后台 | http://localhost:9080 |
| 后端 API | http://localhost:3000 |
| MySQL 数据库 | localhost:3306 |

## 默认账号

| 用户名 | 密码 |
|--------|------|
| admin | 123456 |

---

**更新日期**: 2026-03-03

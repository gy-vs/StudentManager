# 学生管理系统

基于 Vue 3 + Node.js + MySQL 的全栈学生后台管理系统。

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | Vue 3 + Vite 5 + Element Plus + Vue Router 4 |
| 后端 | Node.js + Express + Sequelize ORM |
| 数据库 | MySQL 8.0 |
| 容器化 | Docker + Docker Compose |

## 功能特性

- 用户登录认证 (JWT Token)
- 开发者个人简历展示
- 学生信息管理 (增删改查)
- 暗色主题 + 玻璃拟态设计
- Docker 一键部署

## 快速启动

### 环境要求

- Docker 20.10+
- Docker Compose 2.0+

### 一键启动

```bash
docker compose up --build
```

首次启动需要构建镜像，请耐心等待。启动成功后会看到以下日志：

```
========================================
   Startup Success - Backend Ready
========================================

  学生管理系统后端服务已启动

  API URL:    http://localhost:3000

========================================

========================================
   Startup Success - Frontend Ready
========================================

  学生管理系统前端服务已启动

  Frontend URL:  http://localhost:9080

========================================
```

### 其他命令

```bash
# 后台启动
docker compose up -d --build

# 查看服务状态
docker compose ps

# 查看实时日志
docker compose logs -f

# 停止服务
docker compose down

# 停止并删除数据
docker compose down -v
```

## 访问地址

| 服务 | URL |
|------|-----|
| 前端管理后台 | http://localhost:9080 |
| 后端 API | http://localhost:3000 |

## 默认账号

| 用户名 | 密码 |
|--------|------|
| admin | 123456 |

## 初始学生数据

系统首次启动时会自动创建以下测试数据：

| 学号 | 姓名 | 性别 | 年龄 | 班级 | 电话 |
|------|------|------|------|------|------|
| 2024001 | 陈明辉 | 男 | 20 | 软件工程2401班 | 138-9527-6183 |
| 2024002 | 林雨薇 | 女 | 19 | 软件工程2401班 | 139-7832-4561 |
| 2024003 | 周浩然 | 男 | 21 | 软件工程2402班 | 137-6294-8173 |
| 2024004 | 杨思琪 | 女 | 20 | 计算机科学2401班 | 136-8417-2953 |
| 2024005 | 刘子轩 | 男 | 22 | 计算机科学2402班 | 135-2748-9361 |

## 项目结构

```
├── docs/                    # 项目文档
│   ├── Requirements.md      # 需求规格说明
│   ├── DesignSpec.md        # UI设计规范
│   ├── Roadmap.md           # 开发路线图
│   └── SelfTestReport.md    # 自测报告
├── frontend-admin/          # 前端管理后台
│   ├── src/
│   │   ├── api/             # API 封装
│   │   ├── assets/          # 静态资源
│   │   ├── layouts/         # 布局组件
│   │   ├── router/          # 路由配置
│   │   └── views/           # 页面组件
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── backend/                 # 后端 API 服务
│   ├── src/
│   │   ├── config/          # 配置文件
│   │   ├── controllers/     # 控制器
│   │   ├── middleware/      # 中间件
│   │   ├── models/          # 数据模型
│   │   └── routes/          # 路由
│   ├── Dockerfile
│   └── package.json
└── docker-compose.yml       # 容器编排配置
```

## API 接口

### 认证接口

```
POST /api/auth/login
请求: { "username": "admin", "password": "123456" }
响应: { "code": 200, "data": { "token": "xxx", "user": {...} } }
```

### 学生管理接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/students | 获取学生列表 |
| POST | /api/students | 新增学生 |
| GET | /api/students/:id | 获取学生详情 |
| PUT | /api/students/:id | 更新学生信息 |
| DELETE | /api/students/:id | 删除学生 |

## 常见问题

### 端口被占用

如果 9080 或 3000 端口被占用，可以修改 `docker-compose.yml` 中的端口映射：

```yaml
ports:
  - "9081:80"   # 修改前端端口
  - "3001:3000" # 修改后端端口
```

### 数据库连接失败

首次启动时数据库需要初始化，可能需要等待 30-60 秒。如果仍然失败，尝试重启服务：

```bash
docker compose down
docker compose up --build
```

### 重置数据库

如需重置所有数据，删除数据卷后重新启动：

```bash
docker compose down -v
docker compose up --build
```

## 开发者

- **姓名**: 张龙康
- **学号**: 2024001
- **班级**: 软件工程2401班

---

© 2026 Student Management System

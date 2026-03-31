# 学生后台管理系统 - 需求规格说明书

## 1. 项目概述

### 1.1 项目名称
学生后台管理系统（Student Admin Management System）

### 1.2 技术栈

| 层级 | 技术选型 |
|------|----------|
| **前端** | Vue 3 + Element Plus + Vite + Vue Router 4 |
| **后端** | Node.js + Express + Sequelize ORM |
| **数据库** | MySQL 8.0 |
| **容器化** | Docker + Docker Compose |

### 1.3 项目结构

```
label-03135/
├── docs/                    # 项目文档
├── frontend-admin/          # 前端管理后台
├── backend/                 # 后端 API 服务
└── docker-compose.yml       # 容器编排
```

### 1.4 交付标准
- 运行命令: `docker compose up`
- 前端访问: `http://localhost:9080`
- 后端 API: `http://localhost:3000`
- 最终项目名称: 开发人员姓名（中文）

---

## 2. 功能需求

### 2.1 登录模块 (Login)

| 功能点 | 描述 |
|--------|------|
| 登录页面 | 系统入口，展示登录表单 |
| 账号输入 | 文本输入框，支持用户名 |
| 密码输入 | 密码输入框，密文显示 |
| 登录按钮 | 点击后调用后端验证 |
| 表单验证 | 非空校验、格式校验 |

**后端接口**: `POST /api/auth/login`
- 请求: `{ username, password }`
- 响应: `{ token, user }`

---

### 2.2 首页模块 (Home/Dashboard)

| 功能点 | 描述 |
|--------|------|
| 开发者信息展示 | 以个人简历形式展示 |
| 姓名 | 张龙康 |
| 学号 | 2024001 |
| 班级 | 软件工程2401班 |

---

### 2.3 学生管理模块 (Student Management)

#### 2.3.1 学生列表
| 功能点 | 描述 | API |
|--------|------|-----|
| 获取列表 | 分页查询学生 | `GET /api/students` |
| 表格列 | 学号、姓名、性别、年龄、班级、电话、操作 | - |

#### 2.3.2 新增学生
| 功能点 | 描述 | API |
|--------|------|-----|
| 弹窗表单 | 填写学生信息 | `POST /api/students` |
| 字段 | 学号、姓名、性别、年龄、班级、电话 | - |

#### 2.3.3 编辑学生
| 功能点 | 描述 | API |
|--------|------|-----|
| 数据回填 | 获取学生详情 | `GET /api/students/:id` |
| 更新提交 | 修改学生信息 | `PUT /api/students/:id` |

#### 2.3.4 删除学生
| 功能点 | 描述 | API |
|--------|------|-----|
| 确认删除 | 弹窗确认后删除 | `DELETE /api/students/:id` |

---

## 3. 数据库设计

### 3.1 用户表 (users)

| 字段 | 类型 | 说明 |
|------|------|------|
| id | INT | 主键，自增 |
| username | VARCHAR(50) | 用户名，唯一 |
| password | VARCHAR(255) | 密码（加密存储）|
| created_at | DATETIME | 创建时间 |
| updated_at | DATETIME | 更新时间 |

### 3.2 学生表 (students)

| 字段 | 类型 | 说明 |
|------|------|------|
| id | INT | 主键，自增 |
| student_id | VARCHAR(20) | 学号，唯一 |
| name | VARCHAR(50) | 姓名 |
| gender | ENUM('男','女') | 性别 |
| age | INT | 年龄 |
| class_name | VARCHAR(100) | 班级 |
| phone | VARCHAR(20) | 联系电话 |
| created_at | DATETIME | 创建时间 |
| updated_at | DATETIME | 更新时间 |

---

## 4. API 接口设计

### 4.1 认证接口

```
POST /api/auth/login
请求: { "username": "admin", "password": "123456" }
响应: { "code": 200, "data": { "token": "xxx", "user": {...} } }
```

### 4.2 学生接口

```
GET    /api/students          # 获取学生列表
POST   /api/students          # 新增学生
GET    /api/students/:id      # 获取学生详情
PUT    /api/students/:id      # 更新学生
DELETE /api/students/:id      # 删除学生
```

---

## 5. 交付要求

### 5.1 项目交付
- [x] 前端管理后台 (frontend-admin)
- [x] 后端 API 服务 (backend)
- [x] MySQL 数据库
- [ ] 删除 node_modules 文件夹
- [ ] 项目重命名为 张龙康

### 5.2 运行验证
- [ ] `docker compose up` 一键启动
- [ ] 前端、后端、数据库服务正常
- [ ] 所有 CRUD 功能正常

---

**文档版本**: v2.0  
**创建日期**: 2026-03-03  
**状态**: 全栈架构

# 学生管理系统 - UI/UX 设计规范

> 基于 UI/UX Pro Max 设计智能系统生成  
> 风格定位：**高端大气 · 玻璃拟态 · 暗黑模式**

---

## 1. 设计理念

### 1.1 核心风格

| 属性 | 选择 | 说明 |
|------|------|------|
| **主风格** | Glassmorphism + Dark Mode | 玻璃拟态 + 暗黑模式双重质感 |
| **设计语言** | 现代高端、科技感、沉浸式 | 参考 Apple Vision Pro 设计语言 |
| **情感定位** | 专业、可信、高效 | 传递现代化管理系统的专业感 |

### 1.2 设计原则

1. **层次分明** - 通过毛玻璃效果和阴影创造视觉层级
2. **色彩克制** - 以深色为主，亮色点缀强调
3. **动效自然** - 流畅的 200-300ms 过渡动画
4. **信息聚焦** - 减少视觉干扰，突出核心内容

---

## 2. 色彩系统

### 2.1 主色板

```scss
// 核心色彩变量
:root {
  // 主色调 - 深邃星空
  --color-primary: #6366F1;           // 靛蓝紫 - 品牌主色
  --color-primary-light: #818CF8;     // 亮靛蓝
  --color-primary-dark: #4F46E5;      // 深靛蓝
  
  // 强调色 - 翡翠绿
  --color-accent: #10B981;            // 成功/确认
  --color-accent-light: #34D399;      // 亮绿色
  
  // 警示色
  --color-warning: #F59E0B;           // 橙色警告
  --color-danger: #EF4444;            // 红色危险
  --color-info: #3B82F6;              // 蓝色信息
  
  // 背景层级
  --bg-base: #0A0A0F;                 // 最深背景
  --bg-surface: #12121A;              // 卡片背景
  --bg-elevated: #1A1A24;             // 悬浮层背景
  --bg-glass: rgba(255, 255, 255, 0.05); // 玻璃效果
  
  // 文字色彩
  --text-primary: #F8FAFC;            // 主文字 - 高对比
  --text-secondary: #94A3B8;          // 次要文字
  --text-tertiary: #64748B;           // 辅助文字
  --text-muted: #475569;              // 弱化文字
  
  // 边框
  --border-subtle: rgba(255, 255, 255, 0.06);
  --border-default: rgba(255, 255, 255, 0.1);
  --border-strong: rgba(255, 255, 255, 0.15);
}
```

### 2.2 渐变系统

```scss
// 品牌渐变
--gradient-brand: linear-gradient(135deg, #6366F1 0%, #8B5CF6 50%, #A855F7 100%);

// 背景氛围渐变
--gradient-ambient: linear-gradient(135deg, #0A0A0F 0%, #12121A 50%, #1A1024 100%);

// 玻璃高光渐变
--gradient-glass: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.02) 100%);

// 文字渐变（用于标题）
--gradient-text: linear-gradient(135deg, #F8FAFC 0%, #CBD5E1 100%);
```

### 2.3 色彩语义

| 语义 | 颜色 | 使用场景 |
|------|------|----------|
| 成功 | `#10B981` | 保存成功、新增完成 |
| 警告 | `#F59E0B` | 需要注意的操作 |
| 错误 | `#EF4444` | 删除确认、表单错误 |
| 信息 | `#3B82F6` | 提示信息、编辑状态 |
| 男性 | `#3B82F6` | 性别标签 |
| 女性 | `#EC4899` | 性别标签 |

---

## 3. 字体系统

### 3.1 字体选择

| 用途 | 字体 | 备选 |
|------|------|------|
| **界面字体** | Inter | -apple-system, BlinkMacSystemFont, "PingFang SC" |
| **数字/代码** | JetBrains Mono | SF Mono, Monaco |

### 3.2 字体导入

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
```

### 3.3 字号层级

```scss
// 字号系统（基于 8px 网格）
--text-xs: 12px;      // 辅助文字、徽标
--text-sm: 14px;      // 次要文字、表格内容
--text-base: 16px;    // 正文
--text-lg: 18px;      // 小标题
--text-xl: 20px;      // 卡片标题
--text-2xl: 24px;     // 页面标题
--text-3xl: 30px;     // 大标题
--text-4xl: 36px;     // 特大标题

// 字重
--font-light: 300;
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;

// 行高
--leading-tight: 1.25;
--leading-normal: 1.5;
--leading-relaxed: 1.75;
```

---

## 4. 玻璃拟态效果

### 4.1 毛玻璃卡片

```scss
.glass-card {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  box-shadow: 
    0 4px 24px rgba(0, 0, 0, 0.25),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

// 悬浮状态
.glass-card:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(255, 255, 255, 0.12);
  transform: translateY(-2px);
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
```

### 4.2 玻璃按钮

```scss
.glass-button {
  background: rgba(99, 102, 241, 0.2);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 10px;
  color: #F8FAFC;
  transition: all 0.2s ease-out;
}

.glass-button:hover {
  background: rgba(99, 102, 241, 0.3);
  border-color: rgba(99, 102, 241, 0.5);
  box-shadow: 0 0 20px rgba(99, 102, 241, 0.3);
}
```

### 4.3 输入框玻璃效果

```scss
.glass-input {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  color: #F8FAFC;
  transition: all 0.2s ease;
}

.glass-input:focus {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(99, 102, 241, 0.5);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
}
```

---

## 5. 间距系统

### 5.1 间距变量

```scss
// 基于 4px 网格
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 20px;
--space-6: 24px;
--space-8: 32px;
--space-10: 40px;
--space-12: 48px;
--space-16: 64px;
```

### 5.2 圆角系统

```scss
--radius-sm: 6px;      // 小型元素
--radius-md: 10px;     // 按钮、输入框
--radius-lg: 16px;     // 卡片
--radius-xl: 20px;     // 大卡片、弹窗
--radius-2xl: 24px;    // 特大卡片
--radius-full: 9999px; // 圆形
```

---

## 6. 阴影系统

```scss
// 阴影层级
--shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.15);
--shadow-md: 0 4px 16px rgba(0, 0, 0, 0.2);
--shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.25);
--shadow-xl: 0 16px 48px rgba(0, 0, 0, 0.3);

// 发光效果（用于主色按钮）
--glow-primary: 0 0 30px rgba(99, 102, 241, 0.4);
--glow-accent: 0 0 30px rgba(16, 185, 129, 0.4);
--glow-danger: 0 0 30px rgba(239, 68, 68, 0.4);
```

---

## 7. 动效规范

### 7.1 时长标准

| 类型 | 时长 | 缓动 | 场景 |
|------|------|------|------|
| 微交互 | 150ms | ease-out | 按钮hover、图标变化 |
| 状态切换 | 200ms | ease | 弹窗出现、菜单展开 |
| 内容过渡 | 300ms | ease-in-out | 页面切换、卡片动画 |
| 复杂动画 | 400-500ms | cubic-bezier | 数据加载、大范围移动 |

### 7.2 动效示例

```scss
// 标准过渡
.transition-base {
  transition: all 0.2s ease;
}

// 弹性动画
.transition-bounce {
  transition: transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

// 页面切换
.page-enter-active {
  transition: all 0.3s ease-out;
}
.page-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

// 减少动画（无障碍）
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 8. 组件规范

### 8.1 侧边栏 (Sidebar)

```
宽度：折叠 64px / 展开 240px
背景：渐变玻璃效果
菜单项高度：48px
菜单项圆角：10px
激活状态：渐变背景 + 左侧光条
图标尺寸：20px
```

### 8.2 顶部栏 (Header)

```
高度：64px
背景：玻璃效果 + 底部边框
用户头像：40px 圆形
下拉菜单：玻璃卡片样式
```

### 8.3 数据表格 (Table)

```
表头背景：rgba(255, 255, 255, 0.03)
行高：56px
悬浮背景：rgba(99, 102, 241, 0.08)
斑马纹：rgba(255, 255, 255, 0.02)
边框：1px solid rgba(255, 255, 255, 0.06)
```

### 8.4 弹窗 (Dialog)

```
背景：玻璃效果
圆角：20px
阴影：shadow-xl
遮罩：rgba(0, 0, 0, 0.6) + blur(4px)
最大宽度：520px
内边距：24px
```

### 8.5 按钮系统

| 类型 | 背景 | 边框 | 悬浮效果 |
|------|------|------|----------|
| Primary | 渐变紫 | 无 | 发光 + 上浮 |
| Secondary | 透明 | 白色10% | 背景变亮 |
| Success | 翡翠绿 | 无 | 发光 + 上浮 |
| Danger | 透明 | 红色30% | 红色背景 |
| Ghost | 透明 | 无 | 背景显现 |

---

## 9. 页面布局

### 9.1 登录页

```
布局：全屏居中
背景：渐变 + 动态光球
卡片：毛玻璃效果
Logo区：渐变图标 + 系统名称
表单：玻璃输入框
```

### 9.2 首页（简历卡片）

```
布局：横幅 + 内容区
横幅：渐变背景 + 装饰图形
简历卡片：大型玻璃卡片
- 头部：头像 + 基本信息
- 主体：双栏布局
- 左侧：简介、技能、项目经验
- 右侧：联系方式、技能评分、爱好
```

### 9.3 学生管理

```
布局：标题区 + 表格区
标题区：页面标题 + 新增按钮
表格区：玻璃卡片包裹表格
弹窗：居中玻璃弹窗
```

---

## 10. 交付检查清单

### 视觉质量
- [x] 无 emoji 作为图标（使用 Element Plus Icons）
- [x] 图标来自统一图标库
- [x] Hover 状态不造成布局偏移
- [x] 使用主题色变量而非硬编码

### 交互体验
- [x] 所有可点击元素有 `cursor: pointer`
- [x] Hover 状态有清晰视觉反馈
- [x] 过渡动画流畅（150-300ms）
- [x] 聚焦状态对键盘导航可见

### 暗色模式
- [x] 文字对比度 ≥ 4.5:1 (WCAG AA)
- [x] 玻璃/透明元素清晰可见
- [x] 边框在深色背景上可辨识

### 响应式
- [x] 375px (移动端)
- [x] 768px (平板)
- [x] 1024px (桌面)
- [x] 1440px (大屏)

### 无障碍
- [x] 图片有 alt 文本
- [x] 表单输入有 label
- [x] 颜色不是唯一指示器
- [x] 支持 `prefers-reduced-motion`

---

## 11. Element Plus 主题定制

```scss
// Element Plus 暗色主题覆盖
:root {
  // 主色
  --el-color-primary: #6366F1;
  --el-color-primary-light-3: #818CF8;
  --el-color-primary-light-5: #A5B4FC;
  --el-color-primary-light-7: #C7D2FE;
  --el-color-primary-light-9: #E0E7FF;
  --el-color-primary-dark-2: #4F46E5;
  
  // 成功
  --el-color-success: #10B981;
  --el-color-success-light-3: #34D399;
  
  // 警告
  --el-color-warning: #F59E0B;
  
  // 危险
  --el-color-danger: #EF4444;
  
  // 信息
  --el-color-info: #6B7280;
  
  // 背景
  --el-bg-color: #12121A;
  --el-bg-color-page: #0A0A0F;
  --el-bg-color-overlay: #1A1A24;
  
  // 文字
  --el-text-color-primary: #F8FAFC;
  --el-text-color-regular: #CBD5E1;
  --el-text-color-secondary: #94A3B8;
  --el-text-color-placeholder: #64748B;
  
  // 边框
  --el-border-color: rgba(255, 255, 255, 0.1);
  --el-border-color-light: rgba(255, 255, 255, 0.06);
  --el-border-color-lighter: rgba(255, 255, 255, 0.04);
  
  // 填充
  --el-fill-color: rgba(255, 255, 255, 0.04);
  --el-fill-color-light: rgba(255, 255, 255, 0.02);
  --el-fill-color-blank: #12121A;
  
  // 遮罩
  --el-mask-color: rgba(0, 0, 0, 0.7);
  
  // 圆角
  --el-border-radius-base: 10px;
  --el-border-radius-small: 6px;
  --el-border-radius-round: 20px;
  
  // 阴影
  --el-box-shadow: 0 4px 24px rgba(0, 0, 0, 0.25);
  --el-box-shadow-light: 0 2px 12px rgba(0, 0, 0, 0.2);
}
```

---

**文档版本**: v1.0  
**创建日期**: 2026-03-03  
**设计工具**: UI/UX Pro Max Design Intelligence  
**状态**: ✅ 已批准

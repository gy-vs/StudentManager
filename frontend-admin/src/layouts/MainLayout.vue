<template>
  <div class="main-layout">
    <!-- 侧边栏 -->
    <aside class="sidebar" :class="{ collapsed: isCollapse }">
      <!-- Logo -->
      <div class="sidebar-header">
        <div class="logo">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <transition name="fade">
          <span v-show="!isCollapse" class="logo-text">学生管理系统</span>
        </transition>
      </div>
      
      <!-- 导航菜单 -->
      <nav class="sidebar-nav">
        <router-link 
          v-for="item in menuItems" 
          :key="item.path"
          :to="item.path"
          class="nav-item"
          :class="{ active: isActive(item.path) }"
        >
          <span class="nav-icon">
            <component :is="item.icon" />
          </span>
          <transition name="fade">
            <span v-show="!isCollapse" class="nav-label">{{ item.label }}</span>
          </transition>
          <span v-if="isActive(item.path)" class="active-indicator"></span>
        </router-link>
      </nav>
      
      <!-- 折叠按钮 -->
      <button class="collapse-btn" @click="isCollapse = !isCollapse">
        <el-icon :size="18">
          <Fold v-if="!isCollapse" />
          <Expand v-else />
        </el-icon>
      </button>
    </aside>
    
    <!-- 主内容区 -->
    <div class="main-container">
      <!-- 顶部栏 -->
      <header class="header">
        <div class="header-left">
          <div class="breadcrumb">
            <span class="breadcrumb-item">
              <el-icon><HomeFilled /></el-icon>
              <span>首页</span>
            </span>
            <template v-if="currentRoute !== '首页'">
              <span class="breadcrumb-separator">/</span>
              <span class="breadcrumb-item current">{{ currentRoute }}</span>
            </template>
          </div>
        </div>
        
        <div class="header-right">
          <el-dropdown trigger="click" @command="handleCommand">
            <div class="user-dropdown">
              <div class="user-avatar">
                <span>{{ username.charAt(0).toUpperCase() }}</span>
              </div>
              <span class="user-name">{{ username }}</span>
              <el-icon class="dropdown-arrow"><ArrowDown /></el-icon>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="logout">
                  <el-icon><SwitchButton /></el-icon>
                  退出登录
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </header>
      
      <!-- 内容区 -->
      <main class="main-content">
        <router-view v-slot="{ Component }">
          <transition name="slide-up" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, markRaw } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessageBox, ElMessage } from 'element-plus'
import {
  HomeFilled,
  User,
  Fold,
  Expand,
  ArrowDown,
  SwitchButton
} from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

const isCollapse = ref(false)
const username = ref(localStorage.getItem('username') || 'admin')

const menuItems = [
  { path: '/home', label: '首页', icon: markRaw(HomeFilled) },
  { path: '/students', label: '学生管理', icon: markRaw(User) }
]

const isActive = (path) => route.path === path

const currentRoute = computed(() => {
  const item = menuItems.find(m => m.path === route.path)
  return item?.label || ''
})

const handleCommand = (command) => {
  if (command === 'logout') {
    ElMessageBox.confirm('确定要退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      localStorage.removeItem('isLoggedIn')
      localStorage.removeItem('username')
      localStorage.removeItem('token')
      ElMessage.success('已退出登录')
      router.push('/login')
    }).catch(() => {})
  }
}
</script>

<style lang="scss" scoped>
.main-layout {
  display: flex;
  min-height: 100vh;
  background: var(--bg-base);
}

// 侧边栏
.sidebar {
  width: var(--sidebar-width);
  min-height: 100vh;
  background: var(--bg-surface);
  border-right: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  z-index: 100;
  transition: width 0.3s ease;
  
  &.collapsed {
    width: var(--sidebar-collapsed);
  }
}

// Logo 区域
.sidebar-header {
  height: 72px;
  display: flex;
  align-items: center;
  padding: 0 20px;
  gap: 14px;
  border-bottom: 1px solid var(--border-subtle);
  
  .logo {
    width: 40px;
    height: 40px;
    min-width: 40px;
    background: var(--gradient-brand);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
    
    svg {
      width: 22px;
      height: 22px;
      color: #fff;
    }
  }
  
  .logo-text {
    font-size: 16px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
  }
}

// 导航菜单
.sidebar-nav {
  flex: 1;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.nav-item {
  display: flex;
  align-items: center;
  padding: 14px 16px;
  gap: 14px;
  border-radius: 12px;
  color: var(--text-secondary);
  text-decoration: none;
  position: relative;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.04);
    color: var(--text-primary);
  }
  
  &.active {
    background: rgba(99, 102, 241, 0.12);
    color: var(--color-primary-light);
    
    .nav-icon {
      color: var(--color-primary-light);
    }
  }
  
  .nav-icon {
    font-size: 20px;
    min-width: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.2s ease;
  }
  
  .nav-label {
    font-size: 14px;
    font-weight: 500;
    white-space: nowrap;
  }
  
  .active-indicator {
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 3px;
    height: 24px;
    background: var(--gradient-brand);
    border-radius: 0 3px 3px 0;
  }
}

// 折叠按钮
.collapse-btn {
  margin: 12px;
  height: 44px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border-subtle);
  border-radius: 10px;
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.06);
    color: var(--text-primary);
    border-color: var(--border-default);
  }
}

// 主容器
.main-container {
  flex: 1;
  margin-left: var(--sidebar-width);
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  transition: margin-left 0.3s ease;
  
  .sidebar.collapsed + & {
    margin-left: var(--sidebar-collapsed);
  }
}

.sidebar.collapsed ~ .main-container {
  margin-left: var(--sidebar-collapsed);
}

// 顶部栏
.header {
  height: var(--header-height);
  background: rgba(18, 18, 26, 0.8);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-subtle);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  position: sticky;
  top: 0;
  z-index: 50;
}

.header-left {
  .breadcrumb {
    display: flex;
    align-items: center;
    gap: 8px;
    
    .breadcrumb-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 14px;
      color: var(--text-tertiary);
      
      &.current {
        color: var(--text-primary);
        font-weight: 500;
      }
      
      .el-icon {
        font-size: 16px;
      }
    }
    
    .breadcrumb-separator {
      color: var(--text-muted);
    }
  }
}

.header-right {
  .user-dropdown {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 12px;
    border-radius: 10px;
    cursor: pointer;
    transition: background 0.2s ease;
    
    &:hover {
      background: rgba(255, 255, 255, 0.04);
    }
    
    .user-avatar {
      width: 36px;
      height: 36px;
      background: var(--gradient-brand);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: 600;
      color: #fff;
    }
    
    .user-name {
      font-size: 14px;
      color: var(--text-primary);
      font-weight: 500;
    }
    
    .dropdown-arrow {
      font-size: 12px;
      color: var(--text-tertiary);
      transition: transform 0.2s ease;
    }
  }
}

// 内容区
.main-content {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
}

// 过渡动画
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease;
}

.slide-up-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.slide-up-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>

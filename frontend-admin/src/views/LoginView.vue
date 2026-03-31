<template>
  <div class="login-container">
    <!-- 动态背景 -->
    <div class="login-background">
      <!-- 渐变光球 -->
      <div class="gradient-orb orb-1"></div>
      <div class="gradient-orb orb-2"></div>
      <div class="gradient-orb orb-3"></div>
      
      <!-- 浮动几何图形 -->
      <div class="floating-shapes">
        <div class="shape shape-1">
          <svg viewBox="0 0 100 100" fill="none">
            <polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" stroke="currentColor" stroke-width="1"/>
          </svg>
        </div>
        <div class="shape shape-2">
          <svg viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="45" stroke="currentColor" stroke-width="1"/>
          </svg>
        </div>
        <div class="shape shape-3">
          <svg viewBox="0 0 100 100" fill="none">
            <rect x="10" y="10" width="80" height="80" rx="8" stroke="currentColor" stroke-width="1"/>
          </svg>
        </div>
        <div class="shape shape-4">
          <svg viewBox="0 0 100 100" fill="none">
            <polygon points="50,10 90,90 10,90" stroke="currentColor" stroke-width="1"/>
          </svg>
        </div>
        <div class="shape shape-5">
          <svg viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="45" stroke="currentColor" stroke-width="1" stroke-dasharray="8 4"/>
          </svg>
        </div>
      </div>
      
      <!-- 光线条纹 -->
      <div class="light-beams">
        <div class="beam beam-1"></div>
        <div class="beam beam-2"></div>
        <div class="beam beam-3"></div>
      </div>
      
      <!-- 星星粒子 -->
      <div class="stars">
        <div class="star" v-for="n in 20" :key="n" :style="getStarStyle(n)"></div>
      </div>
      
      <!-- 网格叠加 -->
      <div class="grid-overlay"></div>
    </div>
    
    <!-- 登录卡片 -->
    <div class="login-card">
      <!-- Logo 区域 -->
      <div class="login-header">
        <div class="logo-wrapper">
          <div class="logo">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
        <h1 class="title">学生管理系统</h1>
        <p class="subtitle">Student Management System</p>
      </div>
      
      <!-- 登录表单 -->
      <el-form
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        class="login-form"
        @keyup.enter="handleLogin"
      >
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入账号"
            size="large"
          >
            <template #prefix>
              <el-icon><User /></el-icon>
            </template>
          </el-input>
        </el-form-item>
        
        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            show-password
          >
            <template #prefix>
              <el-icon><Lock /></el-icon>
            </template>
          </el-input>
        </el-form-item>
        
        <el-form-item>
          <button
            type="button"
            class="login-btn"
            :class="{ loading: loading }"
            :disabled="loading"
            @click="handleLogin"
          >
            <span v-if="!loading">登 录</span>
            <span v-else class="loading-text">
              <svg class="spinner" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" fill="none" stroke-dasharray="30 70"/>
              </svg>
              登录中...
            </span>
          </button>
        </el-form-item>
      </el-form>
    </div>
    
    <!-- 版权信息 -->
    <div class="copyright">
      <p>© 2026 Student Management System</p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'
import { authApi } from '@/api'

const router = useRouter()

const getStarStyle = (n) => {
  const random = (min, max) => Math.random() * (max - min) + min
  return {
    left: `${random(5, 95)}%`,
    top: `${random(5, 95)}%`,
    width: `${random(2, 4)}px`,
    height: `${random(2, 4)}px`,
    animationDelay: `${random(0, 5)}s`,
    animationDuration: `${random(2, 4)}s`
  }
}
const loginFormRef = ref()
const loading = ref(false)

const loginForm = reactive({
  username: '',
  password: ''
})

const loginRules = {
  username: [
    { required: true, message: '请输入账号', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ]
}

const handleLogin = async () => {
  if (!loginFormRef.value) return
  
  await loginFormRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      
      try {
        const res = await authApi.login({
          username: loginForm.username,
          password: loginForm.password
        })
        
        if (res.code === 200) {
          localStorage.setItem('token', res.data.token)
          localStorage.setItem('isLoggedIn', 'true')
          localStorage.setItem('username', res.data.user.username)
          ElMessage.success('登录成功！')
          router.push('/home')
        }
      } catch (error) {
        ElMessage.error(error.message || '登录失败，请重试')
      } finally {
        loading.value = false
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: var(--bg-base);
  position: relative;
  overflow: hidden;
  padding: 20px;
}

// 动态背景
.login-background {
  position: absolute;
  inset: 0;
  overflow: hidden;
  
  .gradient-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.5;
  }
  
  .orb-1 {
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(99, 102, 241, 0.4) 0%, transparent 70%);
    top: -200px;
    left: -200px;
    animation: float 15s ease-in-out infinite;
  }
  
  .orb-2 {
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, rgba(139, 92, 246, 0.35) 0%, transparent 70%);
    bottom: -150px;
    right: -150px;
    animation: float 12s ease-in-out infinite reverse;
  }
  
  .orb-3 {
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, transparent 70%);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    animation: pulse 8s ease-in-out infinite;
  }
  
  .grid-overlay {
    position: absolute;
    inset: 0;
    background-image: 
      linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
    background-size: 60px 60px;
  }
  
  // 浮动几何图形
  .floating-shapes {
    position: absolute;
    inset: 0;
    pointer-events: none;
    
    .shape {
      position: absolute;
      color: rgba(99, 102, 241, 0.15);
      
      svg {
        width: 100%;
        height: 100%;
      }
    }
    
    .shape-1 {
      width: 120px;
      height: 120px;
      top: 10%;
      right: 15%;
      animation: floatRotate 20s ease-in-out infinite;
    }
    
    .shape-2 {
      width: 80px;
      height: 80px;
      bottom: 20%;
      left: 10%;
      color: rgba(168, 85, 247, 0.12);
      animation: floatRotate 15s ease-in-out infinite reverse;
    }
    
    .shape-3 {
      width: 60px;
      height: 60px;
      top: 60%;
      right: 8%;
      color: rgba(139, 92, 246, 0.1);
      animation: floatRotate 18s ease-in-out infinite;
      animation-delay: -5s;
    }
    
    .shape-4 {
      width: 50px;
      height: 50px;
      top: 25%;
      left: 8%;
      color: rgba(99, 102, 241, 0.12);
      animation: floatRotate 22s ease-in-out infinite reverse;
      animation-delay: -3s;
    }
    
    .shape-5 {
      width: 100px;
      height: 100px;
      bottom: 15%;
      right: 25%;
      color: rgba(168, 85, 247, 0.1);
      animation: floatRotate 25s ease-in-out infinite;
      animation-delay: -8s;
    }
  }
  
  // 光线条纹
  .light-beams {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
    
    .beam {
      position: absolute;
      background: linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.08), transparent);
      transform-origin: center;
    }
    
    .beam-1 {
      width: 200%;
      height: 2px;
      top: 30%;
      left: -50%;
      transform: rotate(-35deg);
      animation: beamMove 8s ease-in-out infinite;
    }
    
    .beam-2 {
      width: 180%;
      height: 1px;
      top: 60%;
      left: -40%;
      transform: rotate(-25deg);
      background: linear-gradient(90deg, transparent, rgba(168, 85, 247, 0.06), transparent);
      animation: beamMove 10s ease-in-out infinite;
      animation-delay: -3s;
    }
    
    .beam-3 {
      width: 150%;
      height: 1px;
      bottom: 25%;
      right: -25%;
      transform: rotate(15deg);
      background: linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.05), transparent);
      animation: beamMove 12s ease-in-out infinite reverse;
    }
  }
  
  // 星星粒子
  .stars {
    position: absolute;
    inset: 0;
    pointer-events: none;
    
    .star {
      position: absolute;
      background: rgba(255, 255, 255, 0.6);
      border-radius: 50%;
      animation: twinkle 3s ease-in-out infinite;
    }
  }
}

@keyframes float {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(30px, -30px); }
}

@keyframes pulse {
  0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.3; }
  50% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.5; }
}

@keyframes floatRotate {
  0%, 100% { 
    transform: translate(0, 0) rotate(0deg); 
    opacity: 0.6;
  }
  25% { 
    transform: translate(15px, -20px) rotate(90deg); 
    opacity: 0.8;
  }
  50% { 
    transform: translate(0, -35px) rotate(180deg); 
    opacity: 0.6;
  }
  75% { 
    transform: translate(-15px, -15px) rotate(270deg); 
    opacity: 0.8;
  }
}

@keyframes beamMove {
  0%, 100% { 
    opacity: 0.3;
    transform: translateX(-10%) rotate(-35deg);
  }
  50% { 
    opacity: 0.6;
    transform: translateX(10%) rotate(-35deg);
  }
}

@keyframes twinkle {
  0%, 100% { 
    opacity: 0.2;
    transform: scale(0.8);
  }
  50% { 
    opacity: 1;
    transform: scale(1.2);
  }
}

// 登录卡片
.login-card {
  width: 100%;
  max-width: 420px;
  padding: 48px 40px;
  background: rgba(18, 18, 26, 0.8);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  box-shadow: 
    0 24px 48px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  position: relative;
  z-index: 1;
}

// Logo 区域
.login-header {
  text-align: center;
  margin-bottom: 40px;
  
  .logo-wrapper {
    display: inline-block;
    margin-bottom: 20px;
  }
  
  .logo {
    width: 72px;
    height: 72px;
    background: var(--gradient-brand);
    border-radius: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 
      0 12px 24px rgba(99, 102, 241, 0.35),
      inset 0 1px 0 rgba(255, 255, 255, 0.2);
    
    svg {
      width: 36px;
      height: 36px;
      color: #fff;
    }
  }
  
  .title {
    font-size: 28px;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 8px;
    letter-spacing: -0.5px;
  }
  
  .subtitle {
    font-size: 14px;
    color: var(--text-tertiary);
    letter-spacing: 1px;
    text-transform: uppercase;
  }
}

// 登录表单
.login-form {
  :deep(.el-form-item) {
    margin-bottom: 24px;
  }
  
  :deep(.el-input) {
    --el-input-bg-color: rgba(255, 255, 255, 0.03);
    
    .el-input__wrapper {
      padding: 4px 16px;
      height: 52px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 14px;
      box-shadow: none;
      transition: all 0.25s ease;
      
      &:hover {
        border-color: rgba(255, 255, 255, 0.15);
      }
      
      &.is-focus {
        background: rgba(255, 255, 255, 0.05);
        border-color: var(--color-primary);
        box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.15);
      }
    }
    
    .el-input__prefix {
      color: var(--text-tertiary);
      font-size: 18px;
    }
    
    .el-input__inner {
      color: var(--text-primary);
      font-size: 15px;
      
      &::placeholder {
        color: var(--text-tertiary);
      }
    }
  }
}

// 登录按钮
.login-btn {
  width: 100%;
  height: 52px;
  background: var(--gradient-brand);
  border: none;
  border-radius: 14px;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 8px 24px rgba(99, 102, 241, 0.35);
  
  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 12px 32px rgba(99, 102, 241, 0.45);
  }
  
  &:active:not(:disabled) {
    transform: translateY(0);
  }
  
  &:disabled {
    cursor: not-allowed;
    opacity: 0.8;
  }
  
  &.loading {
    background: rgba(99, 102, 241, 0.6);
  }
  
  .loading-text {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
  
  .spinner {
    width: 20px;
    height: 20px;
    animation: spin 1s linear infinite;
  }
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

// 版权信息
.copyright {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  
  p {
    font-size: 12px;
    color: var(--text-muted);
  }
}

// 响应式
@media (max-width: 480px) {
  .login-card {
    padding: 36px 24px;
  }
  
  .login-header {
    .title {
      font-size: 24px;
    }
  }
}
</style>

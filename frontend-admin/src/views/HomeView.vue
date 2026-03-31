<template>
  <div class="home-container">
    <!-- 欢迎横幅 -->
    <div class="welcome-banner">
      <div class="banner-bg">
        <div class="gradient-blur blur-1"></div>
        <div class="gradient-blur blur-2"></div>
      </div>
      <div class="banner-content">
        <h1>欢迎使用学生管理系统</h1>
        <p>高效管理，智慧校园，开启数字化教育新时代</p>
      </div>
    </div>
    
    <!-- 开发者简历 -->
    <div class="resume-section">
      <div class="section-header">
        <h2>
          <span class="icon-wrapper">
            <el-icon><User /></el-icon>
          </span>
          开发者信息
        </h2>
        <p>本系统开发者个人简历</p>
      </div>
      
      <div class="resume-card">
        <!-- 简历头部 -->
        <div class="resume-header">
          <div class="profile-section">
            <div class="avatar-wrapper">
              <div class="avatar">
                <span>张</span>
              </div>
              <div class="status-dot"></div>
            </div>
            
            <div class="profile-info">
              <h1 class="name">{{ developer.name }}</h1>
              <p class="title">全栈开发工程师 / 在校学生</p>
              <div class="tags">
                <span class="tag primary">
                  <el-icon><Promotion /></el-icon>
                  {{ developer.studentId }}
                </span>
                <span class="tag success">
                  <el-icon><OfficeBuilding /></el-icon>
                  {{ developer.className }}
                </span>
              </div>
            </div>
          </div>
          
          <div class="quick-stats">
            <div class="stat-item">
              <span class="stat-value">{{ developer.projects.length }}</span>
              <span class="stat-label">项目经验</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">{{ developer.skills.length }}</span>
              <span class="stat-label">技术栈</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">90%</span>
              <span class="stat-label">综合评分</span>
            </div>
          </div>
        </div>
        
        <!-- 简历内容 -->
        <div class="resume-body">
          <div class="resume-grid">
            <!-- 左栏 -->
            <div class="resume-main">
              <!-- 个人简介 -->
              <div class="info-block">
                <h3 class="block-title">
                  <el-icon><Document /></el-icon>
                  个人简介
                </h3>
                <p class="description">{{ developer.description }}</p>
              </div>
              
              <!-- 技术技能 -->
              <div class="info-block">
                <h3 class="block-title">
                  <el-icon><Cpu /></el-icon>
                  技术技能
                </h3>
                <div class="skills-cloud">
                  <span 
                    v-for="(skill, index) in developer.skills" 
                    :key="skill"
                    class="skill-tag"
                    :style="{ animationDelay: `${index * 0.05}s` }"
                  >
                    {{ skill }}
                  </span>
                </div>
              </div>
              
              <!-- 项目经验 -->
              <div class="info-block">
                <h3 class="block-title">
                  <el-icon><Folder /></el-icon>
                  项目经验
                </h3>
                <div class="timeline">
                  <div 
                    v-for="project in developer.projects" 
                    :key="project.name"
                    class="timeline-item"
                  >
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                      <div class="timeline-header">
                        <h4>{{ project.name }}</h4>
                        <span class="timeline-date">{{ project.time }}</span>
                      </div>
                      <p>{{ project.desc }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- 右栏 -->
            <div class="resume-aside">
              <!-- 联系方式 -->
              <div class="info-block">
                <h3 class="block-title">
                  <el-icon><ChatLineRound /></el-icon>
                  联系方式
                </h3>
                <div class="contact-list">
                  <div class="contact-item">
                    <div class="contact-icon">
                      <el-icon><Message /></el-icon>
                    </div>
                    <div class="contact-info">
                      <span class="contact-label">邮箱</span>
                      <span class="contact-value">{{ developer.email }}</span>
                    </div>
                  </div>
                  <div class="contact-item">
                    <div class="contact-icon">
                      <el-icon><Phone /></el-icon>
                    </div>
                    <div class="contact-info">
                      <span class="contact-label">电话</span>
                      <span class="contact-value">{{ developer.phone }}</span>
                    </div>
                  </div>
                  <div class="contact-item">
                    <div class="contact-icon">
                      <el-icon><Location /></el-icon>
                    </div>
                    <div class="contact-info">
                      <span class="contact-label">地址</span>
                      <span class="contact-value">{{ developer.location }}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- 技能评分 -->
              <div class="info-block">
                <h3 class="block-title">
                  <el-icon><TrendCharts /></el-icon>
                  能力评估
                </h3>
                <div class="skill-rates">
                  <div 
                    v-for="rate in developer.skillRates" 
                    :key="rate.name"
                    class="rate-item"
                  >
                    <div class="rate-header">
                      <span class="rate-name">{{ rate.name }}</span>
                      <span class="rate-value">{{ rate.value }}%</span>
                    </div>
                    <div class="rate-bar">
                      <div 
                        class="rate-progress"
                        :style="{ width: `${rate.value}%` }"
                        :class="getProgressClass(rate.value)"
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- 兴趣爱好 -->
              <div class="info-block">
                <h3 class="block-title">
                  <el-icon><Star /></el-icon>
                  兴趣爱好
                </h3>
                <div class="hobbies">
                  <span 
                    v-for="hobby in developer.hobbies" 
                    :key="hobby"
                    class="hobby-tag"
                  >
                    {{ hobby }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import {
  User,
  Document,
  Promotion,
  OfficeBuilding,
  Cpu,
  Folder,
  ChatLineRound,
  Message,
  Phone,
  Location,
  TrendCharts,
  Star
} from '@element-plus/icons-vue'

const developer = reactive({
  name: '张龙康',
  studentId: '2024001',
  className: '软件工程2401班',
  description: '热爱编程，专注于 Web 全栈开发。具有扎实的计算机基础知识和良好的编程习惯，善于学习新技术，追求代码质量和用户体验。在校期间积极参与各类编程比赛和项目实践，具有较强的团队协作能力和问题解决能力。致力于用技术创造价值，为用户带来优质的产品体验。',
  email: 'developer@example.com',
  phone: '138-xxxx-xxxx',
  location: '中国·某市',
  skills: ['Vue.js', 'React', 'Node.js', 'Python', 'MySQL', 'Docker', 'Git', 'TypeScript', 'Tailwind CSS', 'Element Plus'],
  skillRates: [
    { name: '前端开发', value: 90 },
    { name: '后端开发', value: 75 },
    { name: '数据库设计', value: 80 },
    { name: '算法基础', value: 70 }
  ],
  projects: [
    { name: '学生管理系统', desc: '基于 Vue3 + Element Plus 的全栈管理系统', time: '2024.03' },
    { name: '在线考试平台', desc: '支持自动批改的在线考试系统', time: '2024.01' },
    { name: '个人技术博客', desc: '基于 Next.js 的静态博客网站', time: '2023.10' }
  ],
  hobbies: ['编程', '阅读', '音乐', '跑步', '摄影']
})

const getProgressClass = (value) => {
  if (value >= 80) return 'high'
  if (value >= 60) return 'medium'
  return 'low'
}
</script>

<style lang="scss" scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
}

// 欢迎横幅
.welcome-banner {
  position: relative;
  border-radius: 20px;
  padding: 48px 40px;
  margin-bottom: 32px;
  overflow: hidden;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  
  .banner-bg {
    position: absolute;
    inset: 0;
    overflow: hidden;
    
    .gradient-blur {
      position: absolute;
      border-radius: 50%;
      filter: blur(60px);
    }
    
    .blur-1 {
      width: 400px;
      height: 400px;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, transparent 70%);
      top: -150px;
      left: -100px;
    }
    
    .blur-2 {
      width: 300px;
      height: 300px;
      background: radial-gradient(circle, rgba(168, 85, 247, 0.25) 0%, transparent 70%);
      bottom: -100px;
      right: -50px;
    }
  }
  
  .banner-content {
    position: relative;
    z-index: 1;
    
    h1 {
      font-size: 32px;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 12px;
      letter-spacing: -0.5px;
    }
    
    p {
      font-size: 16px;
      color: var(--text-secondary);
    }
  }
  
}

// 简历区域
.resume-section {
  .section-header {
    margin-bottom: 24px;
    
    h2 {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 22px;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 8px;
      
      .icon-wrapper {
        width: 36px;
        height: 36px;
        background: rgba(99, 102, 241, 0.15);
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--color-primary-light);
      }
    }
    
    p {
      font-size: 14px;
      color: var(--text-tertiary);
      margin-left: 48px;
    }
  }
}

// 简历卡片
.resume-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: 20px;
  overflow: hidden;
}

// 简历头部
.resume-header {
  padding: 40px;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, rgba(168, 85, 247, 0.05) 100%);
  border-bottom: 1px solid var(--border-subtle);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 40px;
  
  .profile-section {
    display: flex;
    gap: 24px;
    align-items: center;
  }
  
  .avatar-wrapper {
    position: relative;
    
    .avatar {
      width: 100px;
      height: 100px;
      background: var(--gradient-brand);
      border-radius: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 36px;
      font-weight: 700;
      color: #fff;
      box-shadow: 0 12px 32px rgba(99, 102, 241, 0.35);
    }
    
    .status-dot {
      position: absolute;
      bottom: 4px;
      right: 4px;
      width: 20px;
      height: 20px;
      background: var(--color-success);
      border: 3px solid var(--bg-surface);
      border-radius: 50%;
      box-shadow: 0 0 12px rgba(16, 185, 129, 0.5);
    }
  }
  
  .profile-info {
    .name {
      font-size: 32px;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 6px;
      letter-spacing: -0.5px;
    }
    
    .title {
      font-size: 15px;
      color: var(--text-secondary);
      margin-bottom: 16px;
    }
    
    .tags {
      display: flex;
      gap: 12px;
      
      .tag {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 8px 14px;
        border-radius: 10px;
        font-size: 13px;
        font-weight: 500;
        
        &.primary {
          background: rgba(99, 102, 241, 0.15);
          color: var(--color-primary-light);
        }
        
        &.success {
          background: rgba(16, 185, 129, 0.15);
          color: var(--color-accent-light);
        }
      }
    }
  }
  
  .quick-stats {
    display: flex;
    gap: 32px;
    
    .stat-item {
      text-align: center;
      
      .stat-value {
        display: block;
        font-size: 28px;
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: 4px;
      }
      
      .stat-label {
        font-size: 13px;
        color: var(--text-tertiary);
      }
    }
  }
}

// 简历内容
.resume-body {
  padding: 32px 40px;
}

.resume-grid {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 32px;
}

// 信息块
.info-block {
  margin-bottom: 32px;
  
  &:last-child {
    margin-bottom: 0;
  }
  
  .block-title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 16px;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--border-subtle);
    
    .el-icon {
      color: var(--color-primary-light);
    }
  }
  
  .description {
    font-size: 14px;
    line-height: 1.8;
    color: var(--text-secondary);
    text-align: justify;
  }
}

// 技能云
.skills-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  
  .skill-tag {
    padding: 8px 16px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid var(--border-default);
    border-radius: 8px;
    font-size: 13px;
    color: var(--text-primary);
    transition: all 0.2s ease;
    animation: fadeInUp 0.4s ease forwards;
    opacity: 0;
    
    &:hover {
      background: rgba(99, 102, 241, 0.1);
      border-color: rgba(99, 102, 241, 0.3);
      color: var(--color-primary-light);
      transform: translateY(-2px);
    }
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

// 时间轴
.timeline {
  position: relative;
  padding-left: 24px;
  
  &::before {
    content: '';
    position: absolute;
    left: 6px;
    top: 8px;
    bottom: 8px;
    width: 2px;
    background: linear-gradient(to bottom, var(--color-primary), transparent);
    border-radius: 1px;
  }
  
  .timeline-item {
    position: relative;
    padding-bottom: 24px;
    
    &:last-child {
      padding-bottom: 0;
    }
    
    .timeline-dot {
      position: absolute;
      left: -21px;
      top: 6px;
      width: 10px;
      height: 10px;
      background: var(--color-primary);
      border-radius: 50%;
      box-shadow: 0 0 12px rgba(99, 102, 241, 0.5);
    }
    
    .timeline-content {
      .timeline-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 8px;
        
        h4 {
          font-size: 15px;
          font-weight: 600;
          color: var(--text-primary);
        }
        
        .timeline-date {
          font-size: 12px;
          color: var(--text-tertiary);
          padding: 4px 10px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 6px;
        }
      }
      
      p {
        font-size: 13px;
        color: var(--text-secondary);
      }
    }
  }
}

// 联系方式
.contact-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  
  .contact-item {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 16px;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid var(--border-subtle);
    border-radius: 12px;
    transition: all 0.2s ease;
    
    &:hover {
      background: rgba(255, 255, 255, 0.04);
      border-color: var(--border-default);
    }
    
    .contact-icon {
      width: 40px;
      height: 40px;
      background: rgba(99, 102, 241, 0.1);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--color-primary-light);
      font-size: 18px;
    }
    
    .contact-info {
      display: flex;
      flex-direction: column;
      gap: 2px;
      
      .contact-label {
        font-size: 12px;
        color: var(--text-tertiary);
      }
      
      .contact-value {
        font-size: 14px;
        color: var(--text-primary);
      }
    }
  }
}

// 技能评分
.skill-rates {
  display: flex;
  flex-direction: column;
  gap: 16px;
  
  .rate-item {
    .rate-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
      
      .rate-name {
        font-size: 13px;
        color: var(--text-secondary);
      }
      
      .rate-value {
        font-size: 13px;
        font-weight: 600;
        color: var(--text-primary);
      }
    }
    
    .rate-bar {
      height: 6px;
      background: rgba(255, 255, 255, 0.08);
      border-radius: 3px;
      overflow: hidden;
      
      .rate-progress {
        height: 100%;
        border-radius: 3px;
        transition: width 0.6s ease;
        
        &.high {
          background: linear-gradient(90deg, var(--color-success), var(--color-accent-light));
        }
        
        &.medium {
          background: linear-gradient(90deg, var(--color-primary), var(--color-primary-light));
        }
        
        &.low {
          background: linear-gradient(90deg, var(--color-warning), #FBBF24);
        }
      }
    }
  }
}

// 兴趣爱好
.hobbies {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  
  .hobby-tag {
    padding: 8px 14px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid var(--border-subtle);
    border-radius: 20px;
    font-size: 13px;
    color: var(--text-secondary);
    transition: all 0.2s ease;
    
    &:hover {
      background: rgba(255, 255, 255, 0.06);
      color: var(--text-primary);
    }
  }
}

// 响应式
@media (max-width: 1024px) {
  .resume-grid {
    grid-template-columns: 1fr;
  }
  
  .resume-header {
    flex-direction: column;
    align-items: flex-start;
    
    .quick-stats {
      width: 100%;
      justify-content: space-around;
      padding-top: 24px;
      border-top: 1px solid var(--border-subtle);
    }
  }
}

@media (max-width: 640px) {
  .welcome-banner {
    padding: 32px 24px;
    
    .banner-content h1 {
      font-size: 24px;
    }
  }
  
  .resume-header {
    padding: 24px;
    
    .profile-section {
      flex-direction: column;
      align-items: flex-start;
    }
    
    .profile-info .name {
      font-size: 24px;
    }
    
    .profile-info .tags {
      flex-wrap: wrap;
    }
  }
  
  .resume-body {
    padding: 24px;
  }
}
</style>

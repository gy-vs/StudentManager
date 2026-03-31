<template>
  <div class="student-container">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-info">
        <h1>
          <span class="icon-wrapper">
            <el-icon><User /></el-icon>
          </span>
          学生管理
        </h1>
        <p>管理所有学生信息，支持增删改查操作</p>
      </div>
      <button class="add-btn" @click="handleAdd">
        <el-icon><Plus /></el-icon>
        新增学生
      </button>
    </div>
    
    <!-- 数据表格 -->
    <div class="table-container">
      <el-table
        :data="studentList"
        style="width: 100%"
        empty-text="暂无学生数据"
        row-key="id"
        :header-cell-style="{ background: 'transparent' }"
      >
        <el-table-column prop="studentId" label="学号" width="130" />
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="gender" label="性别" width="90">
          <template #default="{ row }">
            <span class="gender-tag" :class="row.gender === '男' ? 'male' : 'female'">
              {{ row.gender }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="age" label="年龄" width="80" />
        <el-table-column prop="className" label="班级" min-width="160" />
        <el-table-column prop="phone" label="联系电话" width="150" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <div class="action-buttons">
              <button class="action-btn edit" @click="handleEdit(row)">
                <el-icon><Edit /></el-icon>
                编辑
              </button>
              <button class="action-btn delete" @click="handleDelete(row)">
                <el-icon><Delete /></el-icon>
                删除
              </button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>
    
    <!-- 新增/编辑弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="520px"
      :close-on-click-modal="false"
      destroy-on-close
      class="student-dialog"
    >
      <el-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-width="80px"
        class="student-form"
      >
        <el-form-item label="学号" prop="studentId">
          <el-input 
            v-model="formData.studentId" 
            placeholder="请输入学号"
            :disabled="isEdit"
          />
        </el-form-item>
        
        <el-form-item label="姓名" prop="name">
          <el-input v-model="formData.name" placeholder="请输入姓名" />
        </el-form-item>
        
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="formData.gender" class="gender-radio">
            <el-radio value="男">
              <span class="radio-label male">男</span>
            </el-radio>
            <el-radio value="女">
              <span class="radio-label female">女</span>
            </el-radio>
          </el-radio-group>
        </el-form-item>
        
        <el-form-item label="年龄" prop="age">
          <el-input-number 
            v-model="formData.age" 
            :min="1" 
            :max="100" 
            placeholder="请输入年龄"
            controls-position="right"
          />
        </el-form-item>
        
        <el-form-item label="班级" prop="className">
          <el-input v-model="formData.className" placeholder="请输入班级" />
        </el-form-item>
        
        <el-form-item label="联系电话" prop="phone">
          <el-input v-model="formData.phone" placeholder="请输入联系电话" />
        </el-form-item>
      </el-form>
      
      <template #footer>
        <div class="dialog-footer">
          <button class="dialog-btn cancel" @click="dialogVisible = false">
            取消
          </button>
          <button 
            class="dialog-btn confirm" 
            :class="{ loading: submitLoading }"
            :disabled="submitLoading"
            @click="handleSubmit"
          >
            <span v-if="!submitLoading">提交</span>
            <span v-else>提交中...</span>
          </button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { User, Plus, Edit, Delete } from '@element-plus/icons-vue'
import { studentApi } from '@/api'

const formRef = ref()
const dialogVisible = ref(false)
const submitLoading = ref(false)
const isEdit = ref(false)
const editingId = ref(null)
const loading = ref(false)

const dialogTitle = computed(() => isEdit.value ? '编辑学生' : '新增学生')

const studentList = ref([])

const initialFormData = {
  studentId: '',
  name: '',
  gender: '男',
  age: 18,
  className: '',
  phone: ''
}

const formData = reactive({ ...initialFormData })

const formRules = {
  studentId: [
    { required: true, message: '请输入学号', trigger: 'blur' }
  ],
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' }
  ],
  gender: [
    { required: true, message: '请选择性别', trigger: 'change' }
  ],
  age: [
    { required: true, message: '请输入年龄', trigger: 'blur' }
  ],
  className: [
    { required: true, message: '请输入班级', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' }
  ]
}

const fetchStudents = async () => {
  loading.value = true
  try {
    const res = await studentApi.getList()
    if (res.code === 200) {
      studentList.value = res.data
    }
  } catch (error) {
    ElMessage.error('获取学生列表失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchStudents()
})

const resetForm = () => {
  Object.assign(formData, initialFormData)
  formRef.value?.resetFields()
}

const handleAdd = () => {
  isEdit.value = false
  editingId.value = null
  resetForm()
  dialogVisible.value = true
}

const handleEdit = (row) => {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(formData, {
    studentId: row.studentId,
    name: row.name,
    gender: row.gender,
    age: row.age,
    className: row.className,
    phone: row.phone
  })
  dialogVisible.value = true
}

const handleSubmit = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      
      try {
        if (isEdit.value) {
          const res = await studentApi.update(editingId.value, formData)
          if (res.code === 200) {
            ElMessage.success('编辑成功！')
            fetchStudents()
          }
        } else {
          const res = await studentApi.create(formData)
          if (res.code === 200) {
            ElMessage.success('新增成功！')
            fetchStudents()
          }
        }
        dialogVisible.value = false
      } catch (error) {
        ElMessage.error(error.message || '操作失败')
      } finally {
        submitLoading.value = false
      }
    }
  })
}

const handleDelete = (row) => {
  ElMessageBox.confirm(
    `确定要删除学生「${row.name}」吗？此操作不可撤销。`,
    '删除确认',
    {
      confirmButtonText: '确定删除',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'delete-confirm-box'
    }
  ).then(async () => {
    try {
      const res = await studentApi.delete(row.id)
      if (res.code === 200) {
        ElMessage.success('删除成功！')
        fetchStudents()
      }
    } catch (error) {
      ElMessage.error(error.message || '删除失败')
    }
  }).catch(() => {})
}
</script>

<style lang="scss" scoped>
.student-container {
  max-width: 1200px;
  margin: 0 auto;
}

// 页面头部
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  
  .header-info {
    h1 {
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
  
  .add-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 24px;
    background: var(--gradient-brand);
    border: none;
    border-radius: 12px;
    color: #fff;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 8px 24px rgba(99, 102, 241, 0.35);
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 32px rgba(99, 102, 241, 0.45);
    }
    
    &:active {
      transform: translateY(0);
    }
  }
}

// 表格容器
.table-container {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: 16px;
  padding: 24px;
  overflow: hidden;
  
  :deep(.el-table) {
    --el-table-border-color: var(--border-subtle);
    background: transparent;
    
    &::before {
      display: none;
    }
    
    th.el-table__cell {
      background: transparent !important;
      font-weight: 600;
      font-size: 13px;
      color: var(--text-secondary);
      padding: 16px 12px;
      border-bottom: 1px solid var(--border-subtle) !important;
    }
    
    td.el-table__cell {
      padding: 18px 12px;
      border-bottom: 1px solid var(--border-subtle) !important;
      color: var(--text-primary);
      font-size: 14px;
    }
    
    .el-table__row {
      &:hover td {
        background: rgba(99, 102, 241, 0.05) !important;
      }
    }
    
    .el-table__body-wrapper {
      background: transparent;
    }
    
    .el-table__empty-block {
      background: transparent;
    }
  }
}

// 性别标签
.gender-tag {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  
  &.male {
    background: rgba(59, 130, 246, 0.15);
    color: #60A5FA;
  }
  
  &.female {
    background: rgba(236, 72, 153, 0.15);
    color: #F472B6;
  }
}

// 操作按钮
.action-buttons {
  display: flex;
  flex-wrap: nowrap;
  gap: 8px;
  
  .action-btn {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 6px 12px;
    border: none;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    
    &.edit {
      background: rgba(99, 102, 241, 0.1);
      color: var(--color-primary-light);
      
      &:hover {
        background: rgba(99, 102, 241, 0.2);
      }
    }
    
    &.delete {
      background: rgba(239, 68, 68, 0.1);
      color: #F87171;
      
      &:hover {
        background: rgba(239, 68, 68, 0.2);
      }
    }
  }
}

// 弹窗样式
.student-form {
  padding: 8px 0;
  
  :deep(.el-form-item) {
    margin-bottom: 24px;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
  
  :deep(.el-form-item__label) {
    color: var(--text-secondary);
    font-weight: 500;
  }
  
  :deep(.el-input-number) {
    width: 100%;
    
    .el-input__wrapper {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid var(--border-default);
      border-radius: 10px;
      box-shadow: none;
      
      &:hover {
        border-color: var(--border-strong);
      }
      
      &.is-focus {
        border-color: var(--color-primary);
        box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
      }
    }
  }
  
  .gender-radio {
    :deep(.el-radio__input.is-checked + .el-radio__label) {
      color: var(--text-primary);
    }
    
    .radio-label {
      font-weight: 500;
      
      &.male {
        color: #60A5FA;
      }
      
      &.female {
        color: #F472B6;
      }
    }
  }
}

// 弹窗底部
.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  
  .dialog-btn {
    padding: 10px 24px;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    
    &.cancel {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--border-default);
      color: var(--text-secondary);
      
      &:hover {
        background: rgba(255, 255, 255, 0.08);
        border-color: var(--border-strong);
        color: var(--text-primary);
      }
    }
    
    &.confirm {
      background: var(--gradient-brand);
      border: none;
      color: #fff;
      box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
      
      &:hover:not(:disabled) {
        box-shadow: 0 6px 20px rgba(99, 102, 241, 0.4);
        transform: translateY(-1px);
      }
      
      &:disabled {
        opacity: 0.7;
        cursor: not-allowed;
      }
      
      &.loading {
        background: rgba(99, 102, 241, 0.6);
      }
    }
  }
}

// 响应式
@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    
    .add-btn {
      width: 100%;
      justify-content: center;
    }
  }
  
  .table-container {
    padding: 16px;
    
    :deep(.el-table) {
      font-size: 13px;
    }
  }
}
</style>

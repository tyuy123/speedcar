<template>
  <div class="dashboard">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
            <el-icon :size="32"><Cars /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ carCount }}</div>
            <div class="stat-label">车辆总数</div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
            <el-icon :size="32"><Player /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ playerCarCount }}</div>
            <div class="stat-label">玩家赛车</div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
            <el-icon :size="32"><Warning /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ obstacleCarCount }}</div>
            <div class="stat-label">障碍物赛车</div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
            <el-icon :size="32"><Trophy /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ highScore }}</div>
            <div class="stat-label">最高分</div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>快速操作</span>
          </template>
          
          <el-button type="primary" @click="goToCars">
            <el-icon><Plus /></el-icon>
            添加车辆
          </el-button>
          <el-button style="margin-left: 10px;" @click="goToCars">
            <el-icon><Edit /></el-icon>
            管理车辆
          </el-button>
        </el-card>
      </el-col>
      
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>系统信息</span>
          </template>
          
          <el-descriptions :column="2" border>
            <el-descriptions-item label="系统版本">1.0.0</el-descriptions-item>
            <el-descriptions-item label="当前用户">{{ currentUser }}</el-descriptions-item>
            <el-descriptions-item label="后端API">http://localhost:8000</el-descriptions-item>
            <el-descriptions-item label="前端地址">http://localhost:5173</el-descriptions-item>
          </el-descriptions>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { getCars, Car } from '@/api/cars'

const router = useRouter()
const userStore = useUserStore()

const cars = ref<Car[]>([])
const carCount = ref(0)
const playerCarCount = ref(0)
const obstacleCarCount = ref(0)
const highScore = ref(0)

const currentUser = computed(() => {
  return userStore.userInfo?.username || '未知'
})

const fetchData = async () => {
  try {
    const response = await getCars({ limit: 100 })
    cars.value = response.items
    carCount.value = response.total
    playerCarCount.value = cars.value.filter(c => c.car_type === 'player').length
    obstacleCarCount.value = cars.value.filter(c => c.car_type === 'obstacle').length
  } catch (error) {
    console.error('获取车辆数据失败', error)
  }
}

const goToCars = () => {
  router.push('/cars')
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.stat-card {
  display: flex;
  align-items: center;
  padding: 10px;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.stat-info {
  margin-left: 15px;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: #303133;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-top: 5px;
}
</style>

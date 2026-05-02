<template>
  <div class="cars-list">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>车辆管理</span>
          <el-button type="primary" @click="handleAdd">
            <el-icon><Plus /></el-icon>
            添加车辆
          </el-button>
        </div>
      </template>
      
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="车辆类型">
          <el-select v-model="searchForm.car_type" placeholder="全部类型" clearable style="width: 150px;">
            <el-option label="玩家赛车" value="player" />
            <el-option label="障碍物赛车" value="obstacle" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="状态">
          <el-select v-model="searchForm.is_active" placeholder="全部状态" clearable style="width: 120px;">
            <el-option label="启用" :value="true" />
            <el-option label="禁用" :value="false" />
          </el-select>
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <el-icon><Search /></el-icon>
            搜索
          </el-button>
          <el-button @click="handleReset">
            <el-icon><Refresh /></el-icon>
            重置
          </el-button>
        </el-form-item>
      </el-form>
      
      <el-table :data="cars" v-loading="loading" stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="image_url" label="图片" width="100">
          <template #default="{ row }">
            <div v-if="row.image_url" class="car-image">
              <img :src="'http://localhost:8000' + row.image_url" :alt="row.name" />
            </div>
            <el-icon v-else class="no-image" :size="40"><Picture /></el-icon>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="名称" width="150" />
        <el-table-column prop="car_type" label="类型" width="120">
          <template #default="{ row }">
            <el-tag :type="row.car_type === 'player' ? 'success' : 'warning'">
              {{ row.car_type === 'player' ? '玩家赛车' : '障碍物赛车' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="color" label="颜色" width="100">
          <template #default="{ row }">
            <span v-if="row.color">
              <span class="color-dot" :style="{ backgroundColor: row.color }"></span>
              {{ row.color }}
            </span>
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column label="尺寸" width="120">
          <template #default="{ row }">
            {{ row.width }} x {{ row.height }}
          </template>
        </el-table-column>
        <el-table-column prop="is_active" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.is_active ? 'success' : 'danger'">
              {{ row.is_active ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="created_at" label="创建时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.created_at) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="right" width="200">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleEdit(row)">
              <el-icon><Edit /></el-icon>
              编辑
            </el-button>
            <el-button type="primary" link @click="handleUploadImage(row)">
              <el-icon><Upload /></el-icon>
              上传图片
            </el-button>
            <el-button type="danger" link @click="handleDelete(row)">
              <el-icon><Delete /></el-icon>
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50, 100]"
        :total="total"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        style="margin-top: 20px; justify-content: flex-end;"
      />
    </el-card>
    
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑车辆' : '添加车辆'"
      width="500px"
      :close-on-click-modal="false"
    >
      <el-form
        ref="carFormRef"
        :model="carForm"
        :rules="carRules"
        label-width="80px"
      >
        <el-form-item label="名称" prop="name">
          <el-input v-model="carForm.name" placeholder="请输入车辆名称" />
        </el-form-item>
        
        <el-form-item label="类型" prop="car_type">
          <el-select v-model="carForm.car_type" placeholder="请选择车辆类型" style="width: 100%;">
            <el-option label="玩家赛车" value="player" />
            <el-option label="障碍物赛车" value="obstacle" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="颜色" prop="color">
          <el-input v-model="carForm.color" placeholder="请输入颜色值，如: #ff0000" />
        </el-form-item>
        
        <el-form-item label="宽度">
          <el-input-number v-model="carForm.width" :min="10" :max="500" />
          <span style="margin-left: 10px;">px</span>
        </el-form-item>
        
        <el-form-item label="高度">
          <el-input-number v-model="carForm.height" :min="10" :max="500" />
          <span style="margin-left: 10px;">px</span>
        </el-form-item>
        
        <el-form-item label="状态">
          <el-switch v-model="carForm.is_active" active-text="启用" inactive-text="禁用" />
        </el-form-item>
        
        <el-form-item label="描述">
          <el-input
            v-model="carForm.description"
            type="textarea"
            :rows="3"
            placeholder="请输入描述信息"
          />
        </el-form-item>
        
        <el-form-item label="图片" v-if="isEdit">
          <el-upload
            :action="''"
            :auto-upload="false"
            :on-change="handleImageChange"
            :limit="1"
            accept="image/*"
            list-type="picture"
          >
            <el-button type="primary">选择图片</el-button>
            <template #tip>
              <div class="el-upload__tip">支持 jpg、png、gif、webp 格式，大小不超过 5MB</div>
            </template>
          </el-upload>
          <div v-if="carForm.image_url" class="current-image">
            <span>当前图片:</span>
            <img :src="'http://localhost:8000' + carForm.image_url" :alt="carForm.name" />
          </div>
        </el-form-item>
        
        <el-form-item label="图片" v-else>
          <el-upload
            :action="''"
            :auto-upload="false"
            :on-change="handleImageChange"
            :limit="1"
            accept="image/*"
            list-type="picture"
          >
            <el-button type="primary">选择图片</el-button>
            <template #tip>
              <div class="el-upload__tip">支持 jpg、png、gif、webp 格式，大小不超过 5MB</div>
            </template>
          </el-upload>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">
          确定
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox, FormInstance, FormRules, UploadFile, UploadFiles } from 'element-plus'
import {
  getCars,
  createCar,
  createCarWithImage,
  updateCar,
  deleteCar,
  uploadCarImage,
  Car,
  CreateCarData,
  UpdateCarData
} from '@/api/cars'

const loading = ref(false)
const submitLoading = ref(false)
const dialogVisible = ref(false)
const isEdit = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const cars = ref<Car[]>([])
const selectedImage = ref<File | null>(null)
const carFormRef = ref<FormInstance>()

const searchForm = reactive({
  car_type: '',
  is_active: null as boolean | null
})

const carForm = reactive<CreateCarData & { id?: number; image_url?: string }>({
  name: '',
  car_type: 'obstacle',
  color: '',
  width: 50,
  height: 80,
  is_active: true,
  description: ''
})

const carRules: FormRules = {
  name: [
    { required: true, message: '请输入车辆名称', trigger: 'blur' }
  ],
  car_type: [
    { required: true, message: '请选择车辆类型', trigger: 'change' }
  ]
}

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr)
  return date.toLocaleString('zh-CN')
}

const fetchCars = async () => {
  loading.value = true
  try {
    const params: any = {
      skip: (currentPage.value - 1) * pageSize.value,
      limit: pageSize.value
    }
    if (searchForm.car_type) {
      params.car_type = searchForm.car_type
    }
    if (searchForm.is_active !== null) {
      params.is_active = searchForm.is_active
    }
    
    const response = await getCars(params)
    cars.value = response.items
    total.value = response.total
  } catch (error) {
    console.error('获取车辆列表失败', error)
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  currentPage.value = 1
  fetchCars()
}

const handleReset = () => {
  searchForm.car_type = ''
  searchForm.is_active = null
  currentPage.value = 1
  fetchCars()
}

const handleSizeChange = (size: number) => {
  pageSize.value = size
  fetchCars()
}

const handleCurrentChange = (page: number) => {
  currentPage.value = page
  fetchCars()
}

const handleAdd = () => {
  isEdit.value = false
  selectedImage.value = null
  Object.assign(carForm, {
    name: '',
    car_type: 'obstacle',
    color: '',
    width: 50,
    height: 80,
    is_active: true,
    description: '',
    id: undefined,
    image_url: undefined
  })
  dialogVisible.value = true
}

const handleEdit = (row: Car) => {
  isEdit.value = true
  selectedImage.value = null
  Object.assign(carForm, {
    id: row.id,
    name: row.name,
    car_type: row.car_type,
    color: row.color || '',
    width: row.width,
    height: row.height,
    is_active: row.is_active,
    description: row.description || '',
    image_url: row.image_url
  })
  dialogVisible.value = true
}

const handleDelete = (row: Car) => {
  ElMessageBox.confirm(`确定要删除车辆 "${row.name}" 吗?`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await deleteCar(row.id)
      ElMessage.success('删除成功')
      fetchCars()
    } catch (error) {
      console.error('删除失败', error)
    }
  }).catch(() => {})
}

const handleImageChange = (file: UploadFile) => {
  if (file.raw) {
    selectedImage.value = file.raw
  }
}

const handleUploadImage = (row: Car) => {
  handleEdit(row)
}

const handleSubmit = async () => {
  if (!carFormRef.value) return
  
  await carFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      try {
        if (isEdit.value && carForm.id) {
          const updateData: UpdateCarData = {
            name: carForm.name,
            car_type: carForm.car_type,
            color: carForm.color || undefined,
            width: carForm.width,
            height: carForm.height,
            is_active: carForm.is_active,
            description: carForm.description || undefined
          }
          
          await updateCar(carForm.id, updateData)
          
          if (selectedImage.value) {
            await uploadCarImage(carForm.id, selectedImage.value)
          }
          
          ElMessage.success('更新成功')
        } else {
          if (selectedImage.value) {
            const formData = new FormData()
            formData.append('name', carForm.name)
            formData.append('car_type', carForm.car_type)
            if (carForm.color) formData.append('color', carForm.color)
            formData.append('width', String(carForm.width))
            formData.append('height', String(carForm.height))
            formData.append('is_active', String(carForm.is_active))
            if (carForm.description) formData.append('description', carForm.description)
            formData.append('image', selectedImage.value)
            
            await createCarWithImage(formData)
          } else {
            const createData: CreateCarData = {
              name: carForm.name,
              car_type: carForm.car_type,
              color: carForm.color || undefined,
              width: carForm.width,
              height: carForm.height,
              is_active: carForm.is_active,
              description: carForm.description || undefined
            }
            await createCar(createData)
          }
          ElMessage.success('添加成功')
        }
        
        dialogVisible.value = false
        fetchCars()
      } catch (error) {
        console.error('提交失败', error)
      } finally {
        submitLoading.value = false
      }
    }
  })
}

onMounted(() => {
  fetchCars()
})
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.search-form {
  margin-bottom: 20px;
}

.car-image {
  width: 60px;
  height: 60px;
  border: 1px solid #ddd;
  border-radius: 4px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.car-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.no-image {
  color: #c0c4cc;
}

.color-dot {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin-right: 5px;
  border: 1px solid #ddd;
}

.current-image {
  margin-top: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.current-image img {
  width: 60px;
  height: 60px;
  object-fit: contain;
  border: 1px solid #ddd;
  border-radius: 4px;
}
</style>

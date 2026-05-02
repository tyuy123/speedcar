import request from '@/utils/request'

export interface Car {
  id: number
  name: string
  car_type: string
  image_url: string | null
  color: string | null
  width: number
  height: number
  is_active: boolean
  description: string | null
  created_at: string
  updated_at: string
}

export interface CarListResponse {
  total: number
  items: Car[]
}

export interface CreateCarData {
  name: string
  car_type: string
  color?: string
  width?: number
  height?: number
  is_active?: boolean
  description?: string
}

export interface UpdateCarData {
  name?: string
  car_type?: string
  color?: string
  width?: number
  height?: number
  is_active?: boolean
  description?: string
}

export function getCars(params?: {
  skip?: number
  limit?: number
  car_type?: string
  is_active?: boolean
}) {
  return request.get<CarListResponse>('/cars', { params })
}

export function getCar(id: number) {
  return request.get<Car>(`/cars/${id}`)
}

export function createCar(data: CreateCarData) {
  return request.post<Car>('/cars', data)
}

export function createCarWithImage(formData: FormData) {
  return request.post<Car>('/cars/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

export function updateCar(id: number, data: UpdateCarData) {
  return request.put<Car>(`/cars/${id}`, data)
}

export function uploadCarImage(id: number, image: File) {
  const formData = new FormData()
  formData.append('image', image)
  
  return request.post<Car>(`/cars/${id}/upload-image`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

export function deleteCar(id: number) {
  return request.delete(`/cars/${id}`)
}

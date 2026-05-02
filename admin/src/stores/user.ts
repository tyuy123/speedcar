import { defineStore } from 'pinia'
import { ref } from 'vue'
import { login, getUserInfo, LoginData, UserInfo } from '@/api/auth'

export const useUserStore = defineStore('user', () => {
  const token = ref<string | null>(localStorage.getItem('token'))
  const userInfo = ref<UserInfo | null>(null)

  async function handleLogin(data: LoginData) {
    const response = await login(data)
    token.value = response.access_token
    localStorage.setItem('token', response.access_token)
    await getUserInfoAction()
    return response
  }

  async function getUserInfoAction() {
    const response = await getUserInfo()
    userInfo.value = response
    localStorage.setItem('user', JSON.stringify(response))
    return response
  }

  function logout() {
    token.value = null
    userInfo.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  return {
    token,
    userInfo,
    handleLogin,
    getUserInfoAction,
    logout
  }
})

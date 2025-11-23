import axios from 'axios'

// 创建axios实例
const api = axios.create({
  baseURL: process.env.VUE_APP_API_BASE_URL || '/api',
  timeout: 10000
})

// 请求拦截器
api.interceptors.request.use(
  config => {
    // 可以在这里添加token等请求头信息
    return config
  },
  error => {
    // 请求错误处理
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  response => {
    // 可以在这里统一处理响应数据
    return response.data
  },
  error => {
    // 响应错误处理
    return Promise.reject(error)
  }
)

// 用户信息相关API
export const userAPI = {
  // 获取用户信息
  getUserInfo: () => api.get('/user/info'),
  // 修改用户信息
  updateUserInfo: (data) => api.put('/user/info', data),
  // 修改密码
  updatePassword: (data) => api.put('/user/password', data),
  // 修改头像
  updateAvatar: (data) => api.put('/user/avatar', data)
}

// 导出api实例和用户API
export default api
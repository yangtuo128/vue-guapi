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

// 书籍相关API
export const bookAPI = {
  // 获取轮播图
  getBanner: () => api.get('/banner'),
  // 获取书籍分类
  bookCly: () => api.get('/book/categories'),
  // 获取书籍分类详情
  bookClyInfo: (params) => api.get('/book/category/info', { params }),
  // 获取书籍分类列表
  bookClyList: (params) => api.get('/book/category/list', { params }),
  // 获取书籍详情
  book: (id) => api.get(`/book/${id}`),
  // 获取书籍目录
  bookCatalogue: (id) => api.get(`/book/${id}/catalogue`),
  // 获取书籍内容
  bookContent: (id) => api.get(`/book/${id}/content`),
  // 获取章节内容
  chapterContent: (id) => api.get(`/chapter/${id}`),
  // 获取书籍推荐
  bookRecommend: (id) => api.get(`/book/${id}/recommend`),
  // 获取书籍列表
  bookList: (params) => api.get('/book/list', { params }),
  // 获取书籍排行榜
  bookRanks: () => api.get('/book/ranks'),
  // 获取排行榜详情
  bookRank: (id) => api.get(`/book/rank/${id}`),
  // 搜索书籍
  bookSearch: (params) => api.get('/book/search', { params }),
  // 获取书籍评论
  bookComment: (id) => api.get(`/book/${id}/comments`),
  // 获取书籍HY
  bookHy: (id) => api.get(`/book/${id}/hy`),
  // 获取书单
  getBookList: (params) => api.get('/booklist', { params })
}

// 导出所有API
export default api
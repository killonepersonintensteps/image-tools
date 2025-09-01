import axios from "axios"
// const axios = require("axios")

// 创建axios实例
const api = axios.create({
  baseURL: "/api",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
})

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    console.log("发送请求:", config.method?.toUpperCase(), config.url)
    return config
  },
  (error) => {
    console.error("请求错误:", error)
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    console.log("收到响应:", response.status, response.config.url)
    return response
  },
  (error) => {
    console.error("响应错误:", error.response?.status, error.message)
    return Promise.reject(error)
  }
)

// API方法
export const imageApi = {
  // 提取图片
  extractImages: (url) => {
    return api.post("/images/extract", { url })
  },

  // 下载图片
  downloadImages: (images, sourceUrl) => {
    return api.post("/images/download", { images, url: sourceUrl })
  },

  // 获取下载文件
  getDownloadFile: (filename) => {
    return api.get(`/images/download/${filename}`, {
      responseType: "blob",
    })
  },
}

export default api

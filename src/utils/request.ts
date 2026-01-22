import axios from 'axios'
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import { showToast } from 'vant'

// 响应数据接口
export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
}

// 请求配置扩展
export interface RequestConfig extends AxiosRequestConfig {
  retry?: number // 重试次数
  retryDelay?: number // 重试延迟（毫秒）
  skipErrorHandler?: boolean // 跳过错误处理
}

// 存储请求的 Map，用于取消重复请求
const pendingRequests = new Map<string, AbortController>()

// 生成请求的唯一 key
const generateRequestKey = (config: InternalAxiosRequestConfig): string => {
  const { method, url, params, data } = config
  return [method, url, JSON.stringify(params), JSON.stringify(data)].join('&')
}

// 添加请求到 pending map
const addPendingRequest = (config: InternalAxiosRequestConfig): void => {
  const requestKey = generateRequestKey(config)

  // 如果已存在相同请求，取消之前的请求
  if (pendingRequests.has(requestKey)) {
    const controller = pendingRequests.get(requestKey)
    controller?.abort()
  }

  // 创建新的 AbortController
  const controller = new AbortController()
  config.signal = controller.signal
  pendingRequests.set(requestKey, controller)
}

// 从 pending map 中移除请求
const removePendingRequest = (config: InternalAxiosRequestConfig): void => {
  const requestKey = generateRequestKey(config)
  pendingRequests.delete(requestKey)
}

// 取消所有待处理的请求
export const cancelAllRequests = (): void => {
  pendingRequests.forEach((controller) => {
    controller.abort()
  })
  pendingRequests.clear()
}

// 请求重试函数
const retryRequest = (error: any): Promise<any> => {
  const config = error.config as RequestConfig

  // 如果没有配置重试或重试次数用完，直接返回错误
  if (!config || !config.retry || config.retry <= 0) {
    return Promise.reject(error)
  }

  // 减少重试次数
  config.retry -= 1

  // 创建延迟 Promise
  const delay = config.retryDelay || 1000
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`🔄 Retrying request: ${config.url}, remaining retries: ${config.retry}`)
      resolve(request(config))
    }, delay)
  })
}

// 创建axios实例
const request: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器
request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 添加请求取消功能
    addPendingRequest(config)

    // 添加token
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // 开发环境打印请求信息
    if (import.meta.env.DEV) {
      console.log('🚀 Request:', config.method?.toUpperCase(), config.url, config.data || config.params)
    }

    return config
  },
  (error) => {
    console.error('❌ Request Error:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    const { data, config } = response

    // 移除已完成的请求
    removePendingRequest(config as InternalAxiosRequestConfig)

    // 开发环境打印响应信息
    if (import.meta.env.DEV) {
      console.log('✅ Response:', response.config.url, data)
    }

    // 处理业务错误
    if (data.code !== 200) {
      const requestConfig = config as RequestConfig
      if (!requestConfig.skipErrorHandler) {
        showToast(data.message || '请求失败')
      }
      return Promise.reject(new Error(data.message || '请求失败'))
    }

    return response
  },
  (error) => {
    // 移除失败的请求
    if (error.config) {
      removePendingRequest(error.config as InternalAxiosRequestConfig)
    }

    // 如果是取消请求，不显示错误
    if (axios.isCancel(error)) {
      console.log('🚫 Request cancelled:', error.message)
      return Promise.reject(error)
    }

    console.error('❌ Response Error:', error)

    // 尝试重试
    if (error.config && (error.config as RequestConfig).retry) {
      return retryRequest(error)
    }

    const requestConfig = error.config as RequestConfig

    // 处理HTTP错误
    if (error.response) {
      const { status, data } = error.response

      switch (status) {
        case 401:
          if (!requestConfig?.skipErrorHandler) {
            showToast('登录已过期，请重新登录')
          }
          // 清除token并跳转到登录页
          localStorage.removeItem('token')
          // 动态导入 router 避免循环依赖
          import('@/router').then(({ default: router }) => {
            router.push('/login')
          })
          break
        case 403:
          if (!requestConfig?.skipErrorHandler) {
            showToast('没有权限访问')
          }
          break
        case 404:
          if (!requestConfig?.skipErrorHandler) {
            showToast('请求的资源不存在')
          }
          break
        case 500:
          if (!requestConfig?.skipErrorHandler) {
            showToast('服务器内部错误')
          }
          break
        default:
          if (!requestConfig?.skipErrorHandler) {
            showToast(data?.message || '网络错误')
          }
      }
    } else if (error.request) {
      if (!requestConfig?.skipErrorHandler) {
        showToast('网络连接失败，请检查网络')
      }
    } else {
      if (!requestConfig?.skipErrorHandler) {
        showToast('请求配置错误')
      }
    }

    return Promise.reject(error)
  }
)

// 封装请求方法
export const http = {
  get<T = unknown>(url: string, config?: RequestConfig): Promise<T> {
    return request.get<ApiResponse<T>>(url, config).then(res => res.data.data)
  },

  post<T = unknown>(url: string, data?: unknown, config?: RequestConfig): Promise<T> {
    return request.post<ApiResponse<T>>(url, data, config).then(res => res.data.data)
  },

  put<T = unknown>(url: string, data?: unknown, config?: RequestConfig): Promise<T> {
    return request.put<ApiResponse<T>>(url, data, config).then(res => res.data.data)
  },

  delete<T = unknown>(url: string, config?: RequestConfig): Promise<T> {
    return request.delete<ApiResponse<T>>(url, config).then(res => res.data.data)
  },

  patch<T = unknown>(url: string, data?: unknown, config?: RequestConfig): Promise<T> {
    return request.patch<ApiResponse<T>>(url, data, config).then(res => res.data.data)
  }
}

export default request

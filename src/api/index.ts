import { http } from '@/utils/request'
import type { PaginationParams, PaginationResponse } from '@/types'

// 用户相关接口
export interface User {
  id: number
  username: string
  email: string
  avatar?: string
  createdAt: string
}

// 获取用户列表
export const getUserList = (params: PaginationParams) => {
  return http.get<PaginationResponse<User>>('/users', { params })
}

// 获取用户详情
export const getUserDetail = (id: number) => {
  return http.get<User>(`/users/${id}`)
}

// 创建用户
export const createUser = (data: Partial<User>) => {
  return http.post<User>('/users', data)
}

// 更新用户
export const updateUser = (id: number, data: Partial<User>) => {
  return http.put<User>(`/users/${id}`, data)
}

// 删除用户
export const deleteUser = (id: number) => {
  return http.delete(`/users/${id}`)
}

// 文章相关接口
export interface Article {
  id: number
  title: string
  content: string
  author: string
  createdAt: string
}

// 获取文章列表
export const getArticleList = (params: PaginationParams) => {
  return http.get<PaginationResponse<Article>>('/articles', { params })
}

// 获取文章详情
export const getArticleDetail = (id: number) => {
  return http.get<Article>(`/articles/${id}`)
}

// 创建文章
export const createArticle = (data: Partial<Article>) => {
  return http.post<Article>('/articles', data)
}

// 更新文章
export const updateArticle = (id: number, data: Partial<Article>) => {
  return http.put<Article>(`/articles/${id}`, data)
}

// 删除文章
export const deleteArticle = (id: number) => {
  return http.delete(`/articles/${id}`)
}

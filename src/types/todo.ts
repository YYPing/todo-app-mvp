/**
 * Todo 应用核心类型定义
 */

/** Todo 优先级 */
export type Priority = 'low' | 'medium' | 'high'

/** Todo 状态 */
export type TodoStatus = 'pending' | 'completed'

/** Todo 项 */
export interface Todo {
  /** 唯一标识 */
  id: string
  /** 任务标题 */
  title: string
  /** 任务描述（可选） */
  description?: string
  /** 截止日期（ISO 字符串） */
  dueDate?: string
  /** 优先级 */
  priority: Priority
  /** 完成状态 */
  status: TodoStatus
  /** 创建时间 */
  createdAt: string
  /** 更新时间 */
  updatedAt: string
}

/** 创建 Todo 的输入参数 */
export interface CreateTodoInput {
  title: string
  description?: string
  dueDate?: string
  priority?: Priority
}

/** 更新 Todo 的输入参数 */
export interface UpdateTodoInput {
  title?: string
  description?: string
  dueDate?: string
  priority?: Priority
  status?: TodoStatus
}

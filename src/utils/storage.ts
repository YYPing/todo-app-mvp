/**
 * LocalStorage 封装
 * 提供 Todo 数据的持久化存储，包含错误处理
 */

import type { Todo } from '../types/todo'

const STORAGE_KEY = 'todo-app-todos'

/**
 * 从 LocalStorage 获取所有 Todos
 */
export function getTodos(): Todo[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) return []
    
    const todos = JSON.parse(data) as Todo[]
    // 验证数据结构
    if (!Array.isArray(todos)) {
      console.warn('[Storage] Invalid data structure, returning empty array')
      return []
    }
    
    return todos
  } catch (error) {
    console.error('[Storage] Failed to get todos:', error)
    return []
  }
}

/**
 * 保存 Todos 到 LocalStorage
 */
export function saveTodos(todos: Todo[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    return true
  } catch (error) {
    console.error('[Storage] Failed to save todos:', error)
    // 可能是存储空间已满
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      console.error('[Storage] LocalStorage quota exceeded')
    }
    return false
  }
}

/**
 * 清除所有 Todo 数据
 */
export function clearTodos(): boolean {
  try {
    localStorage.removeItem(STORAGE_KEY)
    return true
  } catch (error) {
    console.error('[Storage] Failed to clear todos:', error)
    return false
  }
}

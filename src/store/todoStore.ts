/**
 * Todo Store - Zustand 状态管理
 * 包含 CRUD 操作、持久化、撤销删除功能
 */

import { create } from 'zustand'
import type { Todo, CreateTodoInput, UpdateTodoInput, TodoStatus } from '../types/todo'
import { getTodos, saveTodos } from '../utils/storage'

interface DeletedItem {
  todo: Todo
  deletedAt: number
}

interface TodoStore {
  /** Todo 列表 */
  todos: Todo[]
  /** 最近删除的项（用于撤销） */
  recentlyDeleted: DeletedItem | null
  
  // Actions
  /** 从 LocalStorage 初始化数据 */
  init: () => void
  /** 添加 Todo */
  addTodo: (input: CreateTodoInput) => void
  /** 切换完成状态 */
  toggleTodo: (id: string) => void
  /** 更新 Todo */
  updateTodo: (id: string, input: UpdateTodoInput) => void
  /** 删除 Todo（支持撤销） */
  deleteTodo: (id: string) => void
  /** 撤销删除 */
  undoDelete: () => void
  /** 清除已删除记录 */
  clearDeleted: () => void
}

export const useTodoStore = create<TodoStore>((set, get) => ({
  todos: [],
  recentlyDeleted: null,

  init: () => {
    const todos = getTodos()
    set({ todos })
  },

  addTodo: (input) => {
    const now = new Date().toISOString()
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: input.title,
      description: input.description,
      dueDate: input.dueDate,
      priority: input.priority ?? 'medium',
      status: 'pending',
      createdAt: now,
      updatedAt: now,
    }
    
    set((state) => {
      const todos = [...state.todos, newTodo]
      saveTodos(todos)
      return { todos }
    })
  },

  toggleTodo: (id) => {
    set((state) => {
      const todos = state.todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              status: (todo.status === 'completed' ? 'pending' : 'completed') as TodoStatus,
              updatedAt: new Date().toISOString(),
            }
          : todo
      )
      saveTodos(todos)
      return { todos }
    })
  },

  updateTodo: (id, input) => {
    set((state) => {
      const todos = state.todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              ...input,
              updatedAt: new Date().toISOString(),
            }
          : todo
      )
      saveTodos(todos)
      return { todos }
    })
  },

  deleteTodo: (id) => {
    set((state) => {
      const todo = state.todos.find((t) => t.id === id)
      if (!todo) return state

      const todos = state.todos.filter((t) => t.id !== id)
      saveTodos(todos)
      
      return {
        todos,
        recentlyDeleted: {
          todo,
          deletedAt: Date.now(),
        },
      }
    })
  },

  undoDelete: () => {
    const { recentlyDeleted, todos } = get()
    if (!recentlyDeleted) return

    const restoredTodos = [...todos, recentlyDeleted.todo]
    saveTodos(restoredTodos)
    
    set({
      todos: restoredTodos,
      recentlyDeleted: null,
    })
  },

  clearDeleted: () => {
    set({ recentlyDeleted: null })
  },
}))

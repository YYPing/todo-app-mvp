import { useState } from 'react'
import { useTodoStore } from '../store/todoStore'
import { TodoItem } from './TodoItem'
import type { TodoStatus } from '../types/todo'

type FilterType = 'all' | TodoStatus

const filterOptions: { label: string; value: FilterType }[] = [
  { label: '全部', value: 'all' },
  { label: '进行中', value: 'pending' },
  { label: '已完成', value: 'completed' },
]

export function TodoList() {
  const [filter, setFilter] = useState<FilterType>('all')
  const todos = useTodoStore((state) => state.todos)
  const recentlyDeleted = useTodoStore((state) => state.recentlyDeleted)
  const undoDelete = useTodoStore((state) => state.undoDelete)
  const clearDeleted = useTodoStore((state) => state.clearDeleted)

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'all') return true
    return todo.status === filter
  })

  // 按创建时间倒序
  const sortedTodos = [...filteredTodos].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )

  const pendingCount = todos.filter((t) => t.status === 'pending').length
  const completedCount = todos.filter((t) => t.status === 'completed').length

  return (
    <div>
      {/* 过滤器 */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-1 p-1 bg-gray-100 rounded-lg">
          {filterOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setFilter(opt.value)}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                filter === opt.value
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {opt.label}
              {opt.value === 'pending' && ` (${pendingCount})`}
              {opt.value === 'completed' && ` (${completedCount})`}
            </button>
          ))}
        </div>

        <div className="text-sm text-gray-500">
          共 {todos.length} 项任务
        </div>
      </div>

      {/* 撤销删除提示 */}
      {recentlyDeleted && (
        <div className="card mb-3 flex items-center justify-between bg-yellow-50 border border-yellow-200">
          <span className="text-sm text-yellow-800">
            已删除「{recentlyDeleted.todo.title}」
          </span>
          <div className="flex gap-2">
            <button
              onClick={undoDelete}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              撤销
            </button>
            <button
              onClick={clearDeleted}
              className="text-sm text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* 任务列表 */}
      {sortedTodos.length > 0 ? (
        <div className="space-y-2">
          {sortedTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>
      ) : (
        <div className="card text-center py-12 text-gray-400">
          <div className="text-4xl mb-2">📝</div>
          <div>
            {filter === 'all'
              ? '还没有任务，添加一个吧！'
              : filter === 'pending'
              ? '没有进行中的任务'
              : '还没有完成的任务'}
          </div>
        </div>
      )}
    </div>
  )
}

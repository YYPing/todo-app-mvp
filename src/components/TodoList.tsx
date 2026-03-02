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
  const totalCount = todos.length
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  return (
    <div>
      {/* 统计卡片 */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-bold text-gray-800">{totalCount}</div>
          <div className="text-xs text-gray-500 mt-1">全部任务</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-bold text-primary-600">{pendingCount}</div>
          <div className="text-xs text-gray-500 mt-1">进行中</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-bold text-green-500">{completedCount}</div>
          <div className="text-xs text-gray-500 mt-1">已完成</div>
        </div>
      </div>

      {/* 进度条 */}
      {totalCount > 0 && (
        <div className="mb-4 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">完成进度</span>
            <span className="text-sm font-medium text-primary-600">{progressPercent}%</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* 过滤器 */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-1 p-1 bg-gray-100 rounded-xl">
          {filterOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setFilter(opt.value)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                filter === opt.value
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 撤销删除提示 */}
      {recentlyDeleted && (
        <div className="card mb-3 flex items-center justify-between bg-yellow-50 border border-yellow-200 animate-[slideIn_0.3s_ease-out]">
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
        <div className="card text-center py-16 text-gray-400">
          <div className="text-6xl mb-4 opacity-50">
            {filter === 'all' ? '📝' : filter === 'pending' ? '🚀' : '✨'}
          </div>
          <div className="text-lg font-medium text-gray-500 mb-1">
            {filter === 'all'
              ? '还没有任务'
              : filter === 'pending'
              ? '没有进行中的任务'
              : '还没有完成的任务'}
          </div>
          <div className="text-sm text-gray-400">
            {filter === 'all' && '添加你的第一个任务开始吧！'}
          </div>
        </div>
      )}
    </div>
  )
}

import type { Todo } from '../types/todo'
import { useTodoStore } from '../store/todoStore'
import { formatRelativeDate, isOverdue } from '../utils/date'

interface TodoItemProps {
  todo: Todo
}

export function TodoItem({ todo }: TodoItemProps) {
  const toggleTodo = useTodoStore((state) => state.toggleTodo)
  const deleteTodo = useTodoStore((state) => state.deleteTodo)

  const overdue = todo.dueDate && todo.status === 'pending' && isOverdue(todo.dueDate)

  return (
    <div
      className={`group card flex items-center gap-3 mb-2 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${
        todo.status === 'completed' ? 'opacity-60 bg-gray-50' : ''
      } ${overdue ? 'border-l-4 border-red-500 bg-red-50' : ''}`}
    >
      {/* 完成勾选 */}
      <button
        onClick={() => toggleTodo(todo.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
          todo.status === 'completed'
            ? 'bg-green-500 border-green-500 text-white scale-110'
            : 'border-gray-300 hover:border-primary-500 hover:scale-110'
        }`}
      >
        {todo.status === 'completed' && (
          <svg 
            className="w-4 h-4 animate-[scale_0.3s_ease-out]" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* 内容区域 */}
      <div className="flex-1 min-w-0">
        <div className={`font-medium transition-all duration-300 ${
          todo.status === 'completed' 
            ? 'line-through text-gray-400' 
            : 'text-gray-800 group-hover:text-primary-600'
        }`}>
          {todo.title}
        </div>
        
        {todo.dueDate && (
          <div className={`text-sm mt-1 transition-colors duration-200 ${
            overdue 
              ? 'text-red-500 font-medium' 
              : 'text-gray-500 group-hover:text-gray-600'
          }`}>
            📅 {formatRelativeDate(todo.dueDate)}
            {overdue && <span className="ml-1">· 已逾期</span>}
          </div>
        )}
      </div>

      {/* 优先级标识 */}
      <div
        className={`px-2.5 py-1 text-xs font-medium rounded-full transition-all duration-200 ${
          todo.priority === 'high'
            ? 'bg-red-100 text-red-600 group-hover:bg-red-200'
            : todo.priority === 'medium'
            ? 'bg-yellow-100 text-yellow-600 group-hover:bg-yellow-200'
            : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'
        }`}
      >
        {todo.priority === 'high' ? '高' : todo.priority === 'medium' ? '中' : '低'}
      </div>

      {/* 删除按钮 */}
      <button
        onClick={() => deleteTodo(todo.id)}
        className="flex-shrink-0 p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
        title="删除任务"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
      </button>
    </div>
  )
}

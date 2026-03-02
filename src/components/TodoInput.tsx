import { useState } from 'react'
import { useTodoStore } from '../store/todoStore'
import { getQuickDateOptions, formatRelativeDate } from '../utils/date'

type QuickDate = 'today' | 'tomorrow' | 'nextWeek' | null

export function TodoInput() {
  const [title, setTitle] = useState('')
  const [selectedDate, setSelectedDate] = useState<QuickDate>(null)
  const [customDate, setCustomDate] = useState<string>('')
  const addTodo = useTodoStore((state) => state.addTodo)

  const quickOptions = getQuickDateOptions()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    const dueDate = selectedDate
      ? getQuickDateOptions().find((opt) => opt.label === quickOptions.find((o) => o.label === selectedDate)?.label)?.value
      : customDate || undefined

    addTodo({
      title: title.trim(),
      dueDate: dueDate && new Date(dueDate).toISOString(),
    })

    setTitle('')
    setSelectedDate(null)
    setCustomDate('')
  }

  const handleQuickDate = (option: QuickDate) => {
    setSelectedDate(option)
    setCustomDate('')
  }

  const handleCustomDate = (date: string) => {
    setCustomDate(date)
    setSelectedDate(null)
  }

  return (
    <form onSubmit={handleSubmit} className="card mb-4">
      <div className="flex flex-col gap-3">
        {/* 输入框 */}
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="添加新任务..."
          className="input-base text-base"
          autoFocus
        />

        {/* 日期快捷选择 */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-gray-500">截止日期：</span>
          
          <div className="flex gap-1">
            {quickOptions.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => handleQuickDate(opt.label as QuickDate)}
                className={`px-3 py-1 text-sm rounded-full transition-colors ${
                  selectedDate === opt.label
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* 自定义日期 */}
          <div className="flex items-center gap-2 ml-2">
            <span className="text-sm text-gray-400">或</span>
            <input
              type="date"
              value={customDate}
              onChange={(e) => handleCustomDate(e.target.value)}
              className="px-2 py-1 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
        </div>

        {/* 已选日期显示 */}
        {(selectedDate || customDate) && (
          <div className="text-sm text-primary-600">
            📅 {selectedDate || (customDate && formatRelativeDate(customDate))}
          </div>
        )}

        {/* 提交按钮 */}
        <button
          type="submit"
          disabled={!title.trim()}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          添加任务
        </button>
      </div>
    </form>
  )
}

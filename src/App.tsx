import { TodoInput } from './components/TodoInput'
import { TodoList } from './components/TodoList'
import { UndoToast } from './components/UndoToast'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 py-8 px-4">
      <div className="max-w-xl mx-auto">
        {/* 标题 */}
        <header className="text-center mb-8 relative">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-20 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full opacity-10 blur-2xl" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 bg-clip-text text-transparent mb-3 relative">
            待办事项
          </h1>
          <p className="text-gray-400 text-sm tracking-wide">
            简洁高效 · 专注当下
          </p>
        </header>

        {/* 输入区域 */}
        <TodoInput />

        {/* 任务列表 */}
        <TodoList />

        {/* 撤销提示 */}
        <UndoToast />
      </div>
    </div>
  )
}

export default App

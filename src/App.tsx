import { TodoInput } from './components/TodoInput'
import { TodoList } from './components/TodoList'
import { UndoToast } from './components/UndoToast'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-xl mx-auto">
        {/* 标题 */}
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            ✅ 待办事项
          </h1>
          <p className="text-gray-500 text-sm">
            简洁高效，专注当下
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

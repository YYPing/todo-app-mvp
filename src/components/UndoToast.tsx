import { useUndo } from '../hooks/useUndo'

export function UndoToast() {
  const { canUndo, remainingTime, undo, dismiss } = useUndo()

  if (!canUndo) return null

  // 进度条宽度百分比（5秒 = 100%）
  const progressPercent = (remainingTime / 5) * 100

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
      <div className="bg-gray-800 text-white rounded-lg shadow-lg overflow-hidden min-w-[280px]">
        {/* 内容区 */}
        <div className="flex items-center justify-between px-4 py-3">
          <span className="text-sm">任务已删除</span>
          <div className="flex items-center gap-2">
            <button
              onClick={undo}
              className="text-primary-400 hover:text-primary-300 text-sm font-medium transition-colors"
            >
              撤销
            </button>
            <button
              onClick={dismiss}
              className="text-gray-400 hover:text-gray-300 transition-colors"
              aria-label="关闭"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        {/* 进度条 */}
        <div className="h-1 bg-gray-700">
          <div
            className="h-full bg-primary-500 transition-all duration-1000 ease-linear"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  )
}

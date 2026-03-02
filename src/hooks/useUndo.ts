/**
 * 撤销删除 Hook
 * 提供 5 秒撤销倒计时功能
 */

import { useEffect, useRef, useCallback } from 'react'
import { useTodoStore } from '../store/todoStore'

const UNDO_TIMEOUT = 5000 // 5 秒

interface UseUndoReturn {
  /** 是否可撤销 */
  canUndo: boolean
  /** 剩余时间（秒） */
  remainingTime: number
  /** 执行撤销 */
  undo: () => void
  /** 清除撤销状态 */
  dismiss: () => void
}

export function useUndo(): UseUndoReturn {
  const recentlyDeleted = useTodoStore((state) => state.recentlyDeleted)
  const undoDelete = useTodoStore((state) => state.undoDelete)
  const clearDeleted = useTodoStore((state) => state.clearDeleted)
  
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null)
  
  // 用于触发重渲染的剩余时间
  let remainingTime = 0
  if (recentlyDeleted) {
    const elapsed = Date.now() - recentlyDeleted.deletedAt
    remainingTime = Math.max(0, Math.ceil((UNDO_TIMEOUT - elapsed) / 1000))
  }

  const undo = useCallback(() => {
    undoDelete()
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
    if (countdownRef.current) {
      clearInterval(countdownRef.current)
      countdownRef.current = null
    }
  }, [undoDelete])

  const dismiss = useCallback(() => {
    clearDeleted()
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
    if (countdownRef.current) {
      clearInterval(countdownRef.current)
      countdownRef.current = null
    }
  }, [clearDeleted])

  useEffect(() => {
    if (!recentlyDeleted) {
      // 清理定时器
      if (timerRef.current) {
        clearTimeout(timerRef.current)
        timerRef.current = null
      }
      if (countdownRef.current) {
        clearInterval(countdownRef.current)
        countdownRef.current = null
      }
      return
    }

    // 设置自动清除定时器
    timerRef.current = setTimeout(() => {
      clearDeleted()
    }, UNDO_TIMEOUT)

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
      if (countdownRef.current) {
        clearInterval(countdownRef.current)
      }
    }
  }, [recentlyDeleted, clearDeleted])

  return {
    canUndo: !!recentlyDeleted,
    remainingTime,
    undo,
    dismiss,
  }
}

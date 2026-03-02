import { format, isAfter, isBefore, startOfDay, endOfDay, addDays, addWeeks } from 'date-fns'
import { zhCN } from 'date-fns/locale'

/**
 * 格式化日期显示
 */
export function formatDate(date: string | Date, formatStr: string = 'yyyy-MM-dd'): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return format(d, formatStr, { locale: zhCN })
}

/**
 * 格式化相对日期（今天、明天等）
 */
export function formatRelativeDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  const today = startOfDay(new Date())
  const targetDay = startOfDay(d)
  
  const diffDays = Math.round((targetDay.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) return '今天'
  if (diffDays === 1) return '明天'
  if (diffDays === -1) return '昨天'
  if (diffDays > 0 && diffDays <= 7) return `${diffDays}天后`
  if (diffDays < 0 && diffDays >= -7) return `${Math.abs(diffDays)}天前`
  
  return formatDate(d, 'MM月dd日')
}

/**
 * 检查是否已过期
 */
export function isOverdue(date: string | Date): boolean {
  const d = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  return isBefore(endOfDay(d), now)
}

/**
 * 检查是否今天到期
 */
export function isDueToday(date: string | Date): boolean {
  const d = typeof date === 'string' ? new Date(date) : date
  const today = new Date()
  return format(d, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd')
}

/**
 * 获取快速日期选项
 */
export function getQuickDate(option: 'today' | 'tomorrow' | 'nextWeek'): Date {
  const now = new Date()
  
  switch (option) {
    case 'today':
      return now
    case 'tomorrow':
      return addDays(now, 1)
    case 'nextWeek':
      return addWeeks(now, 1)
    default:
      return now
  }
}

/**
 * 获取快速日期选项列表
 */
export function getQuickDateOptions() {
  return [
    { label: '今天', value: getQuickDate('today').toISOString() },
    { label: '明天', value: getQuickDate('tomorrow').toISOString() },
    { label: '下周', value: getQuickDate('nextWeek').toISOString() },
  ]
}

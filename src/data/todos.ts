import type { TodoItem } from '@/types'

export const mockTodos: TodoItem[] = [
  {
    id: '1',
    type: 'followup',
    typeText: '跟进回访',
    title: '跟进张小姐双眼皮方案',
    customerId: '1',
    customerName: '张小姐',
    time: '10:00',
    priority: 'high',
    completed: false,
    description: '发送案例对比图，确认到院时间'
  },
  {
    id: '2',
    type: 'appointment',
    typeText: '预约提醒',
    title: '赵女士到院面诊',
    customerId: '6',
    customerName: '赵女士',
    time: '14:00',
    priority: 'high',
    completed: false,
    description: '吸脂塑形面诊，安排医生对接'
  },
  {
    id: '3',
    type: 'remind',
    typeText: '未回复提醒',
    title: '陈女士未回复消息',
    customerId: '4',
    customerName: '陈女士',
    time: '今日',
    priority: 'medium',
    completed: false,
    description: '已发送项目资料，24小时未回复'
  },
  {
    id: '4',
    type: 'followup',
    typeText: '术后关怀',
    title: '王小姐术后关怀',
    customerId: '3',
    customerName: '王小姐',
    time: '今日',
    priority: 'medium',
    completed: true,
    description: '玻尿酸填充术后第3天关怀'
  },
  {
    id: '5',
    type: 'review',
    typeText: '复诊提醒',
    title: '周女士复诊',
    customerId: '8',
    customerName: '周女士',
    time: '16:00',
    priority: 'low',
    completed: false,
    description: '自体脂肪填充术后一周复诊'
  },
  {
    id: '6',
    type: 'followup',
    typeText: '跟进回访',
    title: '孙小姐皮秒方案确认',
    customerId: '7',
    customerName: '孙小姐',
    time: '明日',
    priority: 'medium',
    completed: false,
    description: '发送皮秒祛斑案例对比'
  }
]

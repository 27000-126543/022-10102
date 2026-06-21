import type { Appointment } from '@/types'

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    customerId: '6',
    customerName: '赵女士',
    customerPhone: '134****2345',
    avatar: 'https://picsum.photos/id/64/200/200',
    date: '2024-06-22',
    time: '14:00',
    type: '首次面诊',
    status: 'pending',
    statusText: '待到院',
    project: '吸脂塑形',
    note: '预约王医生'
  },
  {
    id: '2',
    customerId: '8',
    customerName: '周女士',
    customerPhone: '132****0123',
    avatar: 'https://picsum.photos/id/177/200/200',
    date: '2024-06-22',
    time: '16:00',
    type: '术后复诊',
    status: 'pending',
    statusText: '待到院',
    project: '自体脂肪填充',
    note: '术后一周复查'
  },
  {
    id: '3',
    customerId: '2',
    customerName: '李女士',
    customerPhone: '139****5678',
    avatar: 'https://picsum.photos/id/91/200/200',
    date: '2024-06-23',
    time: '15:00',
    type: '二次到院',
    status: 'pending',
    statusText: '待到院',
    project: '热玛吉 + 光子嫩肤',
    note: '谈价格方案'
  },
  {
    id: '4',
    customerId: '1',
    customerName: '张小姐',
    customerPhone: '138****1234',
    avatar: 'https://picsum.photos/id/64/200/200',
    date: '2024-06-23',
    time: '10:00',
    type: '首次面诊',
    status: 'pending',
    statusText: '待到院',
    project: '双眼皮 + 隆鼻',
    note: '带朋友一起来'
  },
  {
    id: '5',
    customerId: '10',
    customerName: '郑女士',
    customerPhone: '130****8901',
    avatar: 'https://picsum.photos/id/1027/200/200',
    date: '2024-06-25',
    time: '10:00',
    type: '首次面诊',
    status: 'pending',
    statusText: '待到院',
    project: '水光针体验',
    note: ''
  }
]

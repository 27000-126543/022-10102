export type CustomerStatus = 'new' | 'intention' | 'visited' | 'dealed' | 'lost'
export type EmotionTag = 'positive' | 'hesitant' | 'resistant' | 'neutral'
export type TodoType = 'followup' | 'remind' | 'appointment' | 'review'

export interface Customer {
  id: string
  name: string
  phone: string
  avatar: string
  source: string
  status: CustomerStatus
  statusText: string
  emotion?: EmotionTag
  emotionText?: string
  projects: string[]
  budget?: string
  lastContact: string
  nextContact?: string
  concerns: string[]
  notes: string
  createdAt: string
  dealAmount?: number
}

export interface TodoItem {
  id: string
  type: TodoType
  typeText: string
  title: string
  customerId?: string
  customerName?: string
  time: string
  priority: 'high' | 'medium' | 'low'
  completed: boolean
  description?: string
}

export interface Appointment {
  id: string
  customerId: string
  customerName: string
  customerPhone: string
  avatar: string
  date: string
  time: string
  type: string
  status: 'pending' | 'arrived' | 'cancelled'
  statusText: string
  project: string
  note?: string
}

export interface MaterialCategory {
  id: string
  name: string
  count: number
  color: string
}

export interface MaterialItem {
  id: string
  categoryId: string
  title: string
  thumbnail: string
  tags: string[]
  isFavorite: boolean
  sendCount: number
  description?: string
}

export interface MessageTemplate {
  id: string
  title: string
  content: string
  type: 'postcare' | 'followup' | 'remind' | 'greeting'
  usageCount: number
}

export interface VoiceRecord {
  id: string
  customerId: string
  customerName: string
  duration: number
  durationText: string
  createdAt: string
  transcription: string
  summary: {
    demand: string
    budget: string
    concern: string
    nextStep: string
  }
}

export interface PerformanceData {
  monthTarget: number
  monthDone: number
  weekTarget: number
  weekDone: number
  todayDeals: number
  dealCount: number
  customerCount: number
  visitCount: number
  dailyData: { date: string; amount: number }[]
}

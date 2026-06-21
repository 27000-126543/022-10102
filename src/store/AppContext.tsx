import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'
import Taro from '@tarojs/taro'
import type { Customer, TodoItem, Appointment, MaterialItem, CustomerStatus, EmotionTag } from '@/types'
import { STATUS_MAP, EMOTION_MAP } from '@/types'
import { mockCustomers } from '@/data/customers'
import { mockTodos } from '@/data/todos'
import { mockAppointments } from '@/data/appointments'
import { mockMaterials } from '@/data/materials'

const STORAGE_KEYS = {
  customers: 'app_customers',
  todos: 'app_todos',
  appointments: 'app_appointments',
  materials: 'app_materials',
  initialized: 'app_initialized'
}

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = Taro.getStorageSync(key)
    if (raw) return JSON.parse(raw)
  } catch (e) {}
  return fallback
}

function saveStorage(key: string, data: any) {
  try {
    Taro.setStorageSync(key, JSON.stringify(data))
  } catch (e) {}
}

function initCustomers(): Customer[] {
  return mockCustomers.map(c => ({
    ...c,
    followUpRecords: c.followUpRecords || []
  }))
}

interface AppState {
  customers: Customer[]
  todos: TodoItem[]
  appointments: Appointment[]
  materials: MaterialItem[]
}

interface AppActions {
  addCustomer: (customer: Omit<Customer, 'id' | 'status' | 'statusText' | 'emotion' | 'emotionText' | 'lastContact' | 'concerns' | 'notes' | 'createdAt' | 'followUpRecords'>) => Customer
  updateCustomer: (id: string, updates: Partial<Customer>) => void
  addTodo: (todo: Omit<TodoItem, 'id'>) => void
  toggleTodo: (id: string) => void
  addAppointment: (appointment: Omit<Appointment, 'id' | 'status' | 'statusText'>) => void
  toggleMaterialFavorite: (id: string) => void
  addFollowUpRecord: (customerId: string, record: { type: 'voice' | 'template' | 'manual'; content: string; summary?: any; templateTitle?: string }) => void
  getCustomer: (id: string) => Customer | undefined
}

const AppContext = createContext<(AppState & AppActions) | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [customers, setCustomers] = useState<Customer[]>(() => {
    const initialized = Taro.getStorageSync(STORAGE_KEYS.initialized)
    if (initialized) return loadStorage(STORAGE_KEYS.customers, initCustomers())
    const data = initCustomers()
    saveStorage(STORAGE_KEYS.customers, data)
    Taro.setStorageSync(STORAGE_KEYS.initialized, 'true')
    return data
  })
  const [todos, setTodos] = useState<TodoItem[]>(() => loadStorage(STORAGE_KEYS.todos, mockTodos))
  const [appointments, setAppointments] = useState<Appointment[]>(() => loadStorage(STORAGE_KEYS.appointments, mockAppointments))
  const [materials, setMaterials] = useState<MaterialItem[]>(() => loadStorage(STORAGE_KEYS.materials, mockMaterials))

  useEffect(() => { saveStorage(STORAGE_KEYS.customers, customers) }, [customers])
  useEffect(() => { saveStorage(STORAGE_KEYS.todos, todos) }, [todos])
  useEffect(() => { saveStorage(STORAGE_KEYS.appointments, appointments) }, [appointments])
  useEffect(() => { saveStorage(STORAGE_KEYS.materials, materials) }, [materials])

  const addCustomer = useCallback((input: Omit<Customer, 'id' | 'status' | 'statusText' | 'emotion' | 'emotionText' | 'lastContact' | 'concerns' | 'notes' | 'createdAt' | 'followUpRecords'>): Customer => {
    const newCustomer: Customer = {
      ...input,
      id: Date.now().toString(),
      status: 'new',
      statusText: STATUS_MAP.new,
      emotion: 'neutral',
      emotionText: EMOTION_MAP.neutral,
      lastContact: new Date().toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(/\//g, '-'),
      concerns: [],
      notes: '',
      createdAt: new Date().toISOString().slice(0, 10),
      followUpRecords: []
    }
    setCustomers(prev => [newCustomer, ...prev])
    return newCustomer
  }, [])

  const updateCustomer = useCallback((id: string, updates: Partial<Customer>) => {
    setCustomers(prev => prev.map(c => {
      if (c.id !== id) return c
      const updated = { ...c, ...updates }
      if (updates.status) {
        updated.statusText = STATUS_MAP[updates.status]
      }
      if (updates.emotion) {
        updated.emotionText = EMOTION_MAP[updates.emotion]
      }
      return updated
    }))
  }, [])

  const addTodo = useCallback((input: Omit<TodoItem, 'id'>) => {
    const newTodo: TodoItem = {
      ...input,
      id: Date.now().toString()
    }
    setTodos(prev => [newTodo, ...prev])
  }, [])

  const toggleTodo = useCallback((id: string) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }, [])

  const addAppointment = useCallback((input: Omit<Appointment, 'id' | 'status' | 'statusText'>) => {
    const newAppointment: Appointment = {
      ...input,
      id: Date.now().toString(),
      status: 'pending',
      statusText: '待到院'
    }
    setAppointments(prev => [newAppointment, ...prev])

    if (input.customerId) {
      updateCustomer(input.customerId, {
        nextContact: `${input.date} ${input.time}`
      })
    }

    addTodo({
      type: 'appointment',
      typeText: '预约提醒',
      title: `${input.customerName} ${input.type}`,
      customerId: input.customerId,
      customerName: input.customerName,
      time: `${input.date.slice(5)} ${input.time}`,
      priority: 'high',
      completed: false,
      description: input.note || `${input.project} ${input.type}`
    })
  }, [updateCustomer, addTodo])

  const toggleMaterialFavorite = useCallback((id: string) => {
    setMaterials(prev => prev.map(m =>
      m.id === id ? { ...m, isFavorite: !m.isFavorite } : m
    ))
  }, [])

  const addFollowUpRecord = useCallback((customerId: string, record: { type: 'voice' | 'template' | 'manual'; content: string; summary?: any; templateTitle?: string }) => {
    setCustomers(prev => prev.map(c => {
      if (c.id !== customerId) return c
      return {
        ...c,
        lastContact: new Date().toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(/\//g, '-'),
        followUpRecords: [
          {
            id: Date.now().toString(),
            ...record,
            createdAt: new Date().toLocaleString('zh-CN')
          },
          ...c.followUpRecords
        ]
      }
    }))
  }, [])

  const getCustomer = useCallback((id: string) => {
    return customers.find(c => c.id === id)
  }, [customers])

  return (
    <AppContext.Provider value={{
      customers, todos, appointments, materials,
      addCustomer, updateCustomer, addTodo, toggleTodo, addAppointment, toggleMaterialFavorite, addFollowUpRecord, getCustomer
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppStore() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppStore must be used within AppProvider')
  return ctx
}

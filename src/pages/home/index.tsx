import React, { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import classnames from 'classnames'
import PageHeader from '@/components/PageHeader'
import QuickAction from '@/components/QuickAction'
import TodoItemComponent from '@/components/TodoItem'
import { mockTodos } from '@/data/todos'
import type { TodoItem } from '@/types'
import styles from './index.module.scss'

const HomePage: React.FC = () => {
  const [todos, setTodos] = useState<TodoItem[]>(mockTodos)
  const [filter, setFilter] = useState<'all' | 'pending' | 'done'>('all')

  const toggleTodo = (id: string) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const filteredTodos = todos.filter(t => {
    if (filter === 'pending') return !t.completed
    if (filter === 'done') return t.completed
    return true
  })

  const pendingCount = todos.filter(t => !t.completed).length
  const todayDeals = 50800
  const todayVisits = 3

  const handleScan = () => {
    Taro.showToast({ title: '扫码添加客户', icon: 'none' })
  }

  const handleAddCustomer = () => {
    Taro.navigateTo({ url: '/pages/customer-add/index' })
  }

  const handleVoice = () => {
    Taro.navigateTo({ url: '/pages/voice-record/index' })
  }

  const handleAppointment = () => {
    Taro.navigateTo({ url: '/pages/appointment-set/index' })
  }

  return (
    <ScrollView className={styles.page} scrollY enablePullDownRefresh>
      <PageHeader
        title="今日待办"
        subtitle="6月22日 星期六"
        rightActions={[{ icon: '🔔' }]}
      />

      <View className={styles.summaryCard}>
        <Text className={styles.summaryTitle}>今日业绩概览</Text>
        <View className={styles.summaryRow}>
          <View>
            <Text className={styles.todayAmount}>¥{todayDeals.toLocaleString()}</Text>
            <View className={styles.todayLabel}>今日成交</View>
          </View>
          <View className={styles.summaryStats}>
            <View className={styles.statItem}>
              <Text className={styles.statValue}>{todayVisits}</Text>
              <View className={styles.statLabel}>到院数</View>
            </View>
            <View className={styles.statItem}>
              <Text className={styles.statValue}>{pendingCount}</Text>
              <View className={styles.statLabel}>待办数</View>
            </View>
          </View>
        </View>
      </View>

      <View className={styles.quickActions}>
        <QuickAction icon="📷" label="扫码加客" bgColor="#A855F7" onClick={handleScan} />
        <QuickAction icon="➕" label="新建客户" bgColor="#F472B6" onClick={handleAddCustomer} />
        <QuickAction icon="🎙️" label="语音记录" bgColor="#10B981" onClick={handleVoice} />
        <QuickAction icon="📅" label="预约设置" bgColor="#3B82F6" onClick={handleAppointment} />
      </View>

      {pendingCount > 0 && (
        <View className={styles.unreadCard}>
          <View className={styles.unreadInfo}>
            <Text className={styles.unreadTitle}>您有 {pendingCount} 位客户待跟进</Text>
            <Text className={styles.unreadDesc}>及时跟进提升转化率</Text>
          </View>
          <Text className={styles.unreadBtn}>立即处理</Text>
        </View>
      )}

      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>待办事项</Text>
          <Text className={styles.sectionMore}>查看全部</Text>
        </View>

        <View className={styles.todoFilter}>
          <View
            className={classnames(styles.filterBtn, filter === 'all' && styles.active)}
            onClick={() => setFilter('all')}
          >
            全部
          </View>
          <View
            className={classnames(styles.filterBtn, filter === 'pending' && styles.active)}
            onClick={() => setFilter('pending')}
          >
            待完成
          </View>
          <View
            className={classnames(styles.filterBtn, filter === 'done' && styles.active)}
            onClick={() => setFilter('done')}
          >
            已完成
          </View>
        </View>

        {filteredTodos.map(item => (
          <TodoItemComponent
            key={item.id}
            item={item}
            onToggle={toggleTodo}
          />
        ))}
      </View>
    </ScrollView>
  )
}

export default HomePage

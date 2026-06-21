import React, { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import classnames from 'classnames'
import { useAppStore } from '@/store/AppContext'
import PageHeader from '@/components/PageHeader'
import AppointmentCard from '@/components/AppointmentCard'
import styles from './index.module.scss'

const DATE_TABS = [
  { key: 'today', label: '今天', date: '2024-06-22' },
  { key: 'tomorrow', label: '明天', date: '2024-06-23' },
  { key: 'week', label: '本周', date: null }
]

const AppointmentsPage: React.FC = () => {
  const { appointments, customers } = useAppStore()
  const [activeTab, setActiveTab] = useState('today')

  const today = appointments.filter(a => a.date === '2024-06-22')
  const tomorrow = appointments.filter(a => a.date === '2024-06-23')
  const week = appointments

  const displayList = activeTab === 'today' ? today : activeTab === 'tomorrow' ? tomorrow : week

  const handleAdd = () => {
    if (customers.length > 0) {
      Taro.navigateTo({ url: `/pages/appointment-set/index?customerId=${customers[0].id}` })
    }
  }

  return (
    <ScrollView className={styles.page} scrollY>
      <PageHeader
        title="预约提醒"
        subtitle={`本周 ${week.length} 个预约`}
        rightActions={[{ icon: '📋' }]}
      />

      <View className={styles.dateTabs}>
        {DATE_TABS.map(tab => {
          const count = tab.date
            ? appointments.filter(a => a.date === tab.date).length
            : week.length
          return (
            <View
              key={tab.key}
              className={classnames(styles.dateTab, activeTab === tab.key && styles.active)}
              onClick={() => setActiveTab(tab.key)}
            >
              <Text className={styles.dateNum}>{tab.key === 'today' ? '22' : tab.key === 'tomorrow' ? '23' : '5'}</Text>
              <View className={styles.dateLabel}>{tab.label} · {count}</View>
            </View>
          )
        })}
      </View>

      {today.length > 0 && (
        <View className={styles.reminderBanner}>
          <View className={styles.reminderIcon}>⏰</View>
          <View className={styles.reminderText}>
            <Text className={styles.reminderTitle}>今日有 {today.length} 个预约</Text>
            <Text className={styles.reminderDesc}>请提前确认客户到院时间</Text>
          </View>
        </View>
      )}

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>预约列表</Text>
      </View>

      <View className={styles.appointmentList}>
        {displayList.length > 0 ? (
          displayList.map(item => (
            <AppointmentCard key={item.id} appointment={item} />
          ))
        ) : (
          <View style={{ textAlign: 'center', padding: '60rpx', color: '#9CA3AF', fontSize: '28rpx' }}>
            暂无预约
          </View>
        )}
      </View>

      <View className={styles.addAppointment} onClick={handleAdd}>
        <Text>+</Text>
      </View>
    </ScrollView>
  )
}

export default AppointmentsPage

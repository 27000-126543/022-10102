import React, { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import classnames from 'classnames'
import PageHeader from '@/components/PageHeader'
import AppointmentCard from '@/components/AppointmentCard'
import { mockAppointments } from '@/data/appointments'
import type { Appointment } from '@/types'
import styles from './index.module.scss'

const DATE_TABS = [
  { key: 'today', label: '今天', num: '22', count: 2 },
  { key: 'tomorrow', label: '明天', num: '23', count: 2 },
  { key: 'week', label: '本周', num: '5', count: 5 }
]

const AppointmentsPage: React.FC = () => {
  const [appointments] = useState<Appointment[]>(mockAppointments)
  const [activeTab, setActiveTab] = useState('today')

  const today = appointments.filter(a => a.date === '2024-06-22')
  const tomorrow = appointments.filter(a => a.date === '2024-06-23')
  const week = appointments

  const displayList = activeTab === 'today' ? today : activeTab === 'tomorrow' ? tomorrow : week

  const handleAdd = () => {
    Taro.navigateTo({ url: '/pages/appointment-set/index' })
  }

  return (
    <ScrollView className={styles.page} scrollY>
      <PageHeader
        title="预约提醒"
        subtitle="本周 5 个预约"
        rightActions={[{ icon: '📋' }]}
      />

      <View className={styles.dateTabs}>
        {DATE_TABS.map(tab => (
          <View
            key={tab.key}
            className={classnames(styles.dateTab, activeTab === tab.key && styles.active)}
            onClick={() => setActiveTab(tab.key)}
          >
            <Text className={styles.dateNum}>{tab.num}</Text>
            <View className={styles.dateLabel}>{tab.label} · {tab.count}</View>
          </View>
        ))}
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
        {displayList.map(item => (
          <AppointmentCard key={item.id} appointment={item} />
        ))}
      </View>

      <View className={styles.addAppointment} onClick={handleAdd}>
        <Text>+</Text>
      </View>
    </ScrollView>
  )
}

export default AppointmentsPage

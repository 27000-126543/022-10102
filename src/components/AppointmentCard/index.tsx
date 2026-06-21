import React from 'react'
import { View, Text, Image, Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import StatusTag from '../StatusTag'
import classnames from 'classnames'
import type { Appointment } from '@/types'
import styles from './index.module.scss'

interface AppointmentCardProps {
  appointment: Appointment
}

const AppointmentCard: React.FC<AppointmentCardProps> = ({ appointment }) => {
  const handleCall = () => {
    Taro.makePhoneCall({ phoneNumber: appointment.customerPhone })
  }

  const handleSendRoute = () => {
    Taro.showToast({ title: '已发送到院路线', icon: 'success' })
  }

  const handleConfirm = () => {
    Taro.showToast({ title: '已确认到院', icon: 'success' })
  }

  const statusType = appointment.status === 'arrived' ? 'dealed' : appointment.status === 'cancelled' ? 'lost' : 'intention'

  return (
    <View className={styles.card}>
      <View className={styles.header}>
        <View>
          <Text className={styles.date}>{appointment.date.slice(5)}</Text>
          <Text className={styles.time}> {appointment.time}</Text>
        </View>
        <StatusTag type={statusType as any} text={appointment.statusText} />
      </View>

      <View className={styles.body}>
        <Image className={styles.avatar} src={appointment.avatar} mode="aspectFill" />
        <View className={styles.info}>
          <View className={styles.nameRow}>
            <Text className={styles.name}>{appointment.customerName}</Text>
            <Text className={styles.type}>{appointment.type}</Text>
          </View>
          <Text className={styles.project}>{appointment.project}</Text>
          {appointment.note && (
            <Text className={styles.type}>备注：{appointment.note}</Text>
          )}
        </View>
      </View>

      <View className={styles.footer}>
        <Button className={classnames(styles.btn, styles.outline)} onClick={handleSendRoute}>
          发送路线
        </Button>
        <Button className={classnames(styles.btn, styles.outline)} onClick={handleCall}>
          电话联系
        </Button>
        <Button className={classnames(styles.btn, styles.primary)} onClick={handleConfirm}>
          确认到院
        </Button>
      </View>
    </View>
  )
}

export default AppointmentCard

import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import StatusTag from '../StatusTag'
import type { Customer } from '@/types'
import styles from './index.module.scss'

interface CustomerCardProps {
  customer: Customer
  onClick?: () => void
}

const CustomerCard: React.FC<CustomerCardProps> = ({ customer, onClick }) => {
  const goDetail = () => {
    if (onClick) {
      onClick()
    } else {
      Taro.navigateTo({
        url: `/pages/customer-detail/index?id=${customer.id}`
      })
    }
  }

  const emotionType = customer.emotion ? (`emotion-${customer.emotion}` as const) : null

  return (
    <View className={styles.card} onClick={goDetail}>
      <View className={styles.header}>
        <Image className={styles.avatar} src={customer.avatar} mode="aspectFill" />
        <View className={styles.info}>
          <View className={styles.nameRow}>
            <Text className={styles.name}>{customer.name}</Text>
            <StatusTag type={customer.status} text={customer.statusText} />
            {emotionType && customer.emotionText && (
              <StatusTag type={emotionType} text={customer.emotionText} />
            )}
          </View>
          <Text className={styles.phone}>{customer.phone}</Text>
          <View className={styles.meta}>
            <Text className={styles.source}>{customer.source}</Text>
            {customer.budget && (
              <Text className={styles.source}>预算：{customer.budget}</Text>
            )}
          </View>
        </View>
      </View>

      {customer.projects.length > 0 && (
        <View className={styles.projects}>
          {customer.projects.map((p, i) => (
            <Text key={i} className={styles.projectTag}>{p}</Text>
          ))}
        </View>
      )}

      <View className={styles.footer}>
        <Text className={styles.lastContact}>上次联系：{customer.lastContact}</Text>
        {customer.nextContact && (
          <View className={styles.nextContact}>
            <Text>⏰</Text>
            <Text>下次：{customer.nextContact}</Text>
          </View>
        )}
      </View>
    </View>
  )
}

export default CustomerCard

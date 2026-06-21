import React, { useState } from 'react'
import { View, Text, Image, ScrollView, Button } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import classnames from 'classnames'
import StatusTag from '@/components/StatusTag'
import { mockCustomers } from '@/data/customers'
import type { CustomerStatus } from '@/types'
import styles from './index.module.scss'

const STATUS_FLOW: { key: CustomerStatus; label: string }[] = [
  { key: 'new', label: '新客' },
  { key: 'intention', label: '意向' },
  { key: 'visited', label: '到院' },
  { key: 'dealed', label: '成交' }
]

const CustomerDetailPage: React.FC = () => {
  const router = useRouter()
  const customerId = router.params.id || '1'
  const customer = mockCustomers.find(c => c.id === customerId) || mockCustomers[0]
  const [currentStatus, setCurrentStatus] = useState<CustomerStatus>(customer.status)

  const handleCall = () => {
    Taro.makePhoneCall({ phoneNumber: customer.phone })
  }

  const handleVoice = () => {
    Taro.navigateTo({ url: `/pages/voice-record/index?customerId=${customer.id}` })
  }

  const handleAppointment = () => {
    Taro.navigateTo({ url: `/pages/appointment-set/index?customerId=${customer.id}` })
  }

  const emotionType = customer.emotion ? (`emotion-${customer.emotion}` as const) : null

  if (!customer) return null

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.profileHeader}>
        <View className={styles.profileTop}>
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
            <View className={styles.tags}>
              <Text className={styles.tag}>{customer.source}</Text>
              {customer.budget && <Text className={styles.tag}>预算：{customer.budget}</Text>}
            </View>
          </View>
        </View>

        <View className={styles.infoGrid}>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>添加时间</Text>
            <Text className={styles.infoValue}>{customer.createdAt}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>上次联系</Text>
            <Text className={styles.infoValue}>{customer.lastContact}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>下次联系</Text>
            <Text className={styles.infoValue}>{customer.nextContact || '未设置'}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>成交金额</Text>
            <Text className={styles.infoValue}>
              {customer.dealAmount ? `¥${customer.dealAmount.toLocaleString()}` : '--'}
            </Text>
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>客户状态</Text>
        <View className={styles.statusBar}>
          {STATUS_FLOW.map(s => (
            <View
              key={s.key}
              className={classnames(styles.statusItem, currentStatus === s.key && styles.active)}
              onClick={() => setCurrentStatus(s.key)}
            >
              <Text className={styles.statusItemLabel}>{s.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>咨询项目</Text>
        <View className={styles.card}>
          <View className={styles.projectList}>
            {customer.projects.map((p, i) => (
              <Text key={i} className={styles.projectTag}>{p}</Text>
            ))}
          </View>
        </View>
      </View>

      {customer.concerns.length > 0 && (
        <View className={styles.section}>
          <Text className={styles.sectionTitle}>术前顾虑</Text>
          <View className={styles.card}>
            <View className={styles.concernList}>
              {customer.concerns.map((c, i) => (
                <View key={i} className={styles.concernItem}>
                  <View className={styles.concernCheck}>!</View>
                  <Text>{c}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      )}

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>跟进备注</Text>
        <View className={styles.card}>
          <Text className={styles.noteText}>{customer.notes || '暂无备注'}</Text>
        </View>
      </View>

      <View className={styles.bottomBar}>
        <Button className={classnames(styles.btn, styles.outline)} onClick={handleCall}>
          📞 电话
        </Button>
        <Button className={classnames(styles.btn, styles.outline)} onClick={handleVoice}>
          🎙️ 语音
        </Button>
        <Button className={classnames(styles.btn, styles.primary)} onClick={handleAppointment}>
          📅 设置预约
        </Button>
      </View>
    </ScrollView>
  )
}

export default CustomerDetailPage

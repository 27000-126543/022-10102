import React from 'react'
import { View, Text, ScrollView, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useAppStore } from '@/store/AppContext'
import PageHeader from '@/components/PageHeader'
import styles from './index.module.scss'

const MENUS = [
  { icon: '🎙️', label: '语音记录', bg: '#A855F7', path: '/pages/voice-record/index' },
  { icon: '📝', label: '成交记录', bg: '#10B981', badge: '' },
  { icon: '💬', label: '术后关怀', bg: '#F472B6', badge: '' },
  { icon: '📊', label: '数据报表', bg: '#3B82F6', badge: '' },
  { icon: '⚙️', label: '设置', bg: '#6B7280', badge: '' }
]

const MinePage: React.FC = () => {
  const { customers } = useAppStore()

  const monthDone = customers
    .filter(c => c.status === 'dealed' && c.dealAmount)
    .reduce((sum, c) => sum + (c.dealAmount || 0), 0)
  const monthTarget = 300000
  const percent = monthTarget > 0 ? Math.round((monthDone / monthTarget) * 100) : 0
  const dealCount = customers.filter(c => c.status === 'dealed').length
  const visitCount = customers.filter(c => c.status === 'visited' || c.status === 'dealed').length

  const handleMenuClick = (path?: string) => {
    if (path) {
      if (customers.length > 0) {
        Taro.navigateTo({ url: `${path}?customerId=${customers[0].id}` })
      }
    } else {
      Taro.showToast({ title: '功能开发中', icon: 'none' })
    }
  }

  return (
    <ScrollView className={styles.page} scrollY>
      <PageHeader
        title="我的"
        rightActions={[{ icon: '⚙️' }]}
      />

      <View className={styles.profileCard}>
        <Image
          className={styles.avatar}
          src="https://picsum.photos/id/64/200/200"
          mode="aspectFill"
        />
        <View className={styles.profileInfo}>
          <Text className={styles.name}>李小美</Text>
          <Text className={styles.title}>高级医美顾问 · 金牌咨询师</Text>
        </View>
      </View>

      <View className={styles.targetSection}>
        <View className={styles.targetHeader}>
          <Text className={styles.targetTitle}>月度业绩目标</Text>
          <Text className={styles.targetMonth}>2024年6月</Text>
        </View>

        <View className={styles.targetProgress}>
          <View className={styles.progressRow}>
            <Text className={styles.progressAmount}>¥{monthDone.toLocaleString()}</Text>
            <Text className={styles.progressTarget}>目标 ¥{monthTarget.toLocaleString()}</Text>
          </View>
          <View className={styles.progressBar}>
            <View className={styles.progressFill} style={{ width: `${Math.min(percent, 100)}%` }} />
          </View>
          <View className={styles.progressPercent}>完成度 {percent}%</View>
        </View>

        <View className={styles.targetStats}>
          <View className={styles.targetStatItem}>
            <Text className={styles.targetStatNum}>{dealCount}</Text>
            <View className={styles.targetStatLabel}>成交数</View>
          </View>
          <View className={styles.targetStatItem}>
            <Text className={styles.targetStatNum}>{visitCount}</Text>
            <View className={styles.targetStatLabel}>到院数</View>
          </View>
          <View className={styles.targetStatItem}>
            <Text className={styles.targetStatNum}>{customers.length}</Text>
            <View className={styles.targetStatLabel}>总客数</View>
          </View>
        </View>
      </View>

      <View className={styles.menuList}>
        {MENUS.map((menu, i) => (
          <View key={i} className={styles.menuItem} onClick={() => handleMenuClick(menu.path)}>
            <View className={styles.menuIcon} style={{ background: menu.bg }}>
              <Text>{menu.icon}</Text>
            </View>
            <Text className={styles.menuText}>{menu.label}</Text>
            {menu.badge && <Text className={styles.menuBadge}>{menu.badge}</Text>}
            <Text className={styles.menuArrow}>›</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  )
}

export default MinePage

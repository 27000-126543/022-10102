import React from 'react'
import { View, Text, ScrollView, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import PageHeader from '@/components/PageHeader'
import styles from './index.module.scss'

const MENUS = [
  { icon: '🎙️', label: '语音记录', bg: '#A855F7', path: '/pages/voice-record/index' },
  { icon: '📝', label: '成交记录', bg: '#10B981', badge: '' },
  { icon: '💬', label: '术后关怀', bg: '#F472B6', badge: '3' },
  { icon: '📊', label: '数据报表', bg: '#3B82F6', badge: '' },
  { icon: '⚙️', label: '设置', bg: '#6B7280', badge: '' }
]

const MinePage: React.FC = () => {
  const monthDone = 186800
  const monthTarget = 300000
  const percent = Math.round((monthDone / monthTarget) * 100)
  const weekDone = 50800
  const weekTarget = 80000
  const weekPercent = Math.round((weekDone / weekTarget) * 100)

  const handleMenuClick = (path?: string) => {
    if (path) {
      Taro.navigateTo({ url: path })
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
            <View className={styles.progressFill} style={{ width: `${percent}%` }} />
          </View>
          <View className={styles.progressPercent}>完成度 {percent}%</View>
        </View>

        <View className={styles.weekTarget}>
          <Text className={styles.weekTitle}>本周目标进度</Text>
          <View className={styles.progressRow}>
            <Text className={styles.progressAmount} style={{ fontSize: '36rpx' }}>¥{weekDone.toLocaleString()}</Text>
            <Text className={styles.progressTarget}>¥{weekTarget.toLocaleString()} · {weekPercent}%</Text>
          </View>
          <View className={styles.progressBar}>
            <View className={styles.progressFill} style={{ width: `${weekPercent}%` }} />
          </View>
        </View>

        <View className={styles.targetStats}>
          <View className={styles.targetStatItem}>
            <Text className={styles.targetStatNum}>28</Text>
            <View className={styles.targetStatLabel}>成交数</View>
          </View>
          <View className={styles.targetStatItem}>
            <Text className={styles.targetStatNum}>86</Text>
            <View className={styles.targetStatLabel}>到院数</View>
          </View>
          <View className={styles.targetStatItem}>
            <Text className={styles.targetStatNum}>247</Text>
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

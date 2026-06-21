import React from 'react'
import { View, Text } from '@tarojs/components'
import styles from './index.module.scss'

interface QuickActionProps {
  icon: string
  label: string
  bgColor: string
  onClick?: () => void
}

const QuickAction: React.FC<QuickActionProps> = ({ icon, label, bgColor, onClick }) => {
  return (
    <View className={styles.item} onClick={onClick}>
      <View className={styles.icon} style={{ background: bgColor }}>
        <Text>{icon}</Text>
      </View>
      <Text className={styles.label}>{label}</Text>
    </View>
  )
}

export default QuickAction

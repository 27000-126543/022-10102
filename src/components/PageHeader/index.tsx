import React from 'react'
import { View, Text } from '@tarojs/components'
import styles from './index.module.scss'

interface PageHeaderProps {
  title: string
  subtitle?: string
  rightActions?: { icon: string; onClick?: () => void }[]
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, rightActions = [] }) => {
  return (
    <View className={styles.header}>
      <View>
        <Text className={styles.title}>{title}</Text>
        {subtitle && <Text className={styles.subtitle}>{subtitle}</Text>}
      </View>
      {rightActions.length > 0 && (
        <View className={styles.right}>
          {rightActions.map((action, index) => (
            <View key={index} className={styles.actionBtn} onClick={action.onClick}>
              <Text>{action.icon}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  )
}

export default PageHeader

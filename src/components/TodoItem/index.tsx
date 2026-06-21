import React from 'react'
import { View, Text } from '@tarojs/components'
import classnames from 'classnames'
import StatusTag from '../StatusTag'
import type { TodoItem as TodoItemType } from '@/types'
import styles from './index.module.scss'

interface TodoItemProps {
  item: TodoItemType
  onToggle?: (id: string) => void
  onClick?: () => void
}

const TodoItem: React.FC<TodoItemProps> = ({ item, onToggle, onClick }) => {
  return (
    <View
      className={classnames(styles.item, item.completed && styles.completed)}
      onClick={onClick}
    >
      <View
        className={classnames(styles.checkbox, item.completed && styles.checked)}
        onClick={(e) => {
          e.stopPropagation()
          onToggle?.(item.id)
        }}
      >
        {item.completed && <Text className={styles.checkIcon}>✓</Text>}
      </View>
      <View className={styles.content}>
        <View className={styles.topRow}>
          <Text className={classnames(styles.title, item.completed && styles.completed)}>
            {item.title}
          </Text>
          <StatusTag type={`priority-${item.priority}` as const} text={
            item.priority === 'high' ? '高优' : item.priority === 'medium' ? '中优' : '低优'
          } />
        </View>
        {item.description && (
          <Text className={styles.description}>{item.description}</Text>
        )}
        <View className={styles.bottomRow}>
          <Text className={styles.type}>{item.typeText}</Text>
          <View className={styles.time}>
            <Text>⏰</Text>
            <Text>{item.time}</Text>
          </View>
        </View>
      </View>
    </View>
  )
}

export default TodoItem

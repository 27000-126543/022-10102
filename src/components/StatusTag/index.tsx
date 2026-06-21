import React from 'react'
import { View, Text } from '@tarojs/components'
import classnames from 'classnames'
import styles from './index.module.scss'

type StatusType =
  | 'new' | 'intention' | 'visited' | 'dealed' | 'lost'
  | 'emotion-positive' | 'emotion-hesitant' | 'emotion-resistant' | 'emotion-neutral'
  | 'priority-high' | 'priority-medium' | 'priority-low'

interface StatusTagProps {
  type: StatusType
  text: string
}

const StatusTag: React.FC<StatusTagProps> = ({ type, text }) => {
  return (
    <View className={classnames(styles.tag, styles[type])}>
      <Text>{text}</Text>
    </View>
  )
}

export default StatusTag

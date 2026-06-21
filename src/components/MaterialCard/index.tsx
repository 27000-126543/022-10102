import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import type { MaterialItem } from '@/types'
import styles from './index.module.scss'

interface MaterialCardProps {
  item: MaterialItem
  onFavoriteToggle?: (id: string) => void
}

const MaterialCard: React.FC<MaterialCardProps> = ({ item, onFavoriteToggle }) => {
  const handleSend = () => {
    Taro.showToast({ title: '已发送给客户', icon: 'success' })
  }

  return (
    <View className={styles.card}>
      <View className={styles.imageWrap}>
        <Image className={styles.image} src={item.thumbnail} mode="aspectFill" />
        <View
          className={styles.favorite}
          onClick={(e) => {
            e.stopPropagation()
            onFavoriteToggle?.(item.id)
          }}
        >
          <Text>{item.isFavorite ? '❤️' : '🤍'}</Text>
        </View>
        {item.tags.length > 0 && (
          <View className={styles.tags}>
            {item.tags.slice(0, 2).map((t, i) => (
              <Text key={i} className={styles.tag}>{t}</Text>
            ))}
          </View>
        )}
      </View>
      <View className={styles.info}>
        <Text className={styles.title}>{item.title}</Text>
        <View className={styles.meta}>
          <Text className={styles.sendCount}>已发送 {item.sendCount} 次</Text>
          <Text className={styles.sendBtn} onClick={handleSend}>一键发送</Text>
        </View>
      </View>
    </View>
  )
}

export default MaterialCard

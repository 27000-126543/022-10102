import React, { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import classnames from 'classnames'
import PageHeader from '@/components/PageHeader'
import MaterialCard from '@/components/MaterialCard'
import { mockCategories, mockMaterials, mockTemplates } from '@/data/materials'
import type { MaterialItem } from '@/types'
import styles from './index.module.scss'

const MaterialsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'materials' | 'templates'>('materials')
  const [activeCategory, setActiveCategory] = useState('6')
  const [materials, setMaterials] = useState<MaterialItem[]>(mockMaterials)

  const toggleFavorite = (id: string) => {
    setMaterials(prev => prev.map(m =>
      m.id === id ? { ...m, isFavorite: !m.isFavorite } : m
    ))
  }

  const filteredMaterials = activeCategory === '6'
    ? materials
    : materials.filter(m => m.categoryId === activeCategory)

  const handleSendTemplate = (title: string) => {
    Taro.showToast({ title: `已发送「${title}」`, icon: 'success' })
  }

  return (
    <ScrollView className={styles.page} scrollY>
      <PageHeader
        title="素材包"
        subtitle="案例图 · 话术模板"
        rightActions={[{ icon: '🔍' }]}
      />

      <View className={styles.tabs}>
        <View
          className={classnames(styles.tab, activeTab === 'materials' && styles.active)}
          onClick={() => setActiveTab('materials')}
        >
          案例图
        </View>
        <View
          className={classnames(styles.tab, activeTab === 'templates' && styles.active)}
          onClick={() => setActiveTab('templates')}
        >
          话术模板
        </View>
      </View>

      {activeTab === 'materials' ? (
        <>
          <ScrollView className={styles.categoryList} scrollX>
            {mockCategories.map(cat => (
              <View
                key={cat.id}
                className={classnames(styles.categoryItem, activeCategory === cat.id && styles.active)}
                style={activeCategory === cat.id ? { background: cat.color } : { color: '#6B7280' }}
                onClick={() => setActiveCategory(cat.id)}
              >
                <Text>{cat.name}</Text>
                <Text className={styles.categoryCount}>{cat.count}</Text>
              </View>
            ))}
          </ScrollView>

          <View className={styles.materialGrid}>
            {filteredMaterials.map(item => (
              <MaterialCard
                key={item.id}
                item={item}
                onFavoriteToggle={toggleFavorite}
              />
            ))}
          </View>
        </>
      ) : (
        <View className={styles.templateSection}>
          <Text className={styles.templateTitle}>快捷话术</Text>
          {mockTemplates.map(tpl => (
            <View key={tpl.id} className={styles.templateCard}>
              <View className={styles.templateHeader}>
                <Text className={styles.templateName}>{tpl.title}</Text>
                <Text className={styles.templateBadge}>
                  {tpl.type === 'postcare' ? '术后关怀' : tpl.type === 'followup' ? '跟进' : tpl.type === 'remind' ? '提醒' : '问候'}
                </Text>
              </View>
              <Text className={styles.templateContent}>{tpl.content}</Text>
              <View className={styles.templateFooter}>
                <Text className={styles.usageCount}>已使用 {tpl.usageCount} 次</Text>
                <View className={styles.sendBtn} onClick={() => handleSendTemplate(tpl.title)}>
                  一键发送
                </View>
              </View>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  )
}

export default MaterialsPage

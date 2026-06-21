import React, { useState } from 'react'
import { View, Text, ScrollView, Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import classnames from 'classnames'
import { useAppStore } from '@/store/AppContext'
import PageHeader from '@/components/PageHeader'
import MaterialCard from '@/components/MaterialCard'
import { mockCategories, mockTemplates } from '@/data/materials'
import type { MaterialItem } from '@/types'
import styles from './index.module.scss'

const MaterialsPage: React.FC = () => {
  const { materials, customers, toggleMaterialFavorite, addFollowUpRecord } = useAppStore()
  const [activeTab, setActiveTab] = useState<'materials' | 'templates'>('materials')
  const [activeCategory, setActiveCategory] = useState('6')
  const [showCustomerPicker, setShowCustomerPicker] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null)

  const filteredMaterials = activeCategory === '6'
    ? materials
    : materials.filter(m => m.categoryId === activeCategory)

  const handleSendTemplate = (templateId: string) => {
    setSelectedTemplate(templateId)
    setSelectedCustomerId(null)
    setShowCustomerPicker(true)
  }

  const handleConfirmSend = () => {
    if (!selectedCustomerId || !selectedTemplate) return

    const customer = customers.find(c => c.id === selectedCustomerId)
    const template = mockTemplates.find(t => t.id === selectedTemplate)
    if (!customer || !template) return

    addFollowUpRecord(customer.id, {
      type: 'template',
      content: `发送关怀模板：${template.title}`,
      templateTitle: template.title
    })

    setShowCustomerPicker(false)
    setSelectedTemplate(null)
    setSelectedCustomerId(null)
    Taro.showToast({ title: `已发送给${customer.name}`, icon: 'success' })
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
                onFavoriteToggle={toggleMaterialFavorite}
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
                <View className={styles.sendBtn} onClick={() => handleSendTemplate(tpl.id)}>
                  一键发送
                </View>
              </View>
            </View>
          ))}
        </View>
      )}

      {showCustomerPicker && (
        <View className={styles.pickerOverlay}>
          <View className={styles.pickerCard}>
            <Text className={styles.pickerTitle}>选择发送客户</Text>
            <ScrollView className={styles.pickerList} scrollY style={{ maxHeight: '600rpx' }}>
              {customers.map(c => (
                <View
                  key={c.id}
                  className={classnames(styles.pickerItem, selectedCustomerId === c.id && styles.pickerItemActive)}
                  onClick={() => setSelectedCustomerId(c.id)}
                >
                  <Text className={styles.pickerName}>{c.name}</Text>
                  <Text className={styles.pickerProject}>{c.projects.join('、')}</Text>
                  {selectedCustomerId === c.id && <Text className={styles.pickerCheck}>✓</Text>}
                </View>
              ))}
            </ScrollView>
            <View className={styles.pickerFooter}>
              <Button className={styles.pickerCancel} onClick={() => setShowCustomerPicker(false)}>
                取消
              </Button>
              <Button className={styles.pickerConfirm} onClick={handleConfirmSend}>
                确认发送
              </Button>
            </View>
          </View>
        </View>
      )}
    </ScrollView>
  )
}

export default MaterialsPage

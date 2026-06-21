import React, { useState } from 'react'
import { View, Text, Image, ScrollView, Button, Input } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import classnames from 'classnames'
import { useAppStore } from '@/store/AppContext'
import StatusTag from '@/components/StatusTag'
import { STATUS_MAP, EMOTION_MAP } from '@/types'
import type { CustomerStatus, EmotionTag, FollowUpRecord } from '@/types'
import styles from './index.module.scss'

const STATUS_FLOW: { key: CustomerStatus; label: string }[] = [
  { key: 'new', label: '新客' },
  { key: 'intention', label: '意向' },
  { key: 'visited', label: '到院' },
  { key: 'dealed', label: '成交' },
  { key: 'lost', label: '流失' }
]

const EMOTION_OPTIONS: { key: EmotionTag; label: string; icon: string }[] = [
  { key: 'positive', label: '积极', icon: '😊' },
  { key: 'hesitant', label: '犹豫', icon: '🤔' },
  { key: 'resistant', label: '抗拒', icon: '😤' },
  { key: 'neutral', label: '一般', icon: '😐' }
]

const CONCERN_PRESETS = ['恢复期太长', '怕疼', '效果不自然', '安全性', '价格偏高', '怕有副作用', '会不会反黑', '需要做几次', '术后凹凸不平', '反弹', '不信任']

const CustomerDetailPage: React.FC = () => {
  const router = useRouter()
  const customerId = router.params.id || '1'
  const { customers, updateCustomer } = useAppStore()
  const customer = customers.find(c => c.id === customerId)

  const [editMode, setEditMode] = useState<'emotion' | 'concern' | 'deal' | null>(null)
  const [dealAmount, setDealAmount] = useState('')
  const [customConcern, setCustomConcern] = useState('')

  if (!customer) {
    return (
      <View className={styles.page}>
        <Text>客户不存在</Text>
      </View>
    )
  }

  const handleStatusChange = (status: CustomerStatus) => {
    updateCustomer(customer.id, { status })
    if (status === 'dealed') {
      setEditMode('deal')
    }
  }

  const handleEmotionChange = (emotion: EmotionTag) => {
    updateCustomer(customer.id, { emotion })
    setEditMode(null)
  }

  const toggleConcern = (concern: string) => {
    const concerns = customer.concerns.includes(concern)
      ? customer.concerns.filter(c => c !== concern)
      : [...customer.concerns, concern]
    updateCustomer(customer.id, { concerns })
  }

  const addCustomConcern = () => {
    if (customConcern.trim() && !customer.concerns.includes(customConcern.trim())) {
      updateCustomer(customer.id, { concerns: [...customer.concerns, customConcern.trim()] })
      setCustomConcern('')
    }
  }

  const handleSaveDealAmount = () => {
    const amount = parseFloat(dealAmount)
    if (!isNaN(amount) && amount > 0) {
      updateCustomer(customer.id, { dealAmount: amount })
    }
    setEditMode(null)
  }

  const handleCall = () => {
    Taro.makePhoneCall({ phoneNumber: customer.phone })
  }

  const handleVoice = () => {
    Taro.navigateTo({ url: `/pages/voice-record/index?customerId=${customer.id}` })
  }

  const handleAppointment = () => {
    Taro.navigateTo({ url: `/pages/appointment-set/index?customerId=${customer.id}` })
  }

  const getSummaryFromRecords = () => {
    const voiceRecords = customer.followUpRecords.filter(r => r.type === 'voice' && r.summary)
    if (voiceRecords.length === 0) return null
    return voiceRecords[0].summary
  }

  const emotionType = customer.emotion ? (`emotion-${customer.emotion}` as const) : null
  const summary = getSummaryFromRecords()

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
              className={classnames(styles.statusItem, customer.status === s.key && styles.active)}
              onClick={() => handleStatusChange(s.key)}
            >
              <Text className={styles.statusItemLabel}>{s.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {editMode === 'deal' && (
        <View className={styles.section}>
          <View className={styles.card}>
            <Text className={styles.formLabel}>成交金额（元）</Text>
            <View className={styles.dealInputRow}>
              <Input
                className={styles.dealInput}
                type="digit"
                placeholder="请输入成交金额"
                value={dealAmount}
                onInput={e => setDealAmount(e.detail.value)}
              />
              <View className={styles.saveSmallBtn} onClick={handleSaveDealAmount}>
                <Text>保存</Text>
              </View>
            </View>
          </View>
        </View>
      )}

      <View className={styles.section}>
        <View className={styles.sectionTitleRow}>
          <Text className={styles.sectionTitle}>客户情绪</Text>
          <Text className={styles.editBtn} onClick={() => setEditMode(editMode === 'emotion' ? null : 'emotion')}>
            {editMode === 'emotion' ? '完成' : '编辑'}
          </Text>
        </View>
        {editMode === 'emotion' ? (
          <View className={styles.emotionGrid}>
            {EMOTION_OPTIONS.map(e => (
              <View
                key={e.key}
                className={classnames(styles.emotionItem, customer.emotion === e.key && styles.active)}
                onClick={() => handleEmotionChange(e.key)}
              >
                <Text style={{ fontSize: '40rpx' }}>{e.icon}</Text>
                <Text className={styles.emotionLabel}>{e.label}</Text>
              </View>
            ))}
          </View>
        ) : (
          <View className={styles.card}>
            <Text style={{ fontSize: '28rpx', color: '#6B7280' }}>
              {customer.emotionText || '未设置'}
            </Text>
          </View>
        )}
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

      <View className={styles.section}>
        <View className={styles.sectionTitleRow}>
          <Text className={styles.sectionTitle}>术前顾虑</Text>
          <Text className={styles.editBtn} onClick={() => setEditMode(editMode === 'concern' ? null : 'concern')}>
            {editMode === 'concern' ? '完成' : '编辑'}
          </Text>
        </View>
        <View className={styles.card}>
          <View className={styles.concernList}>
            {customer.concerns.map((c, i) => (
              <View key={i} className={styles.concernItem}>
                <View className={styles.concernCheck}>!</View>
                <Text>{c}</Text>
                {editMode === 'concern' && (
                  <Text className={styles.removeBtn} onClick={() => toggleConcern(c)}>✕</Text>
                )}
              </View>
            ))}
          </View>
          {editMode === 'concern' && (
            <View className={styles.concernPresets}>
              {CONCERN_PRESETS.filter(p => !customer.concerns.includes(p)).map(p => (
                <View key={p} className={styles.presetTag} onClick={() => toggleConcern(p)}>
                  <Text>+ {p}</Text>
                </View>
              ))}
              <View className={styles.customConcernRow}>
                <Input
                  className={styles.customInput}
                  placeholder="自定义顾虑"
                  value={customConcern}
                  onInput={e => setCustomConcern(e.detail.value)}
                />
                <View className={styles.addConcernBtn} onClick={addCustomConcern}>
                  <Text>添加</Text>
                </View>
              </View>
            </View>
          )}
          {customer.concerns.length === 0 && editMode !== 'concern' && (
            <Text style={{ fontSize: '24rpx', color: '#9CA3AF' }}>暂无顾虑记录，点击编辑添加</Text>
          )}
        </View>
      </View>

      {summary && (
        <View className={styles.section}>
          <Text className={styles.sectionTitle}>AI 沟通纪要</Text>
          <View className={styles.card}>
            <View className={styles.summaryItem}>
              <Text className={styles.summaryLabel}>🎯 需求</Text>
              <Text className={styles.summaryContent}>{summary.demand}</Text>
            </View>
            <View className={styles.summaryItem}>
              <Text className={styles.summaryLabel}>💰 预算</Text>
              <Text className={styles.summaryContent}>{summary.budget}</Text>
            </View>
            <View className={styles.summaryItem}>
              <Text className={styles.summaryLabel}>⚠️ 顾虑</Text>
              <Text className={styles.summaryContent}>{summary.concern}</Text>
            </View>
            <View className={styles.summaryItem}>
              <Text className={styles.summaryLabel}>📌 下一步</Text>
              <Text className={styles.summaryContent}>{summary.nextStep}</Text>
            </View>
          </View>
        </View>
      )}

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>跟进记录</Text>
        {customer.followUpRecords.length > 0 ? (
          customer.followUpRecords.map(record => (
            <View key={record.id} className={styles.card} style={{ marginBottom: '16rpx' }}>
              <View className={styles.recordHeader}>
                <Text className={styles.recordType}>
                  {record.type === 'voice' ? '🎙️ 语音纪要' : record.type === 'template' ? '💌 关怀模板' : '📝 手动记录'}
                </Text>
                <Text className={styles.recordTime}>{record.createdAt}</Text>
              </View>
              <Text className={styles.recordContent}>{record.content}</Text>
              {record.templateTitle && (
                <Text className={styles.recordTemplate}>模板：{record.templateTitle}</Text>
              )}
            </View>
          ))
        ) : (
          <View className={styles.card}>
            <Text style={{ fontSize: '24rpx', color: '#9CA3AF' }}>暂无跟进记录</Text>
          </View>
        )}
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

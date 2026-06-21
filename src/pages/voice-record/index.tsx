import React, { useState, useRef, useEffect } from 'react'
import { View, Text, Image, Button } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import classnames from 'classnames'
import { useAppStore } from '@/store/AppContext'
import styles from './index.module.scss'

const WAVE_BARS = Array.from({ length: 20 })

const VoiceRecordPage: React.FC = () => {
  const router = useRouter()
  const customerId = router.params.customerId || '1'
  const { customers, addFollowUpRecord, addTodo } = useAppStore()
  const customer = customers.find(c => c.id === customerId) || customers[0]

  const [isRecording, setIsRecording] = useState(false)
  const [duration, setDuration] = useState(0)
  const [hasSummary, setHasSummary] = useState(false)

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0')
    const s = (secs % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  }

  const handleRecord = () => {
    if (isRecording) {
      setIsRecording(false)
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
      Taro.showLoading({ title: 'AI 整理中...' })
      setTimeout(() => {
        Taro.hideLoading()
        setHasSummary(true)
      }, 1500)
    } else {
      setIsRecording(true)
      setHasSummary(false)
      setDuration(0)
      timerRef.current = setInterval(() => {
        setDuration(d => d + 1)
      }, 1000)
    }
  }

  const handleSave = () => {
    if (!customer) return

    const summary = {
      demand: `客户想做${customer.projects.join('、')}，主要关注效果自然度，希望恢复期尽量短。`,
      budget: `预算范围${customer.budget || '3-5万'}，可根据方案适当调整。`,
      concern: customer.concerns.length > 0 ? customer.concerns.join('；') : '恢复期、疼痛度、术后效果是否自然',
      nextStep: '发送详细案例对比图，邀约到院面诊，建议3天内再次跟进确认意向。'
    }

    addFollowUpRecord(customer.id, {
      type: 'voice',
      content: `语音纪要（${formatTime(duration)}）：需求-${summary.demand} 预算-${summary.budget}`,
      summary
    })

    addTodo({
      type: 'followup',
      typeText: '跟进回访',
      title: `跟进${customer.name}语音沟通后事项`,
      customerId: customer.id,
      customerName: customer.name,
      time: '3天内',
      priority: 'medium',
      completed: false,
      description: '发送案例对比图，邀约到院面诊'
    })

    Taro.showToast({ title: '纪要已保存', icon: 'success' })
    setTimeout(() => Taro.navigateBack(), 1000)
  }

  const handleSetNext = () => {
    Taro.navigateTo({ url: `/pages/appointment-set/index?customerId=${customer.id}` })
  }

  if (!customer) return null

  return (
    <View className={styles.page}>
      <View className={styles.customerSelect}>
        <Image className={styles.avatar} src={customer.avatar} mode="aspectFill" />
        <View className={styles.customerInfo}>
          <Text className={styles.customerName}>{customer.name}</Text>
          <Text className={styles.customerMeta}>{customer.projects.join('、')} · {customer.source}</Text>
        </View>
      </View>

      <View className={styles.recordSection}>
        <View className={styles.recordWave}>
          {WAVE_BARS.map((_, i) => (
            <View
              key={i}
              className={classnames(styles.waveBar, isRecording && styles.active)}
              style={{
                height: isRecording ? `${20 + Math.sin(i * 0.5) * 40 + Math.random() * 30}rpx` : '20rpx',
                animationDelay: `${i * 0.05}s`
              }}
            />
          ))}
        </View>
        <Text className={styles.recordTime}>{formatTime(duration)}</Text>
        <View
          className={classnames(styles.recordBtn, isRecording ? styles.recording : styles.idle)}
          onClick={handleRecord}
        >
          <Text className={styles.recordIcon}>{isRecording ? '⏹' : '🎙️'}</Text>
        </View>
        <Text className={styles.recordTip}>
          {isRecording ? '正在录音，点击结束' : '点击开始录音，AI 自动整理纪要'}
        </Text>
      </View>

      <View className={styles.summarySection}>
        <Text className={styles.sectionTitle}>
          AI 智能纪要
          <Text className={styles.aiBadge}>自动生成</Text>
        </Text>

        {hasSummary ? (
          <View className={styles.summaryCard}>
            <View className={styles.summaryItem}>
              <Text className={styles.summaryLabel}>🎯 客户需求</Text>
              <Text className={styles.summaryContent}>
                客户想做{customer.projects.join('、')}，主要关注效果自然度，希望恢复期尽量短。
              </Text>
            </View>
            <View className={styles.summaryItem}>
              <Text className={styles.summaryLabel}>💰 预算情况</Text>
              <Text className={styles.summaryContent}>
                预算范围{customer.budget || '3-5万'}，可根据方案适当调整，更看重效果和安全性。
              </Text>
            </View>
            <View className={styles.summaryItem}>
              <Text className={styles.summaryLabel}>⚠️ 主要顾虑</Text>
              <Text className={styles.summaryContent}>
                {customer.concerns.length > 0
                  ? customer.concerns.join('；')
                  : '恢复期、疼痛度、术后效果是否自然'}
              </Text>
            </View>
            <View className={styles.summaryItem}>
              <Text className={styles.summaryLabel}>📌 下一步计划</Text>
              <Text className={styles.summaryContent}>
                发送详细案例对比图，邀约到院面诊，安排专家一对一咨询。建议3天内再次跟进确认意向。
              </Text>
            </View>
          </View>
        ) : (
          <View className={styles.summaryCard}>
            <View className={styles.emptyState}>录音结束后 AI 将自动整理纪要</View>
          </View>
        )}
      </View>

      {hasSummary && (
        <View className={styles.bottomBar}>
          <Button className={classnames(styles.btn, styles.outline)} onClick={handleSetNext}>
            设置下次联系
          </Button>
          <Button className={classnames(styles.btn, styles.primary)} onClick={handleSave}>
            保存纪要
          </Button>
        </View>
      )}
    </View>
  )
}

export default VoiceRecordPage

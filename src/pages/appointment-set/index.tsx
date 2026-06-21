import React, { useState } from 'react'
import { View, Text, Image, Button } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import classnames from 'classnames'
import { useAppStore } from '@/store/AppContext'
import styles from './index.module.scss'

const DATES = [
  { day: '22', week: '今天', date: '2024-06-22' },
  { day: '23', week: '周日', date: '2024-06-23' },
  { day: '24', week: '周一', date: '2024-06-24' },
  { day: '25', week: '周二', date: '2024-06-25' }
]

const TIMES = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '19:00']
const DISABLED_TIMES = ['11:00', '17:00']

const TYPES = ['首次面诊', '二次到院', '术后复诊', '项目治疗']

const REMINDERS = [
  { key: 'none', label: '不提醒' },
  { key: '1h', label: '提前1小时' },
  { key: '1d', label: '提前1天' },
  { key: 'both', label: '1小时+1天提醒' }
]

const AppointmentSetPage: React.FC = () => {
  const router = useRouter()
  const customerId = router.params.customerId || '1'
  const { customers, addAppointment } = useAppStore()
  const customer = customers.find(c => c.id === customerId) || customers[0]

  const [selectedDate, setSelectedDate] = useState(0)
  const [selectedTime, setSelectedTime] = useState(1)
  const [selectedType, setSelectedType] = useState(0)
  const [selectedReminder, setSelectedReminder] = useState(3)

  const handleSubmit = () => {
    const date = DATES[selectedDate].date
    const time = TIMES[selectedTime]
    const type = TYPES[selectedType]

    addAppointment({
      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone,
      avatar: customer.avatar,
      date,
      time,
      type,
      project: customer.projects.join('、') || '待确认',
      note: `提醒设置：${REMINDERS[selectedReminder].label}`
    })

    Taro.showToast({ title: '预约已创建', icon: 'success' })
    setTimeout(() => Taro.navigateBack(), 1000)
  }

  if (!customer) return null

  return (
    <View className={styles.page}>
      <View className={styles.customerSection}>
        <Image className={styles.avatar} src={customer.avatar} mode="aspectFill" />
        <View className={styles.info}>
          <Text className={styles.name}>{customer.name}</Text>
          <Text className={styles.meta}>{customer.projects.join('、')} · {customer.phone}</Text>
        </View>
      </View>

      <View className={styles.formSection}>
        <View className={styles.formCard}>
          <Text className={styles.formTitle}>选择日期</Text>
          <View className={styles.dateRow}>
            {DATES.map((d, i) => (
              <View
                key={i}
                className={classnames(styles.dateItem, selectedDate === i && styles.active)}
                onClick={() => setSelectedDate(i)}
              >
                <Text className={styles.dateDay}>{d.day}</Text>
                <Text className={styles.dateWeek}>{d.week}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.formCard}>
          <Text className={styles.formTitle}>选择时间</Text>
          <View className={styles.timeGrid}>
            {TIMES.map((t, i) => (
              <View
                key={i}
                className={classnames(
                  styles.timeItem,
                  selectedTime === i && styles.active,
                  DISABLED_TIMES.includes(t) && styles.disabled
                )}
                onClick={() => !DISABLED_TIMES.includes(t) && setSelectedTime(i)}
              >
                {t}
              </View>
            ))}
          </View>
        </View>

        <View className={styles.formCard}>
          <Text className={styles.formTitle}>预约类型</Text>
          <View className={styles.typeList}>
            {TYPES.map((t, i) => (
              <View
                key={i}
                className={classnames(styles.typeItem, selectedType === i && styles.active)}
                onClick={() => setSelectedType(i)}
              >
                {t}
              </View>
            ))}
          </View>
        </View>

        <View className={styles.formCard}>
          <Text className={styles.formTitle}>提醒设置</Text>
          <View className={styles.reminderOptions}>
            {REMINDERS.map((r, i) => (
              <View
                key={r.key}
                className={classnames(styles.reminderItem, selectedReminder === i && styles.active)}
                onClick={() => setSelectedReminder(i)}
              >
                <Text className={styles.reminderLabel}>{r.label}</Text>
                <View className={classnames(styles.checkbox, selectedReminder === i && styles.checked)}>
                  {selectedReminder === i && <Text className={styles.checkIcon}>✓</Text>}
                </View>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.formCard}>
          <Text className={styles.formTitle}>备注说明</Text>
          <View className={styles.remarkInput}>
            <Text style={{ color: '#9CA3AF' }}>选填，如：安排王医生面诊、携带朋友同行等</Text>
          </View>
        </View>
      </View>

      <View className={styles.bottomBar}>
        <Button className={styles.submitBtn} onClick={handleSubmit}>
          确认创建预约
        </Button>
      </View>
    </View>
  )
}

export default AppointmentSetPage

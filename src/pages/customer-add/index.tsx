import React, { useState } from 'react'
import { View, Text, Input, Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import classnames from 'classnames'
import { useAppStore } from '@/store/AppContext'
import styles from './index.module.scss'

const SOURCES = ['抖音直播', '小红书', '微信视频号', '美团', '大众点评', '朋友介绍', '老客推荐']

const PROJECTS = [
  '双眼皮', '隆鼻', '眼袋', '线雕',
  '热玛吉', '光子嫩肤', '皮秒', '水光针',
  '玻尿酸', '瘦脸针', '吸脂', '自体脂肪'
]

const AVATAR_POOL = [
  'https://picsum.photos/id/64/200/200',
  'https://picsum.photos/id/91/200/200',
  'https://picsum.photos/id/177/200/200',
  'https://picsum.photos/id/338/200/200',
  'https://picsum.photos/id/1027/200/200'
]

const CustomerAddPage: React.FC = () => {
  const { addCustomer } = useAppStore()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [source, setSource] = useState('')
  const [projects, setProjects] = useState<string[]>([])

  const handleScan = () => {
    Taro.showToast({ title: '扫码功能调用中...', icon: 'none' })
  }

  const toggleProject = (p: string) => {
    setProjects(prev =>
      prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]
    )
  }

  const handleSubmit = () => {
    if (!name.trim()) {
      Taro.showToast({ title: '请输入客户姓名', icon: 'none' })
      return
    }
    if (!phone.trim()) {
      Taro.showToast({ title: '请输入手机号码', icon: 'none' })
      return
    }
    if (!source) {
      Taro.showToast({ title: '请选择来源渠道', icon: 'none' })
      return
    }

    const avatar = AVATAR_POOL[Math.floor(Math.random() * AVATAR_POOL.length)]

    addCustomer({
      name: name.trim(),
      phone: phone.trim(),
      avatar,
      source,
      projects,
      budget: ''
    })

    Taro.showToast({ title: '客户添加成功', icon: 'success' })
    setTimeout(() => Taro.navigateBack(), 1000)
  }

  return (
    <View className={styles.page}>
      <View className={styles.scanSection} onClick={handleScan}>
        <Text className={styles.scanIcon}>📷</Text>
        <Text className={styles.scanTitle}>扫码快速录入</Text>
        <Text className={styles.scanDesc}>扫描客户二维码自动填充信息</Text>
      </View>

      <View className={styles.formSection}>
        <View className={styles.formCard}>
          <Text className={styles.formTitle}>基础信息（三项快速建卡）</Text>

          <View className={styles.formItem}>
            <Text className={styles.formLabel}>
              <Text className={styles.required}>*</Text> 客户姓名
            </Text>
            <Input
              className={styles.formInput}
              placeholder="请输入客户姓名"
              value={name}
              onInput={e => setName(e.detail.value)}
            />
          </View>

          <View className={styles.formItem}>
            <Text className={styles.formLabel}>
              <Text className={styles.required}>*</Text> 手机号码
            </Text>
            <Input
              className={styles.formInput}
              type="number"
              placeholder="请输入手机号码"
              value={phone}
              onInput={e => setPhone(e.detail.value)}
            />
          </View>

          <View className={styles.formItem}>
            <Text className={styles.formLabel}>
              <Text className={styles.required}>*</Text> 来源渠道
            </Text>
            <View className={styles.sourceList}>
              {SOURCES.map(s => (
                <View
                  key={s}
                  className={classnames(styles.sourceItem, source === s && styles.active)}
                  onClick={() => setSource(s)}
                >
                  {s}
                </View>
              ))}
            </View>
          </View>
        </View>

        <View className={styles.formCard}>
          <Text className={styles.formTitle}>咨询项目</Text>
          <View className={styles.projectGrid}>
            {PROJECTS.map(p => (
              <View
                key={p}
                className={classnames(styles.projectItem, projects.includes(p) && styles.active)}
                onClick={() => toggleProject(p)}
              >
                {p}
              </View>
            ))}
          </View>
        </View>
      </View>

      <View className={styles.bottomBar}>
        <Button className={styles.submitBtn} onClick={handleSubmit}>
          保存客户名片
        </Button>
      </View>
    </View>
  )
}

export default CustomerAddPage

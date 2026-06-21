import React, { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import classnames from 'classnames'
import PageHeader from '@/components/PageHeader'
import CustomerCard from '@/components/CustomerCard'
import { mockCustomers } from '@/data/customers'
import type { Customer, CustomerStatus } from '@/types'
import styles from './index.module.scss'

type FilterType = 'all' | CustomerStatus

const FILTER_TABS: { key: FilterType; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'new', label: '新客' },
  { key: 'intention', label: '意向中' },
  { key: 'visited', label: '已到院' },
  { key: 'dealed', label: '已成交' },
  { key: 'lost', label: '流失' }
]

const CustomersPage: React.FC = () => {
  const [customers] = useState<Customer[]>(mockCustomers)
  const [filter, setFilter] = useState<FilterType>('all')
  const [searchText, setSearchText] = useState('')

  const filteredCustomers = customers.filter(c => {
    const matchFilter = filter === 'all' || c.status === filter
    const matchSearch = !searchText ||
      c.name.includes(searchText) ||
      c.phone.includes(searchText) ||
      c.projects.some(p => p.includes(searchText))
    return matchFilter && matchSearch
  })

  const stats = {
    total: customers.length,
    new: customers.filter(c => c.status === 'new').length,
    dealed: customers.filter(c => c.status === 'dealed').length,
    intention: customers.filter(c => c.status === 'intention' || c.status === 'visited').length
  }

  const handleAdd = () => {
    Taro.navigateTo({ url: '/pages/customer-add/index' })
  }

  return (
    <ScrollView className={styles.page} scrollY>
      <PageHeader
        title="客户名片"
        subtitle={`共 ${customers.length} 位客户`}
        rightActions={[{ icon: '📱' }]}
      />

      <View className={styles.searchBar}>
        <View className={styles.searchInput}>
          <Text className={styles.searchIcon}>🔍</Text>
          <Text>搜索客户姓名、手机、项目</Text>
        </View>
        <View className={styles.addBtn} onClick={handleAdd}>
          <Text>+</Text>
        </View>
      </View>

      <View className={styles.statRow}>
        <View className={styles.statCard}>
          <Text className={styles.statNum}>{stats.total}</Text>
          <Text className={styles.statLabel}>总客户</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={styles.statNum}>{stats.new}</Text>
          <Text className={styles.statLabel}>新客</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={styles.statNum}>{stats.intention}</Text>
          <Text className={styles.statLabel}>意向中</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={styles.statNum}>{stats.dealed}</Text>
          <Text className={styles.statLabel}>已成交</Text>
        </View>
      </View>

      <View className={styles.filterTabs}>
        {FILTER_TABS.map(tab => (
          <View
            key={tab.key}
            className={classnames(styles.tabItem, filter === tab.key && styles.active)}
            onClick={() => setFilter(tab.key)}
          >
            {tab.label}
          </View>
        ))}
      </View>

      <View className={styles.customerList}>
        {filteredCustomers.length > 0 ? (
          filteredCustomers.map(customer => (
            <CustomerCard key={customer.id} customer={customer} />
          ))
        ) : (
          <View className={styles.emptyState}>暂无符合条件的客户</View>
        )}
      </View>
    </ScrollView>
  )
}

export default CustomersPage

import type { MaterialCategory, MaterialItem, MessageTemplate } from '@/types'

export const mockCategories: MaterialCategory[] = [
  { id: '1', name: '双眼皮', count: 28, color: '#A855F7' },
  { id: '2', name: '隆鼻', count: 15, color: '#F472B6' },
  { id: '3', name: '皮肤护理', count: 32, color: '#10B981' },
  { id: '4', name: '注射美容', count: 22, color: '#3B82F6' },
  { id: '5', name: '吸脂塑形', count: 18, color: '#F59E0B' },
  { id: '6', name: '全部素材', count: 115, color: '#6B7280' }
]

export const mockMaterials: MaterialItem[] = [
  {
    id: '1',
    categoryId: '1',
    title: '全切双眼皮 自然款案例',
    thumbnail: 'https://picsum.photos/id/103/300/300',
    tags: ['热门', '自然'],
    isFavorite: true,
    sendCount: 128
  },
  {
    id: '2',
    categoryId: '1',
    title: '眼综合前后对比',
    thumbnail: 'https://picsum.photos/id/119/300/300',
    tags: ['综合', '对比'],
    isFavorite: true,
    sendCount: 95
  },
  {
    id: '3',
    categoryId: '2',
    title: '假体隆鼻 自然鼻型',
    thumbnail: 'https://picsum.photos/id/220/300/300',
    tags: ['热门'],
    isFavorite: false,
    sendCount: 76
  },
  {
    id: '4',
    categoryId: '3',
    title: '热玛吉抗衰效果',
    thumbnail: 'https://picsum.photos/id/225/300/300',
    tags: ['抗衰', '热门'],
    isFavorite: true,
    sendCount: 210
  },
  {
    id: '5',
    categoryId: '3',
    title: '光子嫩肤嫩肤对比',
    thumbnail: 'https://picsum.photos/id/230/300/300',
    tags: ['嫩肤'],
    isFavorite: false,
    sendCount: 156
  },
  {
    id: '6',
    categoryId: '4',
    title: '玻尿酸填充效果展示',
    thumbnail: 'https://picsum.photos/id/250/300/300',
    tags: ['填充', '热门'],
    isFavorite: true,
    sendCount: 189
  },
  {
    id: '7',
    categoryId: '4',
    title: '瘦脸针效果对比',
    thumbnail: 'https://picsum.photos/id/103/300/300',
    tags: ['瘦脸'],
    isFavorite: false,
    sendCount: 145
  },
  {
    id: '8',
    categoryId: '5',
    title: '腰腹吸脂案例',
    thumbnail: 'https://picsum.photos/id/119/300/300',
    tags: ['塑形', '热门'],
    isFavorite: true,
    sendCount: 67
  }
]

export const mockTemplates: MessageTemplate[] = [
  {
    id: '1',
    title: '术后当天关怀',
    type: 'postcare',
    content: '亲爱的XX，恭喜您完成变美之旅！术后请注意：1. 24小时内避免沾水；2. 避免剧烈运动；3. 饮食清淡；4. 有任何不适随时联系我哦~',
    usageCount: 86
  },
  {
    id: '2',
    title: '术后3天回访',
    type: 'postcare',
    content: 'XX您好，术后3天啦，恢复得怎么样？记得按时护理哦，有肿胀是正常现象，别担心~如果有任何问题随时找我！',
    usageCount: 72
  },
  {
    id: '3',
    title: '次日跟进',
    type: 'followup',
    content: 'XX您好，昨天和您沟通的方案您考虑得怎么样？有任何疑问随时和我说，我给您发了一些案例您可以看看~',
    usageCount: 134
  },
  {
    id: '4',
    title: '到院确认提醒',
    type: 'remind',
    content: 'XX您好，明天XX点的预约帮您确认好了，地址是：XXX。到院前不要空腹哦，期待您的光临~',
    usageCount: 98
  },
  {
    id: '5',
    title: '节日问候',
    type: 'greeting',
    content: 'XX您好，节日快乐呀！最近天气变化大，注意保暖护肤哦~有任何变美需求随时找我！',
    usageCount: 56
  }
]

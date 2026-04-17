<template>
  <div class="knowledge-share">
    <div class="page-header">
      <h1 class="page-title">🌿 药食同源知识分享</h1>
      <p class="page-subtitle">传承千年智慧 · 食疗养生之道</p>
    </div>

    <!-- 分类标签 -->
    <div class="category-tabs">
      <button
        v-for="category in categories"
        :key="category.id"
        :class="['category-btn', { active: currentCategory === category.id }]"
        @click="currentCategory = category.id"
      >
        <span class="category-icon">{{ category.icon }}</span>
        {{ category.name }}
      </button>
    </div>

    <!-- 专家认证提示栏 -->
    <div class="expert-notice">
      <div class="notice-content">
        <span class="notice-icon">🏅</span>
        <span class="notice-text">本专区仅认证中医专家可发布内容，确保知识权威性</span>
      </div>
      <button v-if="isExpert" class="publish-btn expert-publish" @click="openPublishModal">
        <span>✍️</span>
        发布知识
      </button>
      <button v-else class="publish-btn disabled" disabled title="仅认证专家可发布">
        <span>🔒</span>
        专家专享
      </button>
    </div>

    <!-- 内容列表 -->
    <div class="content-list">
      <div
        v-for="item in filteredContent"
        :key="item.id"
        class="content-card"
        :class="{ 'has-media': item.mediaType !== 'none' }"
        @click="openDetail(item)"
      >
        <!-- 媒体内容区（图文/视频） -->
        <div v-if="item.mediaType !== 'none'" class="media-preview">
          <img v-if="item.mediaType === 'image'" :src="item.mediaUrl" :alt="item.title" />
          <div v-else-if="item.mediaType === 'video'" class="video-preview">
            <img :src="item.thumbnail" :alt="item.title" />
            <div class="play-overlay">
              <span class="play-icon">▶</span>
              <span class="video-duration">{{ item.duration }}</span>
            </div>
          </div>
          <div class="media-badge">{{ item.mediaType === 'video' ? '视频' : '图文' }}</div>
        </div>

        <div class="content-body">
          <div class="content-header">
            <div class="expert-info">
              <div class="expert-avatar">
                <img :src="item.expertAvatar" :alt="item.expertName" />
                <span class="verified-badge" title="认证专家">✓</span>
              </div>
              <div class="expert-meta">
                <span class="expert-name">{{ item.expertName }}</span>
                <span class="expert-title">{{ item.expertTitle }}</span>
                <span class="publish-time">{{ formatTime(item.publishTime) }}</span>
              </div>
            </div>
          </div>

          <div class="content-main">
            <h3 class="content-title">{{ item.title }}</h3>
            <p class="content-preview">{{ truncateContent(item.content) }}</p>
          </div>

          <!-- 食材/药材标签 -->
          <div class="ingredient-tags">
            <span
              v-for="tag in item.ingredients"
              :key="tag"
              class="ingredient-tag"
            >
              {{ tag }}
            </span>
          </div>

          <div class="content-actions">
            <div class="action-item" @click.stop="toggleLike(item)">
              <span class="icon" :class="{ active: item.isLiked }">❤️</span>
              <span>{{ item.likes }}</span>
            </div>
            <div class="action-item" @click.stop="toggleCollect(item)">
              <span class="icon" :class="{ active: item.isCollected }">📚</span>
              <span>{{ item.collects }}</span>
            </div>
            <div class="action-item" @click.stop="toggleShare(item)">
              <span class="icon" :class="{ active: item.isShared }">📤</span>
              <span>{{ item.shares }}</span>
            </div>
            <div class="action-item view-count">
              <span class="icon">👁️</span>
              <span>{{ item.views }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 详情弹窗 -->
    <div v-if="selectedItem" class="modal-overlay" @click="closeDetail">
      <div class="modal-content knowledge-modal" @click.stop>
        <button class="close-btn" @click="closeDetail">×</button>

        <div class="modal-header">
          <div class="expert-info">
            <div class="expert-avatar">
              <img :src="selectedItem.expertAvatar" :alt="selectedItem.expertName" />
              <span class="verified-badge">✓</span>
            </div>
            <div class="expert-meta">
              <span class="expert-name">{{ selectedItem.expertName }}</span>
              <span class="expert-title">{{ selectedItem.expertTitle }}</span>
              <span class="publish-time">{{ formatTime(selectedItem.publishTime) }}</span>
            </div>
          </div>
        </div>

        <div class="modal-body">
          <h2 class="modal-title">{{ selectedItem.title }}</h2>

          <!-- 详情页媒体 -->
          <div v-if="selectedItem.mediaType !== 'none'" class="modal-media">
            <img v-if="selectedItem.mediaType === 'image'" :src="selectedItem.mediaUrl" :alt="selectedItem.title" />
            <div v-else-if="selectedItem.mediaType === 'video'" class="video-player">
              <img :src="selectedItem.thumbnail" :alt="selectedItem.title" />
              <div class="play-button">
                <span>▶</span>
              </div>
            </div>
          </div>

          <div class="modal-content-text">
            <p v-for="(paragraph, index) in selectedItem.content.split('\n').filter(p => p.trim())" :key="index">
              {{ paragraph.trim() }}
            </p>
          </div>

          <!-- 食材详情 -->
          <div class="ingredients-section">
            <h4>🌱 涉及食材/药材</h4>
            <div class="ingredient-list">
              <div
                v-for="ingredient in selectedItem.ingredientDetails"
                :key="ingredient.name"
                class="ingredient-card"
              >
                <span class="ingredient-name">{{ ingredient.name }}</span>
                <span class="ingredient-effect">{{ ingredient.effect }}</span>
              </div>
            </div>
          </div>

          <!-- 适用人群 -->
          <div class="suitable-section">
            <h4>👥 适用人群</h4>
            <p>{{ selectedItem.suitableFor }}</p>
          </div>

          <!-- 注意事项 -->
          <div class="warning-section" v-if="selectedItem.warnings">
            <h4>⚠️ 注意事项</h4>
            <p>{{ selectedItem.warnings }}</p>
          </div>
        </div>

        <div class="modal-footer">
          <div class="action-item" @click="toggleLike(selectedItem)">
            <span class="icon" :class="{ active: selectedItem.isLiked }">❤️</span>
            <span>{{ selectedItem.likes }}</span>
          </div>
          <div class="action-item" @click="toggleCollect(selectedItem)">
            <span class="icon" :class="{ active: selectedItem.isCollected }">📚</span>
            <span>{{ selectedItem.collects }}</span>
          </div>
          <div class="action-item" @click="toggleShare(selectedItem)">
            <span class="icon" :class="{ active: selectedItem.isShared }">📤</span>
            <span>{{ selectedItem.shares }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface IngredientDetail {
  name: string
  effect: string
}

interface KnowledgeItem {
  id: number
  title: string
  content: string
  category: string
  mediaType: 'image' | 'video' | 'none'
  mediaUrl?: string
  thumbnail?: string
  duration?: string
  expertName: string
  expertTitle: string
  expertAvatar: string
  publishTime: string
  ingredients: string[]
  ingredientDetails: IngredientDetail[]
  suitableFor: string
  warnings?: string
  likes: number
  collects: number
  shares: number
  views: number
  isLiked: boolean
  isCollected: boolean
  isShared: boolean
}

// 当前用户是否为认证专家（模拟数据）
const isExpert = ref(false)

const currentCategory = ref('all')

const categories = [
  { id: 'all', name: '全部', icon: '📋' },
  { id: 'medicine-food', name: '药食同源', icon: '🍵' },
  { id: 'tonic', name: '滋补养生', icon: '🥣' },
  { id: 'seasonal', name: '四季食疗', icon: '🌸' },
  { id: 'disease', name: '对症食疗', icon: '💊' },
  { id: 'recipe', name: '养生食谱', icon: '🍲' }
]

// 模拟数据
const knowledgeList = ref<KnowledgeItem[]>([
  {
    id: 1,
    title: '枸杞红枣茶：养肝明目的日常良方',
    content: '枸杞和红枣是中医常用的药食同源食材。枸杞性平味甘，归肝、肾经，具有滋补肝肾、益精明目的功效。红枣性温味甘，归脾、胃经，有补中益气、养血安神的作用。\n\n将枸杞10克、红枣3枚（去核）放入杯中，用沸水冲泡，加盖焖10分钟即可饮用。此茶适合长期用眼过度、面色萎黄、失眠多梦的人群。',
    category: 'medicine-food',
    mediaType: 'image',
    mediaUrl: '/photos/zy1.png',
    expertName: '王中医',
    expertTitle: '主任医师 · 30年经验',
    expertAvatar: '/photos/doctor/1.jpg',
    publishTime: '2026-04-15 10:30',
    ingredients: ['枸杞', '红枣'],
    ingredientDetails: [
      { name: '枸杞', effect: '滋补肝肾、益精明目' },
      { name: '红枣', effect: '补中益气、养血安神' }
    ],
    suitableFor: '用眼过度者、面色萎黄者、失眠多梦者',
    warnings: '感冒发烧、腹泻期间不宜饮用',
    likes: 328,
    collects: 156,
    shares: 89,
    views: 2156,
    isLiked: false,
    isCollected: false,
    isShared: false
  },
  {
    id: 2,
    title: '山药薏米粥：健脾祛湿的经典搭配',
    content: '山药薏米粥是中医健脾祛湿的经典食疗方。山药性平味甘，入脾、肺、肾经，具有补脾养胃、生津益肺的功效。薏米性凉味甘淡，入脾、胃、肺经，有健脾渗湿、清热排脓的作用。\n\n做法：山药100克去皮切块，薏米50克提前浸泡2小时，大米50克，加水适量煮粥，煮至薏米开花即可。',
    category: 'tonic',
    mediaType: 'video',
    thumbnail: '/photos/zy2.png',
    duration: '05:32',
    expertName: '李医师',
    expertTitle: '副主任医师 · 20年经验',
    expertAvatar: '/photos/doctor/2.jpg',
    publishTime: '2026-04-14 15:20',
    ingredients: ['山药', '薏米', '大米'],
    ingredientDetails: [
      { name: '山药', effect: '补脾养胃、生津益肺' },
      { name: '薏米', effect: '健脾渗湿、清热排脓' },
      { name: '大米', effect: '补中益气、健脾和胃' }
    ],
    suitableFor: '脾虚湿盛者、食欲不振者、水肿者',
    warnings: '孕妇慎用薏米',
    likes: 256,
    collects: 203,
    shares: 67,
    views: 1890,
    isLiked: true,
    isCollected: true,
    isShared: false
  },
  {
    id: 3,
    title: '春季养肝：菊花决明茶的妙用',
    content: '春季属木，与肝相应，是养肝的最佳时节。菊花性微寒味甘苦，归肺、肝经，有散风清热、平肝明目的功效。决明子性微寒味甘苦咸，归肝、大肠经，能清热明目、润肠通便。\n\n取菊花5克、决明子10克，用沸水冲泡，代茶饮用。适合春季肝火旺盛、眼睛干涩、头痛眩晕的人群。',
    category: 'seasonal',
    mediaType: 'image',
    mediaUrl: '/photos/zy3.png',
    expertName: '张教授',
    expertTitle: '教授 · 博士生导师',
    expertAvatar: '/photos/doctor/3.jpg',
    publishTime: '2026-04-13 09:00',
    ingredients: ['菊花', '决明子'],
    ingredientDetails: [
      { name: '菊花', effect: '散风清热、平肝明目' },
      { name: '决明子', effect: '清热明目、润肠通便' }
    ],
    suitableFor: '肝火旺盛者、眼睛干涩者、便秘者',
    warnings: '脾胃虚寒、腹泻者不宜',
    likes: 412,
    collects: 278,
    shares: 134,
    views: 3256,
    isLiked: false,
    isCollected: false,
    isShared: false
  },
  {
    id: 4,
    title: '失眠食疗：百合莲子羹的安神功效',
    content: '失眠多由心神不宁引起，百合莲子羹是安神助眠的食疗佳品。百合性微寒味甘，归心、肺经，有养阴润肺、清心安神的功效。莲子性平味甘涩，归脾、肾、心经，能补脾止泻、养心安神。\n\n做法：百合30克、莲子20克（去心）、冰糖适量，加水炖煮至莲子软烂即可。睡前1小时食用效果最佳。',
    category: 'disease',
    mediaType: 'none',
    expertName: '陈主任',
    expertTitle: '主任医师 · 25年经验',
    expertAvatar: '/photos/doctor/4.jpg',
    publishTime: '2026-04-12 20:00',
    ingredients: ['百合', '莲子', '冰糖'],
    ingredientDetails: [
      { name: '百合', effect: '养阴润肺、清心安神' },
      { name: '莲子', effect: '补脾止泻、养心安神' },
      { name: '冰糖', effect: '补中益气、和胃润肺' }
    ],
    suitableFor: '失眠多梦者、心悸不安者、阴虚燥咳者',
    warnings: '糖尿病患者慎用冰糖',
    likes: 189,
    collects: 245,
    shares: 56,
    views: 1456,
    isLiked: false,
    isCollected: false,
    isShared: false
  },
  {
    id: 5,
    title: '当归生姜羊肉汤：冬季进补首选',
    content: '当归生姜羊肉汤出自《金匮要略》，是冬季温补的经典方剂。当归性温味甘辛，归肝、心、脾经，有补血活血、调经止痛的功效。生姜性温味辛，归肺、脾、胃经，能解表散寒、温中止呕。羊肉性温味甘，入脾、肾经，可益气补虚、温中暖下。\n\n做法：羊肉500克焯水，当归20克、生姜30克，加水炖煮2小时，调味即可。',
    category: 'recipe',
    mediaType: 'video',
    thumbnail: '/photos/zy11.png',
    duration: '08:15',
    expertName: '刘专家',
    expertTitle: '国家级名中医',
    expertAvatar: '/photos/doctor/101356.jpg',
    publishTime: '2026-04-10 11:30',
    ingredients: ['当归', '生姜', '羊肉'],
    ingredientDetails: [
      { name: '当归', effect: '补血活血、调经止痛' },
      { name: '生姜', effect: '解表散寒、温中止呕' },
      { name: '羊肉', effect: '益气补虚、温中暖下' }
    ],
    suitableFor: '阳虚怕冷者、产后虚弱者、贫血者',
    warnings: '阴虚火旺、感冒发热者忌食',
    likes: 567,
    collects: 423,
    shares: 198,
    views: 4567,
    isLiked: false,
    isCollected: false,
    isShared: false
  }
])

const selectedItem = ref<KnowledgeItem | null>(null)

const filteredContent = computed(() => {
  if (currentCategory.value === 'all') {
    return knowledgeList.value
  }
  return knowledgeList.value.filter(item => item.category === currentCategory.value)
})

const formatTime = (time: string) => {
  const now = new Date()
  const itemTime = new Date(time)
  const diff = now.getTime() - itemTime.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 7) return `${days}天前`
  return itemTime.toLocaleDateString('zh-CN')
}

const truncateContent = (content: string) => {
  const maxLength = 80
  if (content.length <= maxLength) return content
  return content.substring(0, maxLength) + '...'
}

const openDetail = (item: KnowledgeItem) => {
  selectedItem.value = item
  item.views++
}

const closeDetail = () => {
  selectedItem.value = null
}

const toggleLike = (item: KnowledgeItem) => {
  item.isLiked = !item.isLiked
  item.likes += item.isLiked ? 1 : -1
}

const toggleCollect = (item: KnowledgeItem) => {
  item.isCollected = !item.isCollected
  item.collects += item.isCollected ? 1 : -1
}

const toggleShare = (item: KnowledgeItem) => {
  item.isShared = !item.isShared
  item.shares += item.isShared ? 1 : -1
}

const openPublishModal = () => {
  alert('专家发布功能开发中...')
}
</script>

<style scoped>
.knowledge-share {
  padding: 20px;
  max-width: 1000px;
  margin: 0 auto;
}

/* 页面头部 */
.page-header {
  text-align: center;
  margin-bottom: 30px;
  padding: 20px;
  background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
  border-radius: 16px;
  border: 2px solid #a5d6a7;
}

.page-title {
  font-size: 32px;
  color: #2e7d32;
  font-weight: bold;
  margin: 0 0 10px 0;
  font-family: "STKaiti", "KaiTi", "楷体", serif;
}

.page-subtitle {
  font-size: 16px;
  color: #558b2f;
  margin: 0;
  letter-spacing: 2px;
}

/* 分类标签 */
.category-tabs {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  flex-wrap: wrap;
  justify-content: center;
}

.category-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  border: 2px solid #c8e6c9;
  background: #fff;
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 14px;
  color: #555;
}

.category-btn:hover {
  background: #e8f5e9;
  border-color: #81c784;
}

.category-btn.active {
  background: #4caf50;
  color: white;
  border-color: #4caf50;
}

.category-icon {
  font-size: 16px;
}

/* 专家提示栏 */
.expert-notice {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(135deg, #fff8e1 0%, #ffecb3 100%);
  border: 2px solid #ffd54f;
  border-radius: 12px;
  padding: 15px 20px;
  margin-bottom: 25px;
}

.notice-content {
  display: flex;
  align-items: center;
  gap: 10px;
}

.notice-icon {
  font-size: 24px;
}

.notice-text {
  font-size: 14px;
  color: #f57c00;
  font-weight: 500;
}

.publish-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 24px;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.publish-btn.expert-publish {
  background: #4caf50;
  color: white;
}

.publish-btn.expert-publish:hover {
  background: #45a049;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.3);
}

.publish-btn.disabled {
  background: #e0e0e0;
  color: #999;
  cursor: not-allowed;
}

/* 内容列表 */
.content-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.content-card {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  flex-direction: column;
}

.content-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.content-card.has-media {
  flex-direction: row;
}

/* 媒体预览区 */
.media-preview {
  position: relative;
  width: 280px;
  flex-shrink: 0;
  overflow: hidden;
}

.media-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  min-height: 200px;
}

.video-preview {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 200px;
}

.video-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.play-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.play-icon {
  font-size: 48px;
  color: white;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.video-duration {
  color: white;
  font-size: 12px;
  background: rgba(0, 0, 0, 0.6);
  padding: 2px 8px;
  border-radius: 4px;
}

.media-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: rgba(76, 175, 80, 0.9);
  color: white;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 12px;
}

/* 内容主体 */
.content-body {
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.content-header {
  margin-bottom: 12px;
}

.expert-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.expert-avatar {
  position: relative;
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid #4caf50;
}

.expert-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.verified-badge {
  position: absolute;
  bottom: -2px;
  right: -2px;
  width: 18px;
  height: 18px;
  background: #4caf50;
  color: white;
  border-radius: 50%;
  font-size: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #fff;
}

.expert-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.expert-name {
  font-weight: 600;
  color: #333;
  font-size: 15px;
}

.expert-title {
  font-size: 12px;
  color: #4caf50;
}

.publish-time {
  font-size: 11px;
  color: #999;
}

/* 内容主体 */
.content-main {
  flex: 1;
  margin-bottom: 12px;
}

.content-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0 0 10px 0;
  line-height: 1.4;
}

.content-preview {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 食材标签 */
.ingredient-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 15px;
}

.ingredient-tag {
  background: #e8f5e9;
  color: #2e7d32;
  padding: 4px 12px;
  border-radius: 15px;
  font-size: 12px;
  border: 1px solid #c8e6c9;
}

/* 操作按钮 */
.content-actions {
  display: flex;
  gap: 20px;
  padding-top: 15px;
  border-top: 1px solid #f0f0f0;
}

.action-item {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #666;
  font-size: 13px;
  cursor: pointer;
  transition: color 0.3s;
}

.action-item:hover {
  color: #4caf50;
}

.action-item .icon {
  font-size: 16px;
  transition: transform 0.2s;
}

.action-item:hover .icon {
  transform: scale(1.1);
}

.action-item .icon.active {
  filter: brightness(1.2);
}

.view-count {
  margin-left: auto;
  cursor: default;
}

.view-count:hover {
  color: #666;
}

/* 弹窗样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
}

.modal-content {
  background: white;
  border-radius: 16px;
  max-width: 700px;
  width: 100%;
  max-height: 85vh;
  overflow-y: auto;
  position: relative;
}

.knowledge-modal {
  display: flex;
  flex-direction: column;
}

.close-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  width: 36px;
  height: 36px;
  border: none;
  background: #f5f5f5;
  border-radius: 50%;
  font-size: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s;
  z-index: 10;
}

.close-btn:hover {
  background: #e0e0e0;
}

.modal-header {
  padding: 25px 25px 15px 25px;
  border-bottom: 1px solid #f0f0f0;
}

.modal-body {
  padding: 20px 25px;
  flex: 1;
}

.modal-title {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin: 0 0 20px 0;
  line-height: 1.4;
}

.modal-media {
  margin-bottom: 20px;
  border-radius: 12px;
  overflow: hidden;
}

.modal-media img {
  width: 100%;
  max-height: 350px;
  object-fit: cover;
  display: block;
}

.video-player {
  position: relative;
  background: #000;
  border-radius: 12px;
  overflow: hidden;
}

.video-player img {
  width: 100%;
  max-height: 350px;
  object-fit: cover;
  opacity: 0.8;
}

.play-button {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 80px;
  height: 80px;
  background: rgba(76, 175, 80, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
}

.play-button:hover {
  background: #4caf50;
  transform: translate(-50%, -50%) scale(1.1);
}

.play-button span {
  color: white;
  font-size: 32px;
  margin-left: 6px;
}

.modal-content-text {
  color: #444;
  font-size: 15px;
  line-height: 1.8;
  margin-bottom: 25px;
}

.modal-content-text p {
  margin-bottom: 1em;
  text-indent: 2em;
}

/* 食材详情 */
.ingredients-section,
.suitable-section,
.warning-section {
  margin-bottom: 20px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 12px;
}

.ingredients-section h4,
.suitable-section h4,
.warning-section h4 {
  margin: 0 0 12px 0;
  font-size: 16px;
  color: #333;
}

.ingredient-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.ingredient-card {
  display: flex;
  flex-direction: column;
  background: white;
  padding: 10px 15px;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  min-width: 120px;
}

.ingredient-name {
  font-weight: 600;
  color: #4caf50;
  font-size: 14px;
  margin-bottom: 4px;
}

.ingredient-effect {
  font-size: 12px;
  color: #666;
}

.suitable-section p,
.warning-section p {
  margin: 0;
  color: #555;
  font-size: 14px;
  line-height: 1.6;
}

.warning-section {
  background: #fff3e0;
  border: 1px solid #ffe0b2;
}

.warning-section h4 {
  color: #e65100;
}

/* 弹窗底部 */
.modal-footer {
  display: flex;
  gap: 30px;
  padding: 20px 25px;
  border-top: 1px solid #f0f0f0;
  background: #fafafa;
  border-radius: 0 0 16px 16px;
}

.modal-footer .action-item {
  font-size: 15px;
}

.modal-footer .action-item .icon {
  font-size: 20px;
}

/* 响应式 */
@media (max-width: 768px) {
  .knowledge-share {
    padding: 15px;
  }

  .page-title {
    font-size: 24px;
  }

  .category-tabs {
    gap: 8px;
  }

  .category-btn {
    padding: 8px 14px;
    font-size: 12px;
  }

  .expert-notice {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }

  .content-card.has-media {
    flex-direction: column;
  }

  .media-preview {
    width: 100%;
    height: 180px;
  }

  .media-preview img {
    min-height: 180px;
  }

  .modal-content {
    max-height: 90vh;
  }

  .modal-title {
    font-size: 20px;
  }
}
</style>

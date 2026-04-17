<template>
  <div class="health-forum">
    <h1 class="page-title">每日论坛</h1>
    
    <div class="sort-bar">
      <div class="sort-left">
        <span class="sort-label">排序：</span>
        <button 
          :class="['sort-btn', { active: sortBy === 'latest' }]" 
          @click="sortBy = 'latest'"
        >
          最新
        </button>
        <button 
          :class="['sort-btn', { active: sortBy === 'hottest' }]" 
          @click="sortBy = 'hottest'"
        >
          最热
        </button>
      </div>
      <button class="publish-btn" @click="openPublishModal">发布</button>
    </div>

    <div class="posts-list">
      <div 
        v-for="post in sortedPosts" 
        :key="post.id" 
        class="post-card"
        @click="openDetail(post)"
      >
        <div class="post-header">
          <div class="author-info">
            <div class="avatar-wrapper">
              <img :src="post.authorAvatar" :alt="post.author" class="avatar">
              <button 
                class="follow-btn"
                :class="{ following: post.isFollowing }"
                @click.stop="toggleFollow(post)"
              >
                {{ post.isFollowing ? '已关注' : '关注' }}
              </button>
            </div>
            <div class="author-meta">
              <span class="author-name">{{ post.author }}</span>
              <span class="post-time">{{ formatTime(post.time) }}</span>
            </div>
          </div>
        </div>

        <div class="post-content">
          <h3 class="post-title">{{ post.title }}</h3>
          <p class="post-preview">{{ truncateContent(post.content) }}</p>
        </div>

        <div class="post-actions">
          <div class="action-item" @click.stop="toggleLike(post)">
            <span class="icon" :class="{ active: post.isLiked }">👍</span>
            <span>{{ post.likes }}</span>
          </div>
          <div class="action-item" @click.stop="toggleShare(post)">
            <span class="icon" :class="{ active: post.isShared }">🔄</span>
            <span>{{ post.shares }}</span>
          </div>
          <div class="action-item" @click.stop="toggleFavorite(post)">
            <span class="icon" :class="{ active: post.isFavorited }">⭐</span>
            <span>{{ post.favorites }}</span>
          </div>
        </div>
      </div>
    </div>

    <div v-if="selectedPost" class="modal-overlay" @click="closeDetail">
      <div class="modal-content" @click.stop>
        <button class="close-btn" @click="closeDetail">×</button>
        <div class="detail-header">
          <div class="author-info">
            <div class="avatar-wrapper">
              <img :src="selectedPost.authorAvatar" :alt="selectedPost.author" class="avatar">
              <button 
                class="follow-btn"
                :class="{ following: selectedPost.isFollowing }"
                @click="toggleFollow(selectedPost)"
              >
                {{ selectedPost.isFollowing ? '已关注' : '关注' }}
              </button>
            </div>
            <div class="author-meta">
              <span class="author-name">{{ selectedPost.author }}</span>
              <span class="post-time">{{ formatTime(selectedPost.time) }}</span>
            </div>
          </div>
        </div>
        <h3 class="detail-title">{{ selectedPost.title }}</h3>
        <div class="detail-content">
          <p v-for="(paragraph, index) in selectedPost.content.split('\n').filter(p => p.trim())" :key="index">
            {{ paragraph.trim() }}
          </p>
        </div>
        <div class="detail-actions">
          <div class="action-item" @click="toggleLike(selectedPost)">
            <span class="icon" :class="{ active: selectedPost.isLiked }">👍</span>
            <span>{{ selectedPost.likes }}</span>
          </div>
          <div class="action-item" @click="toggleShare(selectedPost)">
            <span class="icon" :class="{ active: selectedPost.isShared }">🔄</span>
            <span>{{ selectedPost.shares }}</span>
          </div>
          <div class="action-item" @click="toggleFavorite(selectedPost)">
            <span class="icon" :class="{ active: selectedPost.isFavorited }">⭐</span>
            <span>{{ selectedPost.favorites }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

interface Post {
  id: number
  title: string
  content: string
  author: string
  authorAvatar: string
  time: string
  likes: number
  shares: number
  favorites: number
  isFollowing: boolean
  isLiked: boolean
  isShared: boolean
  isFavorited: boolean
}

const sortBy = ref<'latest' | 'hottest'>('latest')
const selectedPost = ref<Post | null>(null)
const posts = ref<Post[]>([])

onMounted(async () => {
  try {
    const response = await fetch('/data/posts.json')
    posts.value = await response.json()
  } catch (error) {
    console.error('加载帖子数据失败:', error)
  }
})

const sortedPosts = computed(() => {
  const sorted = [...posts.value]
  if (sortBy.value === 'latest') {
    return sorted.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
  } else {
    return sorted.sort((a, b) => b.likes - a.likes)
  }
})

const formatTime = (time: string) => {
  const now = new Date()
  const postTime = new Date(time)
  const diff = now.getTime() - postTime.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 7) return `${days}天前`
  return postTime.toLocaleDateString('zh-CN')
}

const truncateContent = (content: string) => {
  const maxLength = 100
  if (content.length <= maxLength) return content
  return content.substring(0, maxLength) + '...'
}

const openDetail = (post: Post) => {
  selectedPost.value = post
}

const closeDetail = () => {
  selectedPost.value = null
}

const toggleFollow = (post: Post) => {
  post.isFollowing = !post.isFollowing
}

const toggleLike = (post: Post) => {
  post.isLiked = !post.isLiked
  post.likes += post.isLiked ? 1 : -1
}

const toggleShare = (post: Post) => {
  post.isShared = !post.isShared
  post.shares += post.isShared ? 1 : -1
}

const toggleFavorite = (post: Post) => {
  post.isFavorited = !post.isFavorited
  post.favorites += post.isFavorited ? 1 : -1
}

const openPublishModal = () => {
  alert('发布功能开发中...')
}
</script>

<style scoped>
.health-forum {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.page-title {
  text-align: center;
  font-size: 40px;
  color: #333;
  font-weight: bold;
  margin-bottom: 30px;
  font-family: "STKaiti", "KaiTi", "楷体", serif;
  text-shadow: 
    2px 2px 4px rgba(255, 255, 255, 0.5),
    -1px -1px 0 #a6a6a6ff,
    1px -1px 0 #a6a6a6ff,
    -1px 1px 0 #a6a6a6ff,
    1px 1px 0 #a6a6a6ff;
}

.sort-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 0 10px;
}

.sort-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.sort-label {
  font-size: 24px;
  color: #ffffffff;
  white-space: nowrap;
  font-weight: bold;
  font-family: "STKaiti", "KaiTi", "楷体", serif;
  text-shadow: 
    2px 2px 4px #b0afafff,
    -1px -1px 0 #bb8b64ff,
    1px -1px 0 #bb8b64ff,
    -1px 1px 0 #bb8b64ff,
    1px 1px 0 #bb8b64ff;
}

.sort-btn {
  padding: 8px 20px;
  border: 1px solid #ddd;
  background: #fff;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 14px;
}

.sort-btn:hover {
  background: rgba(255, 255, 255, 0.9);
  border-color: #c5a77f;
  color: #c5a77f;
}

.sort-btn.active {
  background: #c5a77f;
  color: white;
  border-color: #c5a77f;
}

.publish-btn {
  padding: 8px 30px;
  background: #46a149ff;
  color: white;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
}

.publish-btn:hover {
  background: #45a049;
}

.posts-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.post-card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
}

.post-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

/* 响应式布局 - 全屏时 */
@media (min-width: 1200px) {
  .health-forum {
    max-width: 1200px;
    margin: 0 auto;
  }
  
  .post-card {
    padding: 30px;
  }
  
  .avatar {
    width: 60px;
    height: 60px;
  }
  
  .post-title {
    font-size: 20px;
  }
  
  .post-preview {
    font-size: 16px;
  }
}

.post-header {
  margin-bottom: 15px;
}

.author-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar-wrapper {
  position: relative;
  display: inline-block;
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #f0f0f0;
}

.follow-btn {
  position: absolute;
  bottom: -1px;
  left: 50%;
  transform: translateX(-50%);
  padding: 2px 8px;
  font-size: 10px;
  border: none;
  border-radius: 10px;
  background: #4caf50;
  color: white;
  cursor: pointer;
  transition: all 0.3s;
  white-space: nowrap;
}

.follow-btn.following {
  background: #999;
}

.follow-btn:hover {
  opacity: 0.8;
}

.author-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.author-name {
  font-weight: 600;
  color: #333;
  font-size: 15px;
}

.post-time {
  font-size: 12px;
  color: #999;
}

.post-content {
  margin-bottom: 15px;
}

.post-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
  line-height: 1.4;
}

.post-preview {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
  margin: 0;
  text-indent: 2em;
}

.post-actions {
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
}

.action-item .icon.active {
  filter: brightness(1.2);
}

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
  padding: 30px;
  max-width: 600px;
  width: 100%;
  max-height: 80vh;
  overflow-y: auto;
  position: relative;
}

.close-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  width: 32px;
  height: 32px;
  border: none;
  background: #f5f5f5;
  border-radius: 50%;
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s;
}

.close-btn:hover {
  background: #e0e0e0;
}

.detail-header {
  margin-bottom: 20px;
}

.detail-title {
  font-size: 22px;
  font-weight: 600;
  color: #333;
  margin-bottom: 20px;
  line-height: 1.4;
}

.detail-content {
  color: #444;
  font-size: 15px;
  line-height: 1.8;
  margin-bottom: 25px;
  text-indent: 2em;
}

.detail-content p {
  text-indent: 2em;
  margin-bottom: 1em;
}

.detail-actions {
  display: flex;
  gap: 30px;
  padding-top: 20px;
  border-top: 1px solid #f0f0f0;
}

.detail-actions .action-item {
  font-size: 15px;
}

.detail-actions .action-item .icon {
  font-size: 20px;
}
</style>

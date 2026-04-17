<template>
  <div class="expert-zone">
    <h1 class="page-title">专家专区</h1>
    <div class="search-bar">
      <input
        v-model="searchInput"
        type="text"
        placeholder="搜索专家姓名..."
        class="search-input"
        @keyup.enter="doSearch"
      />
      <button class="search-btn" @click="doSearch">搜索</button>
      <button v-if="isSearching" class="reset-btn" @click="resetSearch">重置</button>
    </div>
    <div class="department-tabs">
      <button
        v-for="dept in displayedDepartments"
        :key="dept.id"
        class="dept-tab"
        :class="{ active: currentDept === dept.id }"
        @click="currentDept = dept.id"
      >
        {{ dept.name }}
      </button>
      <button
        class="dept-tab toggle-btn"
        @click="showAllDepts = !showAllDepts"
      >
        {{ showAllDepts ? '< 收起' : '> 更多' }}
      </button>
    </div>
    <div class="expert-list">
      <div
        v-for="expert in filteredExperts"
        :key="expert.id"
        class="expert-item"
      >
        <div class="expert-avatar">
          <img :src="expert.avatar" :alt="expert.name" />
        </div>
        <div class="expert-info">
          <div class="expert-header">
            <h3 class="expert-name">{{ expert.name }}</h3>
            <span class="expert-title">{{ expert.title }}</span>
            <span class="expert-dept">{{ expert.department }}</span>
          </div>
          <p class="expert-specialty">
            <strong>擅长：</strong>{{ expert.specialty }}
          </p>
          <p class="expert-desc">{{ expert.description }}</p>
          <div class="expert-footer">
            <span class="expert-hospital">{{ expert.hospital }}</span>
            <button class="consult-btn" @click="openChat(expert)">立即咨询</button>
          </div>
        </div>
      </div>
    </div>
    <div v-if="filteredExperts.length === 0" class="no-result">
      暂无符合条件的专家
    </div>
    <div v-if="selectedExpert" class="chat-modal">
      <div class="chat-content">
        <div class="chat-header">
          <h3>与 {{ selectedExpert.name }} 医生对话</h3>
          <span class="chat-title">{{ selectedExpert.title }}</span>
          <span class="chat-dept">{{ selectedExpert.department }}</span>
          <button class="close-btn" @click="closeChat">×</button>
        </div>
        <div class="chat-messages" ref="chatMessagesRef">
          <div
            v-for="(msg, index) in chatMessages"
            :key="index"
            class="chat-message"
            :class="{ 'doctor-message': msg.sender === 'doctor', 'user-message': msg.sender === 'me' }"
          >
            <div class="message-content">
              <p>{{ msg.text }}</p>
              <span class="message-time">{{ msg.time }}</span>
            </div>
          </div>
        </div>
        <div class="chat-input-area">
          <input
            v-model="chatMessage"
            @keyup.enter="sendMessage"
            type="text"
            placeholder="输入消息..."
            class="chat-input"
          />
          <button class="send-btn" @click="sendMessage">发送</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick, watch } from 'vue'

const allDepartments = ref<{ id: string; name: string }[]>([])
const experts = ref<any[]>([])

onMounted(async () => {
  try {
    const [deptRes, expertRes] = await Promise.all([
      fetch('/data/departments.json'),
      fetch('/data/experts.json')
    ])
    allDepartments.value = await deptRes.json()
    experts.value = await expertRes.json()
  } catch (error) {
    console.error('加载数据失败:', error)
  }
})

const showAllDepts = ref(false)

const displayedDepartments = computed(() => {
  if (showAllDepts.value) {
    return allDepartments.value
  }
  return allDepartments.value.slice(0, 7)
})

const currentDept = ref('all')
const searchInput = ref('')
const searchQuery = ref('')
const isSearching = ref(false)

const doSearch = () => {
  searchQuery.value = searchInput.value
  isSearching.value = !!searchInput.value.trim()
}

const resetSearch = () => {
  searchInput.value = ''
  searchQuery.value = ''
  isSearching.value = false
}

const filteredExperts = computed(() => {
  return experts.value.filter(expert => {
    const deptMatch = currentDept.value === 'all' || expert.deptId === currentDept.value
    const query = searchQuery.value.toLowerCase()
    const searchMatch = !query || expert.name.toLowerCase().includes(query)
    return deptMatch && searchMatch
  })
})

const selectedExpert = ref<any>(null)
const chatMessage = ref('')
const chatMessages = ref<{ sender: 'me' | 'doctor'; text: string; time: string }[]>([])
const chatMessagesRef = ref<HTMLDivElement | null>(null)

const scrollToBottom = () => {
  nextTick(() => {
    if (chatMessagesRef.value) {
      chatMessagesRef.value.scrollTop = chatMessagesRef.value.scrollHeight
    }
  })
}

watch(chatMessages, scrollToBottom, { deep: true })

const openChat = (expert: any) => {
  selectedExpert.value = expert
  chatMessages.value = [
    { sender: 'doctor', text: `您好，我是${expert.name}医生，有什么可以帮您的？`, time: new Date().toLocaleTimeString() }
  ]
}

const sendMessage = () => {
  if (!chatMessage.value.trim()) return
  chatMessages.value.push({
    sender: 'me',
    text: chatMessage.value.trim(),
    time: new Date().toLocaleTimeString()
  })
  chatMessage.value = ''
  setTimeout(() => {
    const userMsg = chatMessages.value[chatMessages.value.length - 1]?.text || ''
    let replyText = '感谢您的咨询。如需进一步帮助，请拨打医院电话。'
    if (userMsg.includes('慢性鼻炎') || userMsg.includes('鼻炎')) {
      replyText = '慢性咽喉炎主要症状：咽部干痒、异物感、灼热、微痛，常有刺激性干咳、清嗓频繁，晨起易恶心，痰多或黏痰不易咳出，说话多时症状加重。'
    }
    chatMessages.value.push({
      sender: 'doctor',
      text: replyText,
      time: new Date().toLocaleTimeString()
    })
  }, 2000)
}

const closeChat = () => {
  selectedExpert.value = null
  chatMessage.value = ''
  chatMessages.value = []
}
</script>

<style scoped>
.expert-zone {
  padding: 20px;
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

/* 搜索栏 */
.search-bar {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.search-input {
  flex: 1;
  padding: 12px 20px;
  border: 2px solid #d4c4a8;
  border-radius: 25px;
  font-size: 15px;
  outline: none;
  transition: border-color 0.3s;
  background: rgba(255, 255, 255, 0.9);
}

.search-input:focus {
  border-color: #8b4513;
}

.search-btn {
  padding: 12px 30px;
  background: #c5a77f;
  color: white;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  font-size: 15px;
  transition: background 0.3s;
}

.search-btn:hover {
  background: #b59870;
}

.reset-btn {
  padding: 12px 24px;
  background: #999;
  color: white;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  font-size: 15px;
  transition: background 0.3s;
}

.reset-btn:hover {
  background: #777;
}

.department-tabs {
  width: 100%;
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
  flex-wrap: wrap;
  justify-content: center;
}

.dept-tab {
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid #d4c4a8;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
  color: #666;
}

.dept-tab:hover {
  background: rgba(255, 255, 255, 0.9);
  border-color: #c5a77f;
  color: #c5a77f;
}

.dept-tab.active {
  background: #c5a77f;
  color: white;
  border-color: #c5a77f;
}

.dept-tab.toggle-btn {
  background: #f5f5f5;
  border: 1px dashed #999;
  color: #666;
  font-weight: bold;
}

.dept-tab.toggle-btn:hover {
  background: #e8e8e8;
  border-color: #666;
  color: #333;
}

@media (min-width: 1200px) {
  .department-tabs {
    gap: 12px;
    max-width: 1200px;
    margin-left: auto;
    margin-right: auto;
    padding: 0 20px;
  }
  .dept-tab {
    padding: 12px 24px;
    font-size: 15px;
  }
}

.expert-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 1000px;
  margin: 0 auto;
}

.expert-item {
  display: flex;
  gap: 20px;
  background: rgba(255, 255, 255, 0.95);
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.expert-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}

.expert-avatar {
  width: 100px;
  height: 100px;
  flex-shrink: 0;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid #d4c4a8;
}

.expert-avatar img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
}

.expert-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.expert-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 10px;
}

.expert-name {
  font-size: 20px;
  color: #333;
  margin: 0;
  font-weight: bold;
}

.expert-title {
  font-size: 14px;
  color: #8b4513;
  background: rgba(139, 69, 19, 0.1);
  padding: 4px 10px;
  border-radius: 4px;
}

.expert-dept {
  font-size: 14px;
  color: #666;
}

.expert-specialty {
  font-size: 15px;
  color: #555;
  margin-bottom: 8px;
  line-height: 1.6;
}

.expert-desc {
  font-size: 14px;
  color: #777;
  line-height: 1.7;
  margin-bottom: 15px;
  flex: 1;
}

.expert-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.expert-hospital {
  font-size: 13px;
  color: #999;
}

.consult-btn {
  padding: 10px 25px;
  background: #4caf50;
  color: white;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
}

.consult-btn:hover {
  background: #45a049;
}

.no-result {
  text-align: center;
  padding: 50px;
  color: #999;
  font-size: 16px;
}

.chat-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.chat-content {
  width: 500px;
  max-width: 80%;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  max-height: 80vh;
  height: 600px;
}

.chat-header {
  border-radius: 12px 12px 0 0;
  padding: 20px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(135deg, #f5e6d3 0%, #e8d5b8 100%);
}

.chat-header h3 {
  margin: 0;
  font-size: 20px;
  color: #333;
}

.chat-title {
  font-size: 14px;
  color: #8b4513;
  background: rgba(139, 69, 19, 0.1);
  padding: 4px 10px;
  border-radius: 4px;
  margin-left: 10px;
}

.chat-dept {
  font-size: 14px;
  color: #666;
  margin-left: 10px;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #999;
  line-height: 1;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.3s;
}

.close-btn:hover {
  background: #f0f0f0;
  color: #333;
}

.chat-messages {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 15px;
  background: #fafafa;
}

.chat-message {
  max-width: 80%;
  display: flex;
  flex-direction: column;
}

.doctor-message {
  align-self: flex-start;
}

.user-message {
  align-self: flex-end;
}

.message-content {
  padding: 12px 16px;
  border-radius: 12px;
  position: relative;
}

.doctor-message .message-content {
  background: #e0e0e0;
  color: #333;
  border-bottom-left-radius: 2px;
}

.user-message .message-content {
  background: #8b4513;
  color: white;
  border-bottom-right-radius: 2px;
}

.message-content p {
  margin: 0 0 5px 0;
  font-size: 14px;
  line-height: 1.6;
}

.message-time {
  font-size: 11px;
  color: #999;
  text-align: right;
}

.chat-input-area {
  padding: 15px 20px;
  border-top: 1px solid #eee;
  display: flex;
  gap: 10px;
}

.chat-input {
  flex: 1;
  padding: 10px 15px;
  border: 1px solid #ddd;
  border-radius: 20px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.3s;
}

.chat-input:focus {
  border-color: #8b4513;
}

.send-btn {
  padding: 10px 25px;
  background: #8b4513;
  color: white;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
}

.send-btn:hover {
  background: #6b3410;
}

@media (min-width: 1200px) {
  .chat-content {
    width: 700px;
    max-width: 85%;
    height: 75vh;
  }

  .chat-header {
    padding: 25px;
  }

  .chat-header h3 {
    font-size: 22px;
  }

  .chat-title,
  .chat-dept {
    font-size: 15px;
  }

  .chat-messages {
    padding: 25px;
  }

  .message-content {
    padding: 14px 18px;
  }

  .message-content p {
    font-size: 15px;
  }

  .chat-input-area {
    padding: 20px 25px;
  }

  .send-btn {
    padding: 12px 30px;
    font-size: 15px;
  }

  .expert-list {
    max-width: 1200px;
  }

  .expert-item {
    padding: 30px;
  }

  .expert-avatar {
    width: 120px;
    height: 120px;
  }

  .expert-name {
    font-size: 22px;
  }

  .expert-specialty {
    font-size: 16px;
  }

  .expert-desc {
    font-size: 15px;
  }
}
</style>

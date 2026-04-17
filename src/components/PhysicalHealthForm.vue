<template>
  <div class="health-form-container">
    <h1 class="form-title">中医体质与健康管理档案</h1>
    
    <!-- 步骤指示器 -->
    <div class="step-indicator">
      <div 
        v-for="(step, index) in steps" 
        :key="index"
        class="step-item"
        :class="{ 
          active: currentStep === index, 
          completed: currentStep > index 
        }"
      >
        <div class="step-number">
          <span v-if="currentStep > index" class="checkmark">✓</span>
          <span v-else>{{ index + 1 }}</span>
        </div>
        <div class="step-title">{{ step.title }}</div>
      </div>
    </div>
    
    <form @submit.prevent="handleSubmit" class="health-form">
      <!-- 基本信息 -->
      <section v-if="currentStep === 0" class="form-section">
        <!-- 错误提示 -->
        <div 
          v-if="errorMessage" 
          :class="['message-box', errorMessage.includes('成功') ? 'success-message' : 'error-message']"
        >
          {{ errorMessage }}
        </div>
        <h2 class="section-title">基本信息</h2>
        <div class="form-row">
          <div class="form-group">
            <label>姓名 <span class="required">*</span></label>
            <input v-model="formData.basicInfo.name" type="text" placeholder="请输入姓名" required />
          </div>
          <div class="form-group">
            <label>性别 <span class="required">*</span></label>
            <div class="radio-group">
              <label class="radio-label">
                <input v-model="formData.basicInfo.gender" type="radio" value="male" required />
                <span>男</span>
              </label>
              <label class="radio-label">
                <input v-model="formData.basicInfo.gender" type="radio" value="female" required />
                <span>女</span>
              </label>
            </div>
          </div>
          <div class="form-group">
            <label>年龄 <span class="required">*</span></label>
            <input v-model.number="formData.basicInfo.age" type="number" placeholder="请输入年龄" min="1" max="120" required />
          </div>
        </div>
      </section>

      <!-- 体质辨识 -->
      <section v-if="currentStep === 1" class="form-section">
        <!-- 错误提示 -->
        <div 
          v-if="errorMessage" 
          :class="['message-box', errorMessage.includes('成功') ? 'success-message' : 'error-message']"
        >
          {{ errorMessage }}
        </div>
        <h2 class="section-title">中医体质辨识 <span class="required">*</span></h2>
        <p class="section-desc">请根据您近一年的身体感受，选择最符合的选项（至少选择一种）</p>
        
        <div class="constitution-grid">
          <div 
            v-for="constitution in constitutions" 
            :key="constitution.id"
            class="constitution-card"
            :class="{ active: formData.constitution.includes(constitution.id) }"
            @click="toggleConstitution(constitution.id)"
          >
            <div class="constitution-icon">{{ constitution.icon }}</div>
            <div class="constitution-name">{{ constitution.name }}</div>
            <div class="constitution-desc">{{ constitution.description }}</div>
          </div>
        </div>

        <div class="form-group">
          <label>体质自评说明</label>
          <textarea 
            v-model="formData.constitutionDesc" 
            rows="3" 
            placeholder="请描述您的体质特点、主要症状等"
          ></textarea>
        </div>
      </section>

      <!-- 饮食信息 -->
      <section v-if="currentStep === 2" class="form-section">
        <!-- 错误提示 -->
        <div 
          v-if="errorMessage" 
          :class="['message-box', errorMessage.includes('成功') ? 'success-message' : 'error-message']"
        >
          {{ errorMessage }}
        </div>
        <h2 class="section-title">饮食信息</h2>
        
        <div class="form-row">
          <div class="form-group">
            <label>饮食规律 <span class="required">*</span></label>
            <select v-model="formData.diet.regularity" required>
              <option value="">请选择</option>
              <option value="regular">规律三餐</option>
              <option value="irregular">不规律</option>
              <option value="skip">经常不吃早餐</option>
              <option value="night">常吃夜宵</option>
            </select>
          </div>
          <div class="form-group">
            <label>主食偏好 <span class="required">*</span></label>
            <select v-model="formData.diet.staple" required>
              <option value="">请选择</option>
              <option value="rice">米饭为主</option>
              <option value="noodle">面食为主</option>
              <option value="mixed">粗细搭配</option>
              <option value="low-carb">低碳水饮食</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label>口味偏好（可多选） <span class="required">*</span></label>
          <div class="checkbox-group">
            <label v-for="taste in tastes" :key="taste.id" class="checkbox-label">
              <input v-model="formData.diet.tastes" type="checkbox" :value="taste.id" />
              <span>{{ taste.name }}</span>
            </label>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>饮水习惯 <span class="required">*</span></label>
            <select v-model="formData.diet.water" required>
              <option value="">请选择</option>
              <option value="more">饮水较多（>2000ml/天）</option>
              <option value="normal">正常（1500-2000ml/天）</option>
              <option value="less">饮水较少（<1500ml/天）</option>
              <option value="tea">以茶代水</option>
            </select>
          </div>
          <div class="form-group">
            <label>饮酒情况 <span class="required">*</span></label>
            <select v-model="formData.diet.alcohol" required>
              <option value="">请选择</option>
              <option value="none">不饮酒</option>
              <option value="occasionally">偶尔饮酒</option>
              <option value="often">经常饮酒</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label>特殊饮食</label>
          <div class="checkbox-group">
            <label class="checkbox-label">
              <input v-model="formData.diet.special" type="checkbox" value="vegetarian" />
              <span>素食</span>
            </label>
            <label class="checkbox-label">
              <input v-model="formData.diet.special" type="checkbox" value="spicy" />
              <span>喜辛辣</span>
            </label>
            <label class="checkbox-label">
              <input v-model="formData.diet.special" type="checkbox" value="cold" />
              <span>喜生冷</span>
            </label>
            <label class="checkbox-label">
              <input v-model="formData.diet.special" type="checkbox" value="hot" />
              <span>喜热食</span>
            </label>
            <label class="checkbox-label">
              <input v-model="formData.diet.special" type="checkbox" value="greasy" />
              <span>喜油腻</span>
            </label>
          </div>
        </div>
      </section>

      <!-- 作息信息 -->
      <section v-if="currentStep === 3" class="form-section">
        <!-- 错误提示 -->
        <div 
          v-if="errorMessage" 
          :class="['message-box', errorMessage.includes('成功') ? 'success-message' : 'error-message']"
        >
          {{ errorMessage }}
        </div>
        <h2 class="section-title">作息信息</h2>
        
        <div class="form-row">
          <div class="form-group">
            <label>通常入睡时间 <span class="required">*</span></label>
            <select v-model="formData.sleep.bedtime" required>
              <option value="">请选择</option>
              <option value="before21">21:00前</option>
              <option value="21-22">21:00-22:00</option>
              <option value="22-23">22:00-23:00</option>
              <option value="23-24">23:00-24:00</option>
              <option value="after24">24:00后</option>
            </select>
          </div>
          <div class="form-group">
            <label>通常起床时间 <span class="required">*</span></label>
            <select v-model="formData.sleep.wakeTime" required>
              <option value="">请选择</option>
              <option value="before6">6:00前</option>
              <option value="6-7">6:00-7:00</option>
              <option value="7-8">7:00-8:00</option>
              <option value="8-9">8:00-9:00</option>
              <option value="after9">9:00后</option>
            </select>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>睡眠时长 <span class="required">*</span></label>
            <select v-model="formData.sleep.duration" required>
              <option value="">请选择</option>
              <option value="less6">少于6小时</option>
              <option value="6-7">6-7小时</option>
              <option value="7-8">7-8小时</option>
              <option value="8-9">8-9小时</option>
              <option value="more9">超过9小时</option>
            </select>
          </div>
          <div class="form-group">
            <label>睡眠质量 <span class="required">*</span></label>
            <select v-model="formData.sleep.quality" required>
              <option value="">请选择</option>
              <option value="good">良好，入睡快</option>
              <option value="normal">一般，偶尔失眠</option>
              <option value="poor">较差，经常失眠</option>
              <option value="verypoor">很差，需药物辅助</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label>睡眠问题（可多选） <span class="required">*</span></label>
          <div class="checkbox-group">
            <label class="checkbox-label">
              <input v-model="formData.sleep.problems" type="checkbox" value="difficulty" />
              <span>入睡困难</span>
            </label>
            <label class="checkbox-label">
              <input v-model="formData.sleep.problems" type="checkbox" value="wakeup" />
              <span>易醒</span>
            </label>
            <label class="checkbox-label">
              <input v-model="formData.sleep.problems" type="checkbox" value="dream" />
              <span>多梦</span>
            </label>
            <label class="checkbox-label">
              <input v-model="formData.sleep.problems" type="checkbox" value="early" />
              <span>早醒</span>
            </label>
            <label class="checkbox-label">
              <input v-model="formData.sleep.problems" type="checkbox" value="snore" />
              <span>打鼾</span>
            </label>
          </div>
        </div>

        <div class="form-group">
          <label>午休习惯 <span class="required">*</span></label>
          <div class="radio-group">
            <label class="radio-label">
              <input v-model="formData.sleep.nap" type="radio" value="none" />
              <span>不午休</span>
            </label>
            <label class="radio-label">
              <input v-model="formData.sleep.nap" type="radio" value="short" />
              <span>短暂休息（<30分钟）</span>
            </label>
            <label class="radio-label">
              <input v-model="formData.sleep.nap" type="radio" value="normal" />
              <span>正常午休（30-60分钟）</span>
            </label>
            <label class="radio-label">
              <input v-model="formData.sleep.nap" type="radio" value="long" />
              <span>长时间午休（>60分钟）</span>
            </label>
          </div>
        </div>
      </section>

      <!-- 健康信息 -->
      <section v-if="currentStep === 4" class="form-section">
        <!-- 错误提示 -->
        <div 
          v-if="errorMessage" 
          :class="['message-box', errorMessage.includes('成功') ? 'success-message' : 'error-message']"
        >
          {{ errorMessage }}
        </div>
        <h2 class="section-title">健康信息</h2>
        
        <div class="form-group">
          <label>主要症状（可多选） <span class="required">*</span></label>
          <div class="symptom-grid">
            <label v-for="symptom in symptoms" :key="symptom.id" class="checkbox-label symptom-item">
              <input v-model="formData.health.symptoms" type="checkbox" :value="symptom.id" />
              <span>{{ symptom.name }}</span>
            </label>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>舌象 <span class="required">*</span></label>
            <select v-model="formData.health.tongue" required>
              <option value="">请选择</option>
              <option value="normal">淡红舌，薄白苔</option>
              <option value="pale">淡白舌</option>
              <option value="red">红舌</option>
              <option value="darkred">绛舌</option>
              <option value="purple">紫舌</option>
              <option value="thick">厚腻苔</option>
              <option value="yellow">黄苔</option>
              <option value="dry">燥苔</option>
            </select>
          </div>
          <div class="form-group">
            <label>脉象 <span class="required">*</span></label>
            <select v-model="formData.health.pulse" required>
              <option value="">请选择</option>
              <option value="normal">平和</option>
              <option value="rapid">数脉（快）</option>
              <option value="slow">迟脉（慢）</option>
              <option value="weak">虚脉</option>
              <option value="wiry">弦脉</option>
              <option value="slippery">滑脉</option>
              <option value="choppy">涩脉</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label>既往病史</label>
          <textarea 
            v-model="formData.health.medicalHistory" 
            rows="3" 
            placeholder="请描述您的既往病史、手术史、过敏史等"
          ></textarea>
        </div>

        <div class="form-group">
          <label>目前用药情况</label>
          <textarea 
            v-model="formData.health.medications" 
            rows="2" 
            placeholder="请描述您目前正在服用的药物"
          ></textarea>
        </div>

        <div class="form-group">
          <label>运动习惯 <span class="required">*</span></label>
          <select v-model="formData.health.exercise" required>
            <option value="">请选择</option>
            <option value="none">几乎不运动</option>
            <option value="light">轻度运动（散步等）</option>
            <option value="moderate">中度运动（每周3-5次）</option>
            <option value="intense">高强度运动（每周5次以上）</option>
          </select>
        </div>

        <div class="form-group">
          <label>情志状态 <span class="required">*</span></label>
          <div class="checkbox-group">
            <label class="checkbox-label">
              <input v-model="formData.health.emotions" type="checkbox" value="stress" />
              <span>压力大</span>
            </label>
            <label class="checkbox-label">
              <input v-model="formData.health.emotions" type="checkbox" value="anxiety" />
              <span>焦虑</span>
            </label>
            <label class="checkbox-label">
              <input v-model="formData.health.emotions" type="checkbox" value="depression" />
              <span>抑郁</span>
            </label>
            <label class="checkbox-label">
              <input v-model="formData.health.emotions" type="checkbox" value="irritable" />
              <span>易怒</span>
            </label>
            <label class="checkbox-label">
              <input v-model="formData.health.emotions" type="checkbox" value="calm" />
              <span>平和</span>
            </label>
          </div>
        </div>
      </section>

      <!-- 提交按钮 -->
      <div class="form-actions">
        <button 
          v-if="currentStep > 0" 
          type="button" 
          class="btn btn-secondary" 
          @click="handlePrevious"
        >
          上一步
        </button>
        
        <button 
          v-if="currentStep < steps.length - 1" 
          type="button" 
          class="btn btn-primary" 
          @click="handleNext"
        >
          下一步
        </button>
        
        <button 
          v-if="currentStep === steps.length - 1" 
          type="submit" 
          class="btn btn-primary"
        >
          提交档案
        </button>
        
        <button 
          type="button" 
          class="btn btn-secondary" 
          @click="handleReset"
          :style="{ marginLeft: currentStep === 0 ? '0' : '20px' }"
        >
          重置
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const steps = [
  { title: '基本信息' },
  { title: '体质辨识' },
  { title: '饮食信息' },
  { title: '作息信息' },
  { title: '健康信息' }
]

const currentStep = ref(0)

const constitutions = [
  { id: 'pinghe', name: '平和质', icon: '☯', description: '体态适中，面色红润，精力充沛' },
  { id: 'qixu', name: '气虚质', icon: '💨', description: '容易疲劳，气短懒言，易出汗' },
  { id: 'yangxu', name: '阳虚质', icon: '❄️', description: '怕冷喜暖，手足不温，精神不振' },
  { id: 'yinxu', name: '阴虚质', icon: '🔥', description: '手足心热，口燥咽干，易失眠' },
  { id: 'tanshi', name: '痰湿质', icon: '💧', description: '体型肥胖，腹部肥满，口黏苔腻' },
  { id: 'shire', name: '湿热质', icon: '🌡️', description: '面垢油光，口苦苔黄，易生痤疮' },
  { id: 'xueyu', name: '血瘀质', icon: '🩸', description: '肤色晦暗，舌质紫暗，易有瘀斑' },
  { id: 'qiyu', name: '气郁质', icon: '😔', description: '情绪低落，多愁善感，胸胁胀满' },
  { id: 'tebing', name: '特禀质', icon: '⚠️', description: '过敏体质，易患过敏性鼻炎等' }
]

const tastes = [
  { id: 'sour', name: '酸' },
  { id: 'sweet', name: '甜' },
  { id: 'bitter', name: '苦' },
  { id: 'spicy', name: '辣' },
  { id: 'salty', name: '咸' },
  { id: 'bland', name: '淡' }
]

const symptoms = [
  { id: 'headache', name: '头痛' },
  { id: 'dizzy', name: '眩晕' },
  { id: 'insomnia', name: '失眠' },
  { id: 'fatigue', name: '乏力' },
  { id: 'cough', name: '咳嗽' },
  { id: 'sputum', name: '痰多' },
  { id: 'chest', name: '胸闷' },
  { id: 'palpitation', name: '心悸' },
  { id: 'stomach', name: '胃脘不适' },
  { id: 'bloating', name: '腹胀' },
  { id: 'constipation', name: '便秘' },
  { id: 'diarrhea', name: '腹泻' },
  { id: 'lumbago', name: '腰痛' },
  { id: 'arthralgia', name: '关节痛' },
  { id: 'edema', name: '水肿' },
  { id: 'night-sweat', name: '盗汗' },
  { id: 'chill', name: '畏寒' },
  { id: 'fever', name: '潮热' }
]

const formData = reactive({
  basicInfo: {
    name: '',
    gender: '',
    age: null as number | null
  },
  constitution: [] as string[],
  constitutionDesc: '',
  diet: {
    regularity: '',
    staple: '',
    tastes: [] as string[],
    water: '',
    alcohol: '',
    special: [] as string[]
  },
  sleep: {
    bedtime: '',
    wakeTime: '',
    duration: '',
    quality: '',
    problems: [] as string[],
    nap: ''
  },
  health: {
    symptoms: [] as string[],
    tongue: '',
    pulse: '',
    medicalHistory: '',
    medications: '',
    exercise: '',
    emotions: [] as string[]
  }
})

// 切换体质选择
const toggleConstitution = (id: string) => {
  const index = formData.constitution.indexOf(id)
  if (index > -1) {
    formData.constitution.splice(index, 1)
  } else {
    formData.constitution.push(id)
  }
}

const handlePrevious = () => {
  errorMessage.value = ''
  if (currentStep.value > 0) {
    currentStep.value--
    scrollToTop()
  }
}

const errorMessage = ref('')

const handleNext = () => {
  errorMessage.value = ''
  if (currentStep.value === 0) {
    if (!formData.basicInfo.name) {
      errorMessage.value = '请输入姓名'
      scrollToTop()
      return
    }
    if (!formData.basicInfo.gender) {
      errorMessage.value = '请选择性别'
      scrollToTop()
      return
    }
    if (!formData.basicInfo.age) {
      errorMessage.value = '请输入年龄'
      scrollToTop()
      return
    }
  } else if (currentStep.value === 1) {
    if (formData.constitution.length === 0) {
      errorMessage.value = '请至少选择一种体质'
      scrollToTop()
      return
    }
  } else if (currentStep.value === 2) {
    if (!formData.diet.regularity) {
      errorMessage.value = '请选择饮食规律'
      scrollToTop()
      return
    }
    if (!formData.diet.staple) {
      errorMessage.value = '请选择主食偏好'
      scrollToTop()
      return
    }
    if (!formData.diet.water) {
      errorMessage.value = '请选择饮水习惯'
      scrollToTop()
      return
    }
    if (!formData.diet.alcohol) {
      errorMessage.value = '请选择饮酒情况'
      scrollToTop()
      return
    }
    if (formData.diet.tastes.length === 0) {
      errorMessage.value = '请至少选择一种口味偏好'
      scrollToTop()
      return
    }
  } else if (currentStep.value === 3) {
    if (!formData.sleep.bedtime) {
      errorMessage.value = '请选择入睡时间'
      scrollToTop()
      return
    }
    if (!formData.sleep.wakeTime) {
      errorMessage.value = '请选择起床时间'
      scrollToTop()
      return
    }
    if (!formData.sleep.duration) {
      errorMessage.value = '请选择睡眠时长'
      scrollToTop()
      return
    }
    if (!formData.sleep.quality) {
      errorMessage.value = '请选择睡眠质量'
      scrollToTop()
      return
    }
    if (formData.sleep.problems.length === 0) {
      errorMessage.value = '请至少选择一种睡眠问题'
      scrollToTop()
      return
    }
    if (!formData.sleep.nap) {
      errorMessage.value = '请选择午休习惯'
      scrollToTop()
      return
    }
  } else if (currentStep.value === 4) {
    if (formData.health.symptoms.length === 0) {
      errorMessage.value = '请至少选择一种主要症状'
      scrollToTop()
      return
    }
    if (!formData.health.tongue) {
      errorMessage.value = '请选择舌象'
      scrollToTop()
      return
    }
    if (!formData.health.pulse) {
      errorMessage.value = '请选择脉象'
      scrollToTop()
      return
    }
    if (!formData.health.exercise) {
      errorMessage.value = '请选择运动习惯'
      scrollToTop()
      return
    }
    if (formData.health.emotions.length === 0) {
      errorMessage.value = '请至少选择一种情志状态'
      scrollToTop()
      return
    }
  }
  
  if (currentStep.value < steps.length - 1) {
    currentStep.value++
    scrollToTop()
  }
}

// 滚动到顶部
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

const handleSubmit = () => {
  console.log('提交的表单数据：', formData)
  errorMessage.value = '档案提交成功！'
  setTimeout(() => {
    router.push('/main')
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    })
  }, 2000)
}

const handleReset = () => {
  errorMessage.value = ''
  switch (currentStep.value) {
    case 0:
      formData.basicInfo.name = ''
      formData.basicInfo.gender = ''
      formData.basicInfo.age = null
      break
    case 1:
      formData.constitution = []
      formData.constitutionDesc = ''
      break
    case 2:
      formData.diet.regularity = ''
      formData.diet.staple = ''
      formData.diet.tastes = []
      formData.diet.water = ''
      formData.diet.alcohol = ''
      formData.diet.special = []
      break
    case 3:
      formData.sleep.bedtime = ''
      formData.sleep.wakeTime = ''
      formData.sleep.duration = ''
      formData.sleep.quality = ''
      formData.sleep.problems = []
      formData.sleep.nap = ''
      break
    case 4:
      formData.health.symptoms = []
      formData.health.tongue = ''
      formData.health.pulse = ''
      formData.health.medicalHistory = ''
      formData.health.medications = ''
      formData.health.exercise = ''
      formData.health.emotions = []
      break
  }
}
</script>

<style scoped>
.health-form-container {
  
  margin: 0 auto;
  padding: 20px;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: 100vh;
}

.form-title {
  text-align: center;
  color: #2c3e50;
  font-size: 28px;
  margin-bottom: 30px;
  font-weight: 600;
}

/* 步骤指示器 */
.step-indicator {
  display: flex;
  justify-content: space-between;
  margin-bottom: 30px;
  padding: 0 20px;
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  position: relative;
}

.step-item::before {
  content: '';
  position: absolute;
  top: 20px;
  left: 50%;
  width: 100%;
  height: 2px;
  background: #e0e0e0;
  z-index: 1;
}

.step-item:last-child::before {
  display: none;
}

.step-item.active::before,
.step-item.completed::before {
  background: #4caf50;
}

.step-number {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: #666;
  z-index: 2;
  transition: all 0.3s;
}

.step-item.active .step-number {
  background: #4caf50;
  color: white;
  transform: scale(1.1);
}

.step-item.completed .step-number {
  background: #4caf50;
  color: white;
}

.step-item.completed .step-number .checkmark {
  font-size: 16px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}



.step-title {
  margin-top: 8px;
  font-size: 14px;
  color: #666;
  text-align: center;
  transition: color 0.3s;
}

.step-item.active .step-title {
  color: #4caf50;
  font-weight: 600;
}

.step-item.completed .step-title {
  color: #4caf50;
}

.health-form {
  background: white;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
}

.form-section {
  margin-bottom: 35px;
  padding-bottom: 25px;
  border-bottom: 1px solid #e8e8e8;
}

.form-section:last-of-type {
  border-bottom: none;
}

.section-title {
  color: #1a5f2a;
  font-size: 20px;
  margin-bottom: 8px;
  font-weight: 600;
  display: flex;
  align-items: center;
}

.section-title::before {
  content: '';
  width: 4px;
  height: 20px;
  background: #4caf50;
  margin-right: 10px;
  border-radius: 2px;
}

.section-desc {
  color: #666;
  font-size: 14px;
  margin-bottom: 20px;
  margin-left: 14px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: 500;
  font-size: 14px;
}

.required {
  color: #f44336;
  font-weight: bold;
  margin-left: 4px;
}

.form-group input[type="text"],
.form-group input[type="number"],
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.3s;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #4caf50;
  box-shadow: 0 0 0 3px rgba(76, 175, 80, 0.1);
}

.radio-group,
.checkbox-group {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.radio-label,
.checkbox-label {
  display: flex;
  align-items: center;
  cursor: pointer;
  font-weight: normal;
  color: #555;
  transition: color 0.3s;
}

.radio-label:hover,
.checkbox-label:hover {
  color: #4caf50;
}

.radio-label input,
.checkbox-label input {
  margin-right: 6px;
  cursor: pointer;
}

/* 体质卡片样式 */
.constitution-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 15px;
  margin-bottom: 25px;
}

.constitution-card {
  background: #f8f9fa;
  border: 2px solid transparent;
  border-radius: 12px;
  padding: 15px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
}

.constitution-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.constitution-card.active {
  border-color: #4caf50;
  background: #e8f5e9;
}

.constitution-icon {
  font-size: 32px;
  margin-bottom: 8px;
}

.constitution-name {
  font-weight: 600;
  color: #333;
  margin-bottom: 5px;
}

.constitution-desc {
  font-size: 12px;
  color: #666;
  line-height: 1.4;
}

/* 症状网格 */
.symptom-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 10px;
  margin-bottom: 20px;
}

.symptom-item {
  padding: 8px 12px;
  background: #f5f5f5;
  border-radius: 6px;
  transition: all 0.3s;
}

.symptom-item:hover {
  background: #e8f5e9;
}

.symptom-item input:checked + span {
  color: #4caf50;
  font-weight: 500;
}

/* 按钮样式 */
.form-actions {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #e8e8e8;
}

.btn {
  padding: 12px 40px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-primary {
  background: linear-gradient(135deg, #4caf50 0%, #45a049 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 20px rgba(76, 175, 80, 0.4);
}

.btn-secondary {
  background: #f5f5f5;
  color: #666;
}

.btn-secondary:hover {
  background: #e0e0e0;
}

/* 消息提示 */
.message-box {
  padding: 12px 20px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-size: 14px;
  font-weight: 500;
  animation: fadeIn 0.3s ease-in-out;
}

.error-message {
  background: #ffebee;
  color: #c62828;
  border-left: 4px solid #f44336;
}

.success-message {
  background: #e8f5e9;
  color: #2e7d32;
  border-left: 4px solid #4caf50;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 响应式 */
@media (min-width: 1200px) {
  .health-form-container {
    width: 90%;
    padding: 25px;
  }
  
  .form-title {
    font-size: 32px;
    margin-bottom: 40px;
  }
  
  .health-form {
    padding: 40px;
  }
  
  .step-indicator {
    padding: 0 25px;
  }
  
  .form-section {
    margin-bottom: 45px;
    padding-bottom: 35px;
  }
  
  .form-row {
    gap: 25px;
    margin-bottom: 25px;
  }
  
  .form-group {
    margin-bottom: 25px;
  }
  
  .form-group label {
    font-size: 15px;
  }
  
  .form-group input[type="text"],
  .form-group input[type="number"],
  .form-group select,
  .form-group textarea {
    padding: 12px 14px;
    font-size: 15px;
  }
  
  .radio-group,
  .checkbox-group {
    gap: 20px;
  }
  
  .constitution-grid {
    gap: 20px;
    margin-bottom: 35px;
  }
  
  .constitution-card {
    padding: 20px;
  }
  
  .symptom-grid {
    gap: 15px;
    margin-bottom: 25px;
  }
  
  .symptom-item {
    padding: 10px 14px;
  }
  
  .form-actions {
    margin-top: 40px;
    padding-top: 30px;
    gap: 25px;
  }
  
  .btn {
    padding: 14px 50px;
    font-size: 17px;
  }
  
  .message-box {
    padding: 15px 25px;
    margin-bottom: 25px;
    font-size: 15px;
  }
}

@media (max-width: 600px) {
  .health-form-container {
    padding: 10px;
  }
  
  .form-title {
    font-size: 24px;
    margin-bottom: 25px;
  }
  
  .health-form {
    padding: 20px;
    border-radius: 12px;
  }
  
  .step-indicator {
    padding: 0 10px;
  }
  
  .step-title {
    font-size: 12px;
  }
  
  .step-number {
    width: 32px;
    height: 32px;
    font-size: 12px;
  }
  
  .step-item::before {
    top: 16px;
  }
  
  .form-section {
    margin-bottom: 25px;
    padding-bottom: 15px;
  }
  
  .section-title {
    font-size: 18px;
  }
  
  .section-desc {
    font-size: 13px;
  }
  
  .form-row {
    grid-template-columns: 1fr;
    gap: 15px;
    margin-bottom: 15px;
  }
  
  .form-group {
    margin-bottom: 15px;
  }
  
  .form-group label {
    font-size: 13px;
  }
  
  .form-group input[type="text"],
  .form-group input[type="number"],
  .form-group select,
  .form-group textarea {
    padding: 8px 10px;
    font-size: 13px;
  }
  
  .radio-group,
  .checkbox-group {
    gap: 10px;
  }
  
  .radio-label,
  .checkbox-label {
    font-size: 13px;
  }
  
  .constitution-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    margin-bottom: 20px;
  }
  
  .constitution-card {
    padding: 10px;
  }
  
  .constitution-icon {
    font-size: 24px;
  }
  
  .constitution-name {
    font-size: 14px;
  }
  
  .constitution-desc {
    font-size: 11px;
  }
  
  .symptom-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
    margin-bottom: 15px;
  }
  
  .symptom-item {
    padding: 6px 8px;
    font-size: 12px;
  }
  
  .form-actions {
    flex-direction: column;
    align-items: center;
    margin-top: 20px;
    padding-top: 15px;
    gap: 12px;
  }
  
  .btn {
    width: 100%;
    max-width: 300px;
    padding: 12px 20px;
    font-size: 15px;
  }
  
  .message-box {
    padding: 10px 15px;
    margin-bottom: 15px;
    font-size: 13px;
  }
}
</style>

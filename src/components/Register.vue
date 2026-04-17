<template>
  <div class="register-wrapper">
    <div class="register-box">
      <h2 class="register-title">注册</h2>
      <form class="register-form" @submit.prevent="submitRegister">
        <div class="form-group">
          <label for="username">账号</label>
          <input
            id="username"
            v-model="registerForm.username"
            type="text"
            placeholder="请输入用户名"
            required
          />
        </div>

        <div class="form-group">
          <label for="password">密码</label>
          <input
            id="password"
            v-model="registerForm.password"
            type="password"
            placeholder="请输入密码（不少于6位）"
            required
          />
        </div>

        <div class="form-group">
          <label for="confirmPassword">确认密码</label>
          <input
            id="confirmPassword"
            v-model="registerForm.confirmPassword"
            type="password"
            placeholder="请再次输入密码"
            required
          />
        </div>

        <button type="submit" class="register-btn">立即注册</button>
      </form>
      
      <div class="link-wrap">
        <span class="tip-text">已有账号？</span>
        <span class="login-link" @click="goLogin">去登录</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const registerForm = ref({
  username: '',
  password: '',
  confirmPassword: ''
})

const submitRegister = () => {
  if (!registerForm.value.username || !registerForm.value.password || !registerForm.value.confirmPassword) {
    alert('所有字段不能为空')
    return
  }
  if (registerForm.value.password.length < 6) {
    alert('密码长度不能少于6位')
    return
  }
  if (registerForm.value.password !== registerForm.value.confirmPassword) {
    alert('两次输入的密码不一致')
    return
  }
  alert('注册成功，欢迎使用！')
  router.push({
    path: '/login',
    query: {
      username: registerForm.value.username,
      password: registerForm.value.password
    }
  })
}

const goLogin = () => {
  router.push('/login')
}
</script>

<style scoped>
.register-wrapper {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)),
    url('../photos/Loginp.png') no-repeat center;
  background-size: cover;
  display: flex;
  justify-content: center;
  align-items: center;
}
.register-box {
  width: 400px;
  padding: 10px 30px;
  background: rgba(255, 255, 255, 0.4);
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.1);
  backdrop-filter: blur(3px);
}
.register-title {
  text-align: center;
  margin-bottom: 30px;
  font-size: 30px;
  color: #ffbbbbff;
  font-weight: 600;
  text-shadow: 
    2px 2px 4px rgba(0, 0, 0, 0.5),
    -1px -1px 0 #8b4513,
    1px -1px 0 #8b4513,
    -1px 1px 0 #8b4513,
    1px 1px 0 #8b4513;
}
.register-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.form-group label {
  color: #333;
  font-weight: 500;
  font-size: 14px;
}
.form-group input {
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.3s;
}
.form-group input:focus {
  border-color: #409eff;
}
.register-btn {
  width: 100%;
  height: 40px;
  background: #409eff;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.3s;
}
.register-btn:hover {
  background: #66b1ff;
}
.link-wrap {
  margin-top: 20px;
  text-align: center;
}
.tip-text {
  color: #666;
  font-size: 14px;
}
.login-link {
  color: #409eff;
  font-size: 14px;
  margin-left: 6px;
  cursor: pointer;
}
.login-link:hover {
  text-decoration: underline;
}

/* 响应式布局 */
@media (min-width: 1200px) {
  .register-box {
    width: 450px;
    padding: 50px 40px;
  }
  .register-title {
    font-size: 28px;
    margin-bottom: 40px;
  }
  .form-group label {
    font-size: 15px;
  }
  .form-group input {
    padding: 14px 18px;
    font-size: 15px;
  }
  .register-btn {
    height: 45px;
    font-size: 17px;
  }
}

@media (max-width: 600px) {
  .register-wrapper {
    padding: 20px;
  }
  .register-box {
    width: 100%;
    max-width: 350px;
    padding: 30px 20px;
  }
  .register-title {
    font-size: 22px;
    margin-bottom: 25px;
  }
  .form-group input {
    padding: 10px 14px;
  }
  .register-btn {
    height: 38px;
    font-size: 15px;
  }
}
</style>
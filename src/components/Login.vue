<template>
  <div class="login-wrapper">
    <div class="login-box">
      <h2 class="login-title">中医药健康陪伴系统</h2>
      <form class="login-form" @submit.prevent="submitLogin">
        <div class="form-group">
          <label for="username">账号</label>
          <input
            id="username"
            v-model="loginForm.username"
            type="text"
            placeholder="请输入用户名/账号"
            required
          />
        </div>

        <div class="form-group">
          <label for="password">密码</label>
          <input
            id="password"
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            required
          />
        </div>

        <button type="submit" class="login-btn">立即登录</button>
      </form>
      <div class="link-wrap">
        <span class="tip-text">还没有账号？</span>
        <span class="register-link" @click="goRegister">立即注册</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const loginForm = ref({
  username: '',
  password: ''
})

onMounted(() => {
  if (route.query.username) {
    loginForm.value.username = route.query.username
  }
  if (route.query.password) {
    loginForm.value.password = route.query.password
  }
})

const submitLogin = () => {
  if (!loginForm.value.username || !loginForm.value.password) {
    alert('账号和密码不能为空')
    return
  }
  if (loginForm.value.password.length < 6) {
    alert('密码长度不能少于6位')
    return
  }
  alert('登录成功，欢迎使用！')
  router.push('/health-form')
}

const goRegister = () => {
  router.push('/register')
}
</script>

<style scoped>
.login-wrapper {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)),
    url('../photos/Loginp.png') no-repeat center;
  background-size: cover;
  display: flex;
  justify-content: center;
  align-items: center;
}
.login-box {
  width: 400px;
  padding: 40px 30px;
  background: rgba(255, 255, 255, 0.4);
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(3px);
}
.login-title {
  text-align: center;
  margin-bottom: 30px;
  color: #ffbbbbff;
  font-weight: 600;
  font-size: 30px;
  text-shadow: 
    2px 2px 4px rgba(198, 198, 198, 0.5),
    -1px -1px 0 #8b4513,
    1px -1px 0 #8b4513,
    -1px 1px 0 #8b4513,
    1px 1px 0 #8b4513;
}
.login-form {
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
.login-btn {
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
.login-btn:hover {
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
.register-link {
  color: #409eff;
  font-size: 14px;
  margin-left: 6px;
  cursor: pointer;
}
.register-link:hover {
  text-decoration: underline;
}

/* 响应式布局 */
@media (min-width: 1200px) {
  .login-box {
    width: 450px;
    padding: 50px 40px;
  }
  .login-title {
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
  .login-btn {
    height: 45px;
    font-size: 17px;
  }
}

@media (max-width: 600px) {
  .login-wrapper {
    padding: 20px;
  }
  .login-box {
    width: 100%;
    max-width: 350px;
    padding: 30px 20px;
  }
  .login-title {
    font-size: 22px;
    margin-bottom: 25px;
  }
  .form-group input {
    padding: 10px 14px;
  }
  .login-btn {
    height: 38px;
    font-size: 15px;
  }
}
</style>
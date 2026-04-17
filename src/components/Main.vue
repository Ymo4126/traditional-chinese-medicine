<template>
  <div class="app">
    <!-- 导航栏 -->
    <nav class="navbar">
      <div class="navbar-container">
        <div class="logo">
          <h1 class="logout-text" @click="handleLogout" title="点击退出登录">中医药健康陪伴系统</h1>
        </div>
        <div class="nav-links">
          <button 
            v-for="item in navItems" 
            :key="item.id"
            class="nav-link"
            :class="{ active: currentPage === item.id }"
            @click="navigateTo(item.id)"
          >
            {{ item.name }}
          </button>
        </div>
      </div>
    </nav>

    <!-- 内容区域 -->
    <div class="content">
      <HomePage v-if="currentPage === 'home'" />
      <HealthForum v-else-if="currentPage === 'forum'" />
      <ExpertZone v-else-if="currentPage === 'expert'" />
      <KnowledgeShare v-else-if="currentPage === 'knowledge'" />
      <Shop
        v-else-if="currentPage === 'shop'"
        @viewDetail="viewProductDetail"
        @createOrder="createOrder"
      />
      <ProductDetail
        v-else-if="currentPage === 'productDetail' && selectedProduct"
        :product="selectedProduct"
        @back="backToShop"
        @switch="switchProduct"
        @addToCart="addToCartFromDetail"
      />
      <OrderManagement
        v-else-if="currentPage === 'orders'"
        :orders="orders"
        @goToShop="navigateTo('shop')"
      />
      <Profile v-else-if="currentPage === 'profile'" />
    </div>

    <!-- 底部页脚 -->
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-links">
          <a href="#">关于我们</a>
          <a href="#">联系我们</a>
          <a href="#">隐私协议</a>
          <a href="#">服务条款</a>
        </div>
        <div class="footer-info">
          <p>中医药健康陪伴系统 - “朏”你莫属桌面宠物</p>
          <p>© 2026 版权所有</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import HomePage from './HomePage.vue'
import HealthForum from './HealthForum.vue'
import ExpertZone from './ExpertZone.vue'
import KnowledgeShare from './KnowledgeShare.vue'
import Shop from './Shop.vue'
import ProductDetail from './ProductDetail.vue'
import OrderManagement from './OrderManagement.vue'
import Profile from './Profile.vue'

interface Product {
  id: number
  name: string
  description: string
  price: number
  image: string
  category: 'herb' | 'skin'
  tag?: string
  stock: number
  details?: string
  usage?: string
  origin?: string
}

interface OrderItem {
  id: number
  name: string
  price: number
  image: string
  category: 'herb' | 'skin'
  quantity: number
}

interface Order {
  id: number
  orderNo: string
  createTime: string
  status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled'
  items: OrderItem[]
  totalAmount: number
  deliveryTime?: string
}

const router = useRouter()

const currentPage = ref('home')
const selectedProduct = ref<Product | null>(null)

// 订单数据（从购物车创建的订单）
const orders = ref<Order[]>([
  // 配送中订单
  {
    id: 1001,
    orderNo: 'TCM20260415001',
    createTime: '2026-04-15 14:30:00',
    status: 'shipped',
    items: [
      {
        id: 1,
        name: '宁夏枸杞',
        price: 68,
        image: '/photos/zy1.png',
        category: 'herb',
        quantity: 3
      },
      {
        id: 2,
        name: '当归片',
        price: 128,
        image: '/photos/zy2.png',
        category: 'herb',
        quantity: 1
      }
    ],
    totalAmount: 332,
    deliveryTime: '2026-04-18'
  },
  {
    id: 1002,
    orderNo: 'TCM20260414002',
    createTime: '2026-04-14 09:15:00',
    status: 'shipped',
    items: [
      {
        id: 101,
        name: '古风汉服套装',
        price: 128,
        image: '/photos/doctor/101433.jpg',
        category: 'skin',
        quantity: 1
      },
      {
        id: 102,
        name: '青花瓷旗袍',
        price: 88,
        image: '/photos/doctor/101434.jpg',
        category: 'skin',
        quantity: 2
      }
    ],
    totalAmount: 304,
    deliveryTime: '2026-04-17'
  },
  // 已完成订单
  {
    id: 2001,
    orderNo: 'TCM20260410001',
    createTime: '2026-04-10 16:45:00',
    status: 'completed',
    items: [
      {
        id: 3,
        name: '三七粉',
        price: 268,
        image: '/photos/zy3.png',
        category: 'herb',
        quantity: 1
      },
      {
        id: 4,
        name: '红枣',
        price: 45,
        image: '/photos/zy11.png',
        category: 'herb',
        quantity: 2
      },
      {
        id: 5,
        name: '黄芪片',
        price: 88,
        image: '/photos/zy t1.png',
        category: 'herb',
        quantity: 1
      }
    ],
    totalAmount: 446
  },
  {
    id: 2002,
    orderNo: 'TCM20260408002',
    createTime: '2026-04-08 11:20:00',
    status: 'completed',
    items: [
      {
        id: 103,
        name: '中药香囊',
        price: 18,
        image: '/photos/doctor/101435.jpg',
        category: 'skin',
        quantity: 5
      }
    ],
    totalAmount: 90
  },
  {
    id: 2003,
    orderNo: 'TCM20260405003',
    createTime: '2026-04-05 08:30:00',
    status: 'completed',
    items: [
      {
        id: 6,
        name: '人参片',
        price: 388,
        image: '/photos/zy4.png',
        category: 'herb',
        quantity: 1
      }
    ],
    totalAmount: 388
  },
  // 已取消订单
  {
    id: 3001,
    orderNo: 'TCM20260412001',
    createTime: '2026-04-12 13:00:00',
    status: 'cancelled',
    items: [
      {
        id: 7,
        name: '灵芝孢子粉',
        price: 298,
        image: '/photos/zy5.png',
        category: 'herb',
        quantity: 1
      }
    ],
    totalAmount: 298
  },
  {
    id: 3002,
    orderNo: 'TCM20260409002',
    createTime: '2026-04-09 17:50:00',
    status: 'cancelled',
    items: [
      {
        id: 8,
        name: '阿胶糕',
        price: 168,
        image: '/photos/zy6.png',
        category: 'herb',
        quantity: 2
      },
      {
        id: 104,
        name: '古风发簪',
        price: 38,
        image: '/photos/doctor/101436.jpg',
        category: 'skin',
        quantity: 1
      }
    ],
    totalAmount: 374
  },
  {
    id: 3003,
    orderNo: 'TCM20260403003',
    createTime: '2026-04-03 10:10:00',
    status: 'cancelled',
    items: [
      {
        id: 9,
        name: '冬虫夏草',
        price: 888,
        image: '/photos/zy7.png',
        category: 'herb',
        quantity: 1
      }
    ],
    totalAmount: 888
  }
])

// 生成订单号
const generateOrderNo = () => {
  const date = new Date()
  const dateStr = date.getFullYear().toString() +
    String(date.getMonth() + 1).padStart(2, '0') +
    String(date.getDate()).padStart(2, '0')
  const random = String(Math.floor(Math.random() * 1000)).padStart(3, '0')
  return `TCM${dateStr}${random}`
}

// 格式化时间
const formatTime = (date: Date) => {
  return date.getFullYear() + '-' +
    String(date.getMonth() + 1).padStart(2, '0') + '-' +
    String(date.getDate()).padStart(2, '0') + ' ' +
    String(date.getHours()).padStart(2, '0') + ':' +
    String(date.getMinutes()).padStart(2, '0') + ':' +
    String(date.getSeconds()).padStart(2, '0')
}

// 从购物车创建订单
const createOrder = (items: OrderItem[], totalAmount: number) => {
  const newOrder: Order = {
    id: Date.now(),
    orderNo: generateOrderNo(),
    createTime: formatTime(new Date()),
    status: 'pending',
    items: items.map(item => ({ ...item })),
    totalAmount: totalAmount
  }
  orders.value.unshift(newOrder)
  alert(`订单创建成功！\n订单号：${newOrder.orderNo}\n金额：¥${totalAmount}`)
}

const navItems = [
  { id: 'home', name: '首页' },
  { id: 'forum', name: '养生论坛' },
  { id: 'expert', name: '专家专区' },
  { id: 'knowledge', name: '知识分享' },
  { id: 'shop', name: '商城' },
  { id: 'orders', name: '订单管理' },
  { id: 'profile', name: '个人主页' }
]

const navigateTo = (pageId: string) => {
  currentPage.value = pageId
  selectedProduct.value = null
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

const viewProductDetail = (product: Product) => {
  selectedProduct.value = product
  currentPage.value = 'productDetail'
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

const backToShop = () => {
  currentPage.value = 'shop'
  selectedProduct.value = null
}

const switchProduct = (product: Product) => {
  selectedProduct.value = product
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

const addToCartFromDetail = (product: Product, quantity: number) => {
  alert(`已将 ${quantity} 件 ${product.name} 加入购物车`)
}

const handleLogout = () => {
  if (confirm('确定要退出登录吗？')) {
    router.push('/login')
  }
}
</script>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: url('/photos/f4.png') no-repeat center center fixed;
  background-size: cover;
}

.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: #c5a77fff;
  color: #333;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.navbar-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  max-width: 1200px;
  margin: 0 auto;
  height: 60px;
}

.logo h1 {
  font-size: 18px;
  margin: 0;
  color: #333;
}

.logout-text {
  cursor: pointer;
  transition: all 0.3s;
  user-select: none;
  font-family: "STKaiti", "KaiTi", "楷体", serif;
}

.logout-text:hover {
  color: #8b4513;
  text-shadow: 0 0 8px rgba(139, 69, 19, 0.3);
}

.nav-links {
  display: flex;
  gap: 15px;
}

.nav-link {
  background: transparent;
  border: none;
  color: #333;
  font-size: 14px;
  padding: 8px 16px;
  cursor: pointer;
  transition: all 0.3s;
}

/* 导航栏响应式 - 全屏时 */
@media (min-width: 1200px) {
  .navbar-container {
    padding: 0 40px;
  }
  .logo h1 {
    font-size: 22px;
  }
  .nav-links {
    gap: 30px;
  }
  .nav-link {
    font-size: 16px;
    padding: 10px 24px;
  }
}

.nav-link:hover {
  color: #8b4513;
}

.nav-link.active {
  background: url('/photos/zy t1.png') no-repeat center center;
  background-size: cover;
  color: #fff;
  font-weight: bold;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
  border-radius: 4px;
}

.content {
  flex: 1;
  margin-top: 59px;
  width: 90%;
  max-width: 1400px;
  margin-left: auto;
  margin-right: auto;
  overflow-y: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.content::-webkit-scrollbar {
  display: none;
}

/* 底部页脚 */
.footer {
  background: #1a1a1a;
  color: #999;
  padding: 20px 0;
  text-align: center;
  font-size: 13px;
}

.footer-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-links {
  margin-bottom: 15px;
}

.footer-links a {
  color: #ccc;
  text-decoration: none;
  margin: 0 15px;
  transition: color 0.3s;
}

.footer-links a:hover {
  color: #fff;
}

.footer-info p {
  margin: 5px 0;
  line-height: 1.6;
}
</style>
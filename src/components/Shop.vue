<template>
  <div class="shop-page">
    <!-- 页面头部 -->
    <div class="shop-header">
      <h1 class="shop-title">中医药商城</h1>
    </div>

    <!-- 悬浮购物车按钮 -->
    <div class="cart-float-btn" @click="openCart">
      <span class="cart-icon">🛒</span>
      <span class="cart-count" v-if="cartItems.length > 0">{{ cartItems.length }}</span>
    </div>

    <!-- 搜索栏 -->
    <div class="search-bar">
      <input
        v-model="searchInput"
        type="text"
        placeholder="搜索商品名称..."
        class="search-input"
        @keyup.enter="doSearch"
      />
      <button class="search-btn" @click="doSearch">搜索</button>
      <button v-if="isSearching" class="reset-btn" @click="resetSearch">重置</button>
    </div>

    <!-- 分类切换 -->
    <div class="category-tabs">
      <button
        :class="['tab-btn', { active: currentCategory === 'herb' }]"
        @click="currentCategory = 'herb'"
      >
        <span class="tab-icon">🌿</span>
        <span class="tab-text">中药材</span>
      </button>
      <button
        :class="['tab-btn', { active: currentCategory === 'skin' }]"
        @click="currentCategory = 'skin'"
      >
        <span class="tab-icon">👘</span>
        <span class="tab-text">皮肤配饰</span>
      </button>
    </div>

    <!-- 商品列表 -->
    <div class="products-grid">
      <div
        v-for="product in filteredProducts"
        :key="product.id"
        class="product-card"
        @click="goToDetail(product)"
      >
        <div class="product-image">
          <img :src="product.image" :alt="product.name" />
          <div v-if="product.tag" class="product-tag">{{ product.tag }}</div>
        </div>
        <div class="product-info">
          <h3 class="product-name">{{ product.name }}</h3>
          <p class="product-desc">{{ product.description }}</p>
          <div class="product-footer">
            <span class="product-price">¥{{ product.price }}</span>
            <button
              class="add-cart-btn"
              @click.stop="addToCart(product)"
            >
              加入购物车
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 购物车弹窗 -->
    <div v-if="showCart" class="cart-modal-overlay" @click="closeCart">
      <div class="cart-modal" @click.stop>
        <div class="cart-header">
          <h3>🛒 购物车</h3>
          <button class="close-btn" @click="closeCart">×</button>
        </div>
        <div class="cart-body">
          <div v-if="cartItems.length === 0" class="cart-empty">
            <span class="empty-icon">🛒</span>
            <p>购物车是空的</p>
            <button class="continue-btn" @click="closeCart">继续购物</button>
          </div>
          <div v-else class="cart-items">
            <div
              v-for="(item, index) in cartItems"
              :key="index"
              class="cart-item"
            >
              <img :src="item.image" :alt="item.name" class="item-image" />
              <div class="item-info">
                <h4 class="item-name">{{ item.name }}</h4>
                <p class="item-category">{{ item.category === 'herb' ? '中药材' : '皮肤配饰' }}</p>
                <span class="item-price">¥{{ item.price }}</span>
              </div>
              <div class="item-quantity">
                <button class="qty-btn" @click="decreaseQty(index)">-</button>
                <span class="qty-value">{{ item.quantity }}</span>
                <button class="qty-btn" @click="increaseQty(index)">+</button>
              </div>
              <button class="remove-btn" @click="removeFromCart(index)">🗑️</button>
            </div>
          </div>
        </div>
        <div v-if="cartItems.length > 0" class="cart-footer">
          <div class="cart-total">
            <span>合计：</span>
            <span class="total-price">¥{{ cartTotal }}</span>
          </div>
          <button class="checkout-btn" @click="checkout">去结算</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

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

interface CartItem extends Product {
  quantity: number
}

const emit = defineEmits<{
  (e: 'viewDetail', product: Product): void
  (e: 'createOrder', items: CartItem[], totalAmount: number): void
}>()

const currentCategory = ref<'herb' | 'skin'>('herb')
const showCart = ref(false)
const searchInput = ref('')
const searchQuery = ref('')
const isSearching = ref(false)

// 购物车数据
const cartItems = ref<CartItem[]>([])

// 中药材商品
const herbProducts: Product[] = [
  {
    id: 1,
    name: '宁夏枸杞',
    description: '特级免洗枸杞，滋补肝肾，益精明目',
    price: 68,
    image: '/photos/zy1.png',
    category: 'herb',
    tag: '热销',
    stock: 100,
    details: '精选宁夏中宁枸杞，颗粒饱满，色泽红润。富含枸杞多糖、胡萝卜素等多种营养成分。',
    usage: '每日10-20克，可泡水、煮粥、炖汤',
    origin: '宁夏中宁'
  },
  {
    id: 2,
    name: '当归片',
    description: '甘肃岷县当归，补血活血，调经止痛',
    price: 128,
    image: '/photos/zy2.png',
    category: 'herb',
    stock: 80,
    details: '选用甘肃岷县道地当归，切片均匀，油性足，香气浓郁。',
    usage: '煎服6-12克，或入丸散',
    origin: '甘肃岷县'
  },
  {
    id: 3,
    name: '三七粉',
    description: '云南文山三七，活血化瘀，消肿止痛',
    price: 268,
    image: '/photos/zy3.png',
    category: 'herb',
    tag: '精品',
    stock: 50,
    details: '云南文山20头三七，超细粉工艺，吸收更好。',
    usage: '每日3-6克，温水冲服',
    origin: '云南文山'
  },
  {
    id: 4,
    name: '红枣',
    description: '新疆和田大枣，补中益气，养血安神',
    price: 45,
    image: '/photos/zy11.png',
    category: 'herb',
    stock: 200,
    details: '新疆和田特级大枣，肉厚核小，甜度高。',
    usage: '每日3-5枚，可直接食用或煮粥',
    origin: '新疆和田'
  },
  {
    id: 5,
    name: '黄芪片',
    description: '内蒙古黄芪，补气升阳，固表止汗',
    price: 88,
    image: '/photos/zy t1.png',
    category: 'herb',
    stock: 120,
    details: '内蒙古野生黄芪，切片厚实，豆香味浓。',
    usage: '煎服9-30克',
    origin: '内蒙古'
  },
  {
    id: 6,
    name: '菊花',
    description: '杭白菊，散风清热，平肝明目',
    price: 38,
    image: '/photos/zy t2.png',
    category: 'herb',
    tag: '新品',
    stock: 150,
    details: '浙江桐乡杭白菊，花朵完整，清香淡雅。',
    usage: '泡茶，每次5-10朵',
    origin: '浙江桐乡'
  }
]

// 皮肤配饰商品
const skinProducts: Product[] = [
  {
    id: 101,
    name: '古风汉服套装',
    description: '传统汉服风格，优雅大方',
    price: 128,
    image: '/photos/doctor/1.jpg',
    category: 'skin',
    tag: '热门',
    stock: 999,
    details: '精致的古风汉服套装，包含上衣、下裙和腰带。',
    usage: 'Live2D模型皮肤'
  },
  {
    id: 102,
    name: '玉佩挂饰',
    description: '精美玉佩，增添古典韵味',
    price: 38,
    image: '/photos/doctor/2.jpg',
    category: 'skin',
    stock: 999,
    details: '温润如玉的挂饰，可搭配各种服装。'
  },
  {
    id: 103,
    name: '医师袍',
    description: '传统中医师服装，专业端庄',
    price: 88,
    image: '/photos/doctor/3.jpg',
    category: 'skin',
    stock: 999,
    details: '传统中医师白袍，体现专业与儒雅。',
    usage: 'Live2D模型皮肤'
  },
  {
    id: 104,
    name: '发簪',
    description: '古典发簪，点缀发型',
    price: 28,
    image: '/photos/doctor/4.jpg',
    category: 'skin',
    tag: '新品',
    stock: 999,
    details: '精美的古典发簪，多种样式可选。'
  },
  {
    id: 105,
    name: '折扇',
    description: '文人雅士必备，风度翩翩',
    price: 48,
    image: '/photos/doctor/101356.jpg',
    category: 'skin',
    stock: 999,
    details: '精致的折扇配饰，可开合展示。'
  },
  {
    id: 106,
    name: '药囊香包',
    description: '中药香囊，清香怡人',
    price: 18,
    image: '/photos/doctor/101435.jpg',
    category: 'skin',
    stock: 999,
    details: '内含艾草、苍术等中药材，香气持久。'
  }
]

const doSearch = () => {
  searchQuery.value = searchInput.value
  isSearching.value = !!searchInput.value.trim()
}

const resetSearch = () => {
  searchInput.value = ''
  searchQuery.value = ''
  isSearching.value = false
}

const filteredProducts = computed(() => {
  const products = currentCategory.value === 'herb' ? herbProducts : skinProducts
  if (!searchQuery.value.trim()) {
    return products
  }
  const query = searchQuery.value.toLowerCase()
  return products.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.description.toLowerCase().includes(query)
  )
})

const cartTotal = computed(() => {
  return cartItems.value.reduce((total, item) => total + item.price * item.quantity, 0)
})

const openCart = () => {
  showCart.value = true
}

const closeCart = () => {
  showCart.value = false
}

const addToCart = (product: Product) => {
  const existingItem = cartItems.value.find(item => item.id === product.id)
  if (existingItem) {
    existingItem.quantity++
  } else {
    cartItems.value.push({ ...product, quantity: 1 })
  }
}

const removeFromCart = (index: number) => {
  cartItems.value.splice(index, 1)
}

const increaseQty = (index: number) => {
  cartItems.value[index].quantity++
}

const decreaseQty = (index: number) => {
  if (cartItems.value[index].quantity > 1) {
    cartItems.value[index].quantity--
  }
}

const checkout = () => {
  if (cartItems.value.length === 0) return

  // 创建订单
  emit('createOrder', [...cartItems.value], cartTotal.value)

  // 清空购物车
  cartItems.value = []
  showCart.value = false
}

const goToDetail = (product: Product) => {
  emit('viewDetail', product)
}
</script>

<style scoped>
.shop-page {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

/* 头部 */
.shop-header {
  text-align: center;
  margin-bottom: 30px;
  padding: 20px;
}

.shop-title {
  font-size: 40px;
  color: #333;
  margin: 0;
  font-family: "STKaiti", "KaiTi", "楷体", serif;
  text-shadow:
    2px 2px 4px rgba(255, 255, 255, 0.5),
    -1px -1px 0 #a6a6a6ff,
    1px -1px 0 #a6a6a6ff,
    -1px 1px 0 #a6a6a6ff,
    1px 1px 0 #a6a6a6ff;
}

/* 悬浮购物车按钮 */
.cart-float-btn {
  position: fixed;
  bottom: 100px;
  right: 30px;
  width: 60px;
  height: 60px;
  background: #ffffffff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  transition: all 0.3s;
  z-index: 100;
}

.cart-float-btn:hover {
  transform: scale(1.1);
  background: #edededff;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.3);
}

.cart-float-btn .cart-icon {
  font-size: 28px;
}

.cart-float-btn .cart-count {
  position: absolute;
  top: -5px;
  right: -5px;
  width: 24px;
  height: 24px;
  background: #e74c3c;
  color: #fff;
  border-radius: 50%;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  border: 2px solid #fff;
}

/* 搜索栏 */
.search-bar {
  display: flex;
  gap: 15px;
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
  border-color: #c5a77f;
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

/* 分类标签 */
.category-tabs {
  display: flex;
  gap: 20px;
  margin-bottom: 25px;
  justify-content: center;
}

.tab-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px 40px;
  border: 2px solid #d4c4a8;
  background: #fff;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 16px;
  color: #666;
}

.tab-btn:hover {
  background: #faf7f2;
  border-color: #c5a77f;
}

.tab-btn.active {
  background: #c5a77f;
  color: #fff;
  border-color: #e3c193ff;

  box-shadow: 0 4px 12px rgba(197, 167, 127, 0.3);
}

.tab-icon {
  font-size: 20px;
}

.tab-text {
  font-weight: 500;
}

/* 商品网格 */
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 25px;
}

.product-card {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s;
}

.product-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
}

.product-image {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.product-tag {
  position: absolute;
  top: 10px;
  left: 10px;
  background: #e74c3c;
  color: #fff;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.product-info {
  padding: 20px;
}

.product-name {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
}

.product-desc {
  font-size: 13px;
  color: #666;
  margin: 0 0 15px 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-price {
  font-size: 24px;
  font-weight: bold;
  color: #e74c3c;
}

.add-cart-btn {
  padding: 8px 16px;
  background: #c5a77f;
  color: #fff;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.3s;
}

.add-cart-btn:hover {
  background: #b59870;
  transform: scale(1.05);
}

/* 购物车弹窗 */
.cart-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
}

.cart-modal {
  background: #fff;
  border-radius: 20px;
  width: 100%;
  max-width: 600px;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 25px;
  border-bottom: 1px solid #eee;
}

.cart-header h3 {
  margin: 0;
  font-size: 20px;
  color: #333;
}

.close-btn {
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
}

.close-btn:hover {
  background: #e0e0e0;
}

.cart-body {
  flex: 1;
  overflow-y: auto;
  padding: 20px 25px;
}

.cart-empty {
  text-align: center;
  padding: 40px;
}

.empty-icon {
  font-size: 60px;
  opacity: 0.3;
}

.cart-empty p {
  color: #999;
  margin: 15px 0;
}

.continue-btn {
  padding: 10px 30px;
  background: #c5a77f;
  color: #fff;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
}

.continue-btn:hover {
  background: #b59870;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 12px;
}

.item-image {
  width: 70px;
  height: 70px;
  border-radius: 8px;
  object-fit: cover;
}

.item-info {
  flex: 1;
}

.item-name {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin: 0 0 4px 0;
}

.item-category {
  font-size: 12px;
  color: #999;
  margin: 0 0 6px 0;
}

.item-price {
  font-size: 16px;
  font-weight: bold;
  color: #e74c3c;
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: 10px;
}

.qty-btn {
  width: 28px;
  height: 28px;
  border: 1px solid #ddd;
  background: #fff;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.qty-btn:hover {
  background: #f0f0f0;
  border-color: #c5a77f;
}

.qty-value {
  font-size: 15px;
  font-weight: 500;
  min-width: 20px;
  text-align: center;
}

.remove-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 18px;
  opacity: 0.6;
  transition: opacity 0.3s;
}

.remove-btn:hover {
  opacity: 1;
}

.cart-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 25px;
  border-top: 1px solid #eee;
  background: #fafafa;
  border-radius: 0 0 20px 20px;
}

.cart-total {
  font-size: 16px;
  color: #666;
}

.total-price {
  font-size: 24px;
  font-weight: bold;
  color: #e74c3c;
  margin-left: 10px;
}

.checkout-btn {
  padding: 12px 35px;
  background: #e74c3c;
  color: #fff;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  transition: all 0.3s;
}

.checkout-btn:hover {
  background: #c0392b;
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(231, 76, 60, 0.3);
}

/* 响应式 */
@media (max-width: 768px) {
  .shop-page {
    padding: 15px;
  }

  .shop-header {
    padding: 15px 20px;
  }

  .shop-title {
    font-size: 22px;
  }

  .tab-btn {
    padding: 12px 25px;
    font-size: 14px;
  }

  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
  }

  .product-image {
    height: 150px;
  }

  .product-info {
    padding: 15px;
  }

  .product-name {
    font-size: 15px;
  }

  .product-price {
    font-size: 18px;
  }

  .add-cart-btn {
    padding: 6px 12px;
    font-size: 12px;
  }
}
</style>

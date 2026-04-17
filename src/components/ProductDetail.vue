<template>
  <div class="product-detail-page">
    <!-- 返回按钮 -->
    <div class="back-bar">
      <button class="back-btn" @click="goBack">
        <span class="back-icon">←</span>
        <span>返回商城</span>
      </button>
    </div>

    <div class="detail-container">
      <!-- 左侧图片区 -->
      <div class="image-section">
        <div class="main-image">
          <img :src="product.image" :alt="product.name" />
          <div v-if="product.tag" class="detail-tag">{{ product.tag }}</div>
        </div>
      </div>

      <!-- 右侧信息区 -->
      <div class="info-section">
        <div class="product-header">
          <h1 class="product-title">{{ product.name }}</h1>
          <p class="product-subtitle">{{ product.description }}</p>
        </div>

        <div class="price-section">
          <span class="price-label">价格</span>
          <span class="price-value">¥{{ product.price }}</span>
          <span v-if="product.stock !== undefined" class="stock-info">
            库存：{{ product.stock }}件
          </span>
        </div>

        <!-- 商品详情 -->
        <div class="detail-section">
          <h3>📋 商品详情</h3>
          <p class="detail-text">{{ product.details || product.description }}</p>
        </div>

        <!-- 使用方法 -->
        <div v-if="product.usage" class="usage-section">
          <h3>💡 使用方法</h3>
          <p class="usage-text">{{ product.usage }}</p>
        </div>

        <!-- 产地信息 -->
        <div v-if="product.origin" class="origin-section">
          <h3>📍 产地信息</h3>
          <p class="origin-text">{{ product.origin }}</p>
        </div>

        <!-- 操作按钮 -->
        <div class="action-section">
          <div class="quantity-selector">
            <span class="qty-label">数量</span>
            <div class="qty-control">
              <button class="qty-btn" @click="decreaseQty">-</button>
              <span class="qty-display">{{ quantity }}</span>
              <button class="qty-btn" @click="increaseQty">+</button>
            </div>
          </div>
          <div class="action-buttons">
            <button class="add-cart-large" @click="addToCart">
              <span>🛒</span>
              加入购物车
            </button>
            <button class="buy-now" @click="buyNow">
              <span>⚡</span>
              立即购买
            </button>
          </div>
        </div>

        <!-- 服务承诺 -->
        <div class="service-section">
          <div class="service-item">
            <span class="service-icon">✓</span>
            <span>正品保证</span>
          </div>
          <div class="service-item">
            <span class="service-icon">✓</span>
            <span>7天无理由退换</span>
          </div>
          <div class="service-item">
            <span class="service-icon">✓</span>
            <span>满99包邮</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 推荐商品 -->
    <div class="recommend-section">
      <h3 class="recommend-title">🎁 相关推荐</h3>
      <div class="recommend-grid">
        <div
          v-for="item in recommendProducts"
          :key="item.id"
          class="recommend-card"
          @click="switchProduct(item)"
        >
          <img :src="item.image" :alt="item.name" />
          <span class="recommend-name">{{ item.name }}</span>
          <span class="recommend-price">¥{{ item.price }}</span>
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

const props = defineProps<{
  product: Product
}>()

const emit = defineEmits<{
  (e: 'back'): void
  (e: 'switch', product: Product): void
  (e: 'addToCart', product: Product, quantity: number): void
}>()

const quantity = ref(1)

// 推荐商品（模拟数据）
const allProducts: Product[] = [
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
  },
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
  }
]

const recommendProducts = computed(() => {
  return allProducts
    .filter(p => p.id !== props.product.id && p.category === props.product.category)
    .slice(0, 4)
})

const goBack = () => {
  emit('back')
}

const switchProduct = (product: Product) => {
  emit('switch', product)
  quantity.value = 1
}

const increaseQty = () => {
  if (quantity.value < props.product.stock) {
    quantity.value++
  }
}

const decreaseQty = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

const addToCart = () => {
  emit('addToCart', props.product, quantity.value)
  alert(`已将 ${quantity.value} 件 ${props.product.name} 加入购物车`)
}

const buyNow = () => {
  alert(`立即购买：${props.product.name} x ${quantity.value}\n合计：¥${props.product.price * quantity.value}`)
}
</script>

<style scoped>
.product-detail-page {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

/* 返回栏 */
.back-bar {
  margin-bottom: 20px;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: #fff;
  border: 2px solid #d4c4a8;
  border-radius: 25px;
  cursor: pointer;
  font-size: 14px;
  color: #666;
  transition: all 0.3s;
}

.back-btn:hover {
  background: #faf7f2;
  border-color: #c5a77f;
  color: #c5a77f;
}

.back-icon {
  font-size: 18px;
}

/* 详情容器 */
.detail-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  background: #fff;
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 30px;
}

/* 图片区 */
.image-section {
  display: flex;
  align-items: center;
  justify-content: center;
}

.main-image {
  position: relative;
  width: 100%;
  max-width: 450px;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
}

.main-image img {
  width: 100%;
  height: auto;
  display: block;
}

.detail-tag {
  position: absolute;
  top: 15px;
  left: 15px;
  background: #e74c3c;
  color: #fff;
  padding: 6px 16px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
}

/* 信息区 */
.info-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.product-header {
  border-bottom: 1px solid #eee;
  padding-bottom: 20px;
}

.product-title {
  font-size: 28px;
  font-weight: bold;
  color: #333;
  margin: 0 0 12px 0;
}

.product-subtitle {
  font-size: 15px;
  color: #666;
  margin: 0;
  line-height: 1.6;
}

/* 价格区 */
.price-section {
  display: flex;
  align-items: baseline;
  gap: 15px;
  padding: 20px;
  background: #faf7f2;
  border-radius: 12px;
}

.price-label {
  font-size: 14px;
  color: #666;
}

.price-value {
  font-size: 36px;
  font-weight: bold;
  color: #e74c3c;
}

.stock-info {
  margin-left: auto;
  font-size: 14px;
  color: #999;
}

/* 详情区 */
.detail-section,
.usage-section,
.origin-section {
  padding: 15px 0;
  border-bottom: 1px solid #f0f0f0;
}

.detail-section h3,
.usage-section h3,
.origin-section h3 {
  font-size: 16px;
  color: #333;
  margin: 0 0 10px 0;
}

.detail-text,
.usage-text,
.origin-text {
  font-size: 14px;
  color: #555;
  line-height: 1.8;
  margin: 0;
}

/* 操作区 */
.action-section {
  margin-top: 10px;
}

.quantity-selector {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
}

.qty-label {
  font-size: 14px;
  color: #666;
}

.qty-control {
  display: flex;
  align-items: center;
  gap: 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 5px;
}

.qty-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: #f5f5f5;
  border-radius: 6px;
  cursor: pointer;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.qty-btn:hover {
  background: #e0e0e0;
}

.qty-display {
  font-size: 16px;
  font-weight: 500;
  min-width: 30px;
  text-align: center;
}

.action-buttons {
  display: flex;
  gap: 15px;
}

.add-cart-large,
.buy-now {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px 30px;
  border: none;
  border-radius: 30px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  transition: all 0.3s;
}

.add-cart-large {
  background: #c5a77f;
  color: #fff;
}

.add-cart-large:hover {
  background: #b59870;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(197, 167, 127, 0.3);
}

.buy-now {
  background: #e74c3c;
  color: #fff;
}

.buy-now:hover {
  background: #c0392b;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(231, 76, 60, 0.3);
}

/* 服务承诺 */
.service-section {
  display: flex;
  gap: 30px;
  padding-top: 15px;
}

.service-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #666;
}

.service-icon {
  width: 18px;
  height: 18px;
  background: #4caf50;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
}

/* 推荐区 */
.recommend-section {
  background: #fff;
  border-radius: 20px;
  padding: 25px 30px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.recommend-title {
  font-size: 20px;
  color: #333;
  margin: 0 0 20px 0;
}

.recommend-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.recommend-card {
  cursor: pointer;
  text-align: center;
  padding: 15px;
  border-radius: 12px;
  transition: all 0.3s;
}

.recommend-card:hover {
  background: #f8f9fa;
  transform: translateY(-4px);
}

.recommend-card img {
  width: 100%;
  height: 120px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 10px;
}

.recommend-name {
  display: block;
  font-size: 14px;
  color: #333;
  margin-bottom: 5px;
}

.recommend-price {
  font-size: 16px;
  font-weight: bold;
  color: #e74c3c;
}

/* 响应式 */
@media (max-width: 900px) {
  .detail-container {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .main-image {
    max-width: 100%;
  }

  .recommend-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .product-detail-page {
    padding: 15px;
  }

  .detail-container {
    padding: 20px;
  }

  .product-title {
    font-size: 22px;
  }

  .price-value {
    font-size: 28px;
  }

  .action-buttons {
    flex-direction: column;
  }

  .service-section {
    flex-wrap: wrap;
    gap: 15px;
  }

  .recommend-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
  }
}
</style>

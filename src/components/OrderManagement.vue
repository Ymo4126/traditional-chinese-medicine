<template>
  <div class="order-management">
    <h1 class="page-title">我的订单</h1>

    <!-- 订单状态筛选 -->
    <div class="filter-tabs">
      <button
        v-for="tab in statusTabs"
        :key="tab.value"
        :class="['filter-btn', { active: currentFilter === tab.value }]"
        @click="currentFilter = tab.value"
      >
        {{ tab.label }}
        <span v-if="getOrderCount(tab.value) > 0" class="count-badge">
          {{ getOrderCount(tab.value) }}
        </span>
      </button>
    </div>

    <!-- 订单列表 -->
    <div class="orders-list">
      <div v-if="filteredOrders.length === 0" class="empty-state">
        <div class="empty-icon">📦</div>
        <p>暂无{{ currentFilter === 'all' ? '' : getStatusLabel(currentFilter) }}订单</p>
        <button class="go-shop-btn" @click="goToShop">去购物</button>
      </div>

      <div
        v-for="order in filteredOrders"
        :key="order.id"
        class="order-card"
      >
        <!-- 订单头部 -->
        <div class="order-header">
          <div class="order-info">
            <span class="order-no">订单号：{{ order.orderNo }}</span>
            <span class="order-time">{{ order.createTime }}</span>
          </div>
          <div class="order-status" :class="order.status">
            {{ getStatusText(order.status) }}
          </div>
        </div>

        <!-- 订单商品 -->
        <div class="order-items">
          <div
            v-for="item in order.items"
            :key="item.id"
            class="order-item"
          >
            <img :src="item.image" :alt="item.name" class="item-image" />
            <div class="item-details">
              <h4 class="item-name">{{ item.name }}</h4>
              <p class="item-category">{{ item.category === 'herb' ? '中药材' : '皮肤配饰' }}</p>
            </div>
            <div class="item-price-qty">
              <span class="item-price">¥{{ item.price }}</span>
              <span class="item-qty">×{{ item.quantity }}</span>
            </div>
          </div>
        </div>

        <!-- 订单底部 -->
        <div class="order-footer">
          <div class="delivery-info">
            <span class="delivery-type">🚚 线下配送</span>
            <span v-if="order.deliveryTime" class="delivery-time">
              预计送达：{{ order.deliveryTime }}
            </span>
          </div>
          <div class="order-total">
            <span>共 {{ getTotalItems(order) }} 件商品</span>
            <span class="total-amount">
              实付：<strong>¥{{ order.totalAmount }}</strong>
            </span>
          </div>
          <div class="order-actions">
            <button
              class="action-btn detail-btn"
              @click.stop="viewOrderDetail(order)"
            >
              查看详情
            </button>
            <button
              v-if="order.status === 'pending'"
              class="action-btn cancel-btn"
              @click.stop="cancelOrder(order.id)"
            >
              取消订单
            </button>
            <button
              v-if="order.status === 'pending'"
              class="action-btn pay-btn"
              @click.stop="payOrder(order.id)"
            >
              立即支付
            </button>
            <button
              v-if="order.status === 'shipped'"
              class="action-btn confirm-btn"
              @click.stop="confirmReceive(order.id)"
            >
              确认收货
            </button>
            <button
              v-if="order.status === 'completed'"
              class="action-btn review-btn"
              @click.stop="reviewOrder(order.id)"
            >
              评价
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 订单详情弹窗 -->
    <div v-if="selectedOrder" class="order-detail-modal" @click="closeOrderDetail">
      <div class="order-detail-content" @click.stop>
        <div class="detail-header">
          <h3>订单详情</h3>
          <button class="close-btn" @click="closeOrderDetail">×</button>
        </div>
        <div class="detail-body">
          <div class="detail-section">
            <h4>订单信息</h4>
            <div class="detail-row">
              <span class="detail-label">订单号：</span>
              <span class="detail-value">{{ selectedOrder.orderNo }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">下单时间：</span>
              <span class="detail-value">{{ selectedOrder.createTime }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">订单状态：</span>
              <span class="detail-value status" :class="selectedOrder.status">
                {{ getStatusText(selectedOrder.status) }}
              </span>
            </div>
          </div>

          <div class="detail-section">
            <h4>配送信息</h4>
            <div class="detail-row">
              <span class="detail-label">配送方式：</span>
              <span class="detail-value">🚚 线下配送</span>
            </div>
            <div v-if="selectedOrder.deliveryTime" class="detail-row">
              <span class="detail-label">预计送达：</span>
              <span class="detail-value">{{ selectedOrder.deliveryTime }}</span>
            </div>
          </div>

          <div class="detail-section">
            <h4>商品清单</h4>
            <div class="detail-items">
              <div
                v-for="item in selectedOrder.items"
                :key="item.id"
                class="detail-item"
              >
                <img :src="item.image" :alt="item.name" class="detail-item-image" />
                <div class="detail-item-info">
                  <span class="detail-item-name">{{ item.name }}</span>
                  <span class="detail-item-category">
                    {{ item.category === 'herb' ? '中药材' : '皮肤配饰' }}
                  </span>
                </div>
                <div class="detail-item-price">
                  <span>¥{{ item.price }}</span>
                  <span class="detail-item-qty">×{{ item.quantity }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="detail-section total-section">
            <div class="detail-row">
              <span class="detail-label">商品总数：</span>
              <span class="detail-value">{{ getTotalItems(selectedOrder) }} 件</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">订单金额：</span>
              <span class="detail-value total-price">¥{{ selectedOrder.totalAmount }}</span>
            </div>
          </div>
        </div>
        <div class="detail-footer">
          <button
            v-if="selectedOrder.status === 'pending'"
            class="action-btn pay-btn"
            @click="payOrder(selectedOrder.id); closeOrderDetail()"
          >
            立即支付
          </button>
          <button
            v-if="selectedOrder.status === 'shipped'"
            class="action-btn confirm-btn"
            @click="confirmReceive(selectedOrder.id); closeOrderDetail()"
          >
            确认收货
          </button>
          <button class="action-btn close-detail-btn" @click="closeOrderDetail">
            关闭
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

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

const props = defineProps<{
  orders?: Order[]
}>()

const emit = defineEmits<{
  (e: 'goToShop'): void
  (e: 'updateOrders', orders: Order[]): void
  (e: 'viewOrderDetail', order: Order): void
}>()

const selectedOrder = ref<Order | null>(null)

const statusTabs = [
  { label: '全部订单', value: 'all' },
  { label: '待付款', value: 'pending' },
  { label: '待发货', value: 'paid' },
  { label: '配送中', value: 'shipped' },
  { label: '已完成', value: 'completed' },
  { label: '已取消', value: 'cancelled' }
]

const currentFilter = ref('all')

// 默认模拟订单数据
const defaultOrders = ref<Order[]>([
  {
    id: 1,
    orderNo: 'TCM20240417001',
    createTime: '2024-04-17 10:30:00',
    status: 'pending',
    items: [
      {
        id: 1,
        name: '宁夏枸杞',
        price: 68,
        image: '/photos/zy1.png',
        category: 'herb',
        quantity: 2
      },
      {
        id: 3,
        name: '三七粉',
        price: 268,
        image: '/photos/zy3.png',
        category: 'herb',
        quantity: 1
      }
    ],
    totalAmount: 404
  },
  {
    id: 2,
    orderNo: 'TCM20240416002',
    createTime: '2024-04-16 15:20:00',
    status: 'shipped',
    items: [
      {
        id: 5,
        name: '黄芪片',
        price: 88,
        image: '/photos/zy t1.png',
        category: 'herb',
        quantity: 1
      }
    ],
    totalAmount: 88,
    deliveryTime: '2024-04-18'
  },
  {
    id: 3,
    orderNo: 'TCM20240415003',
    createTime: '2024-04-15 09:00:00',
    status: 'completed',
    items: [
      {
        id: 101,
        name: '古风汉服套装',
        price: 128,
        image: '/photos/doctor/101433.jpg',
        category: 'skin',
        quantity: 1
      }
    ],
    totalAmount: 128
  },
  {
    id: 4,
    orderNo: 'TCM20240414004',
    createTime: '2024-04-14 14:30:00',
    status: 'paid',
    items: [
      {
        id: 2,
        name: '当归片',
        price: 128,
        image: '/photos/zy2.png',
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
      }
    ],
    totalAmount: 218
  },
  {
    id: 5,
    orderNo: 'TCM20240410005',
    createTime: '2024-04-10 11:00:00',
    status: 'cancelled',
    items: [
      {
        id: 102,
        name: '青花瓷旗袍',
        price: 88,
        image: '/photos/doctor/101434.jpg',
        category: 'skin',
        quantity: 1
      }
    ],
    totalAmount: 88
  }
])

// 使用传入的订单数据或默认数据
const orders = computed(() => props.orders || defaultOrders.value)

const filteredOrders = computed(() => {
  if (currentFilter.value === 'all') {
    return orders.value
  }
  return orders.value.filter(order => order.status === currentFilter.value)
})

const getOrderCount = (status: string) => {
  if (status === 'all') {
    return orders.value.length
  }
  return orders.value.filter(order => order.status === status).length
}

const getStatusText = (status: string) => {
  const statusMap: Record<string, string> = {
    pending: '待付款',
    paid: '待发货',
    shipped: '配送中',
    completed: '已完成',
    cancelled: '已取消'
  }
  return statusMap[status] || status
}

const getStatusLabel = (status: string) => {
  const tab = statusTabs.find(t => t.value === status)
  return tab ? tab.label : status
}

const getTotalItems = (order: Order) => {
  return order.items.reduce((sum, item) => sum + item.quantity, 0)
}

const goToShop = () => {
  emit('goToShop')
}

const cancelOrder = (orderId: number) => {
  const orderList = props.orders || defaultOrders.value
  const order = orderList.find(o => o.id === orderId)
  if (order) {
    order.status = 'cancelled'
  }
}

const payOrder = (orderId: number) => {
  const orderList = props.orders || defaultOrders.value
  const order = orderList.find(o => o.id === orderId)
  if (order) {
    order.status = 'paid'
  }
}

const confirmReceive = (orderId: number) => {
  const orderList = props.orders || defaultOrders.value
  const order = orderList.find(o => o.id === orderId)
  if (order) {
    order.status = 'completed'
  }
}

const reviewOrder = (orderId: number) => {
  alert('评价功能开发中...')
}

const viewOrderDetail = (order: Order) => {
  console.log('查看订单详情:', order)
  selectedOrder.value = order
}

const closeOrderDetail = () => {
  selectedOrder.value = null
}
</script>

<style scoped>
.order-management {
  padding: 20px;
  max-width: 1000px;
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

/* 筛选标签 */
.filter-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
  flex-wrap: wrap;
  justify-content: center;
}

.filter-btn {
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid #d4c4a8;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
  color: #666;
  display: flex;
  align-items: center;
  gap: 5px;
}

.filter-btn:hover {
  background: rgba(255, 255, 255, 0.9);
  border-color: #c5a77f;
  color: #c5a77f;
}

.filter-btn.active {
  background: #c5a77f;
  color: white;
  border-color: #c5a77f;
}

.count-badge {
  background: #e74c3c;
  color: white;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 10px;
}

/* 订单列表 */
.orders-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 12px;
}

.empty-icon {
  font-size: 60px;
  margin-bottom: 15px;
}

.empty-state p {
  color: #666;
  font-size: 16px;
  margin-bottom: 20px;
}

.go-shop-btn {
  padding: 12px 40px;
  background: #c5a77f;
  color: white;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  font-size: 16px;
  transition: background 0.3s;
}

.go-shop-btn:hover {
  background: #b59870;
}

/* 订单卡片 */
.order-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: #faf7f2;
  border-bottom: 1px solid #eee;
}

.order-info {
  display: flex;
  gap: 20px;
  align-items: center;
}

.order-no {
  font-weight: bold;
  color: #333;
}

.order-time {
  color: #999;
  font-size: 14px;
}

.order-status {
  padding: 5px 15px;
  border-radius: 15px;
  font-size: 14px;
  font-weight: bold;
}

.order-status.pending {
  background: #fff3cd;
  color: #856404;
}

.order-status.paid {
  background: #d4edda;
  color: #155724;
}

.order-status.shipped {
  background: #cce5ff;
  color: #004085;
}

.order-status.completed {
  background: #d1ecf1;
  color: #0c5460;
}

.order-status.cancelled {
  background: #f8d7da;
  color: #721c24;
}

/* 订单商品 */
.order-items {
  padding: 20px;
}

.order-item {
  display: flex;
  gap: 15px;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
}

.order-item:last-child {
  border-bottom: none;
}

.item-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid #eee;
}

.item-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.item-name {
  font-size: 16px;
  color: #333;
  margin: 0 0 5px 0;
}

.item-category {
  font-size: 13px;
  color: #999;
  margin: 0;
}

.item-price-qty {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  gap: 5px;
}

.item-price {
  font-size: 16px;
  color: #e74c3c;
  font-weight: bold;
}

.item-qty {
  font-size: 14px;
  color: #666;
}

/* 订单底部 */
.order-footer {
  padding: 15px 20px;
  background: #faf7f2;
  border-top: 1px solid #eee;
}

.delivery-info {
  display: flex;
  gap: 15px;
  margin-bottom: 10px;
  font-size: 14px;
}

.delivery-type {
  color: #c5a77f;
}

.delivery-time {
  color: #666;
}

.order-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-top: 10px;
  border-top: 1px dashed #ddd;
}

.order-total span:first-child {
  color: #666;
}

.total-amount {
  font-size: 16px;
  color: #333;
}

.total-amount strong {
  color: #e74c3c;
  font-size: 20px;
}

.order-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.action-btn {
  padding: 8px 20px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
  border: none;
}

.cancel-btn {
  background: #fff;
  color: #666;
  border: 1px solid #ddd;
}

.cancel-btn:hover {
  border-color: #999;
  color: #333;
}

.pay-btn {
  background: #c5a77f;
  color: white;
}

.pay-btn:hover {
  background: #b59870;
}

.confirm-btn {
  background: #46a149;
  color: white;
}

.confirm-btn:hover {
  background: #3d8b40;
}

.review-btn {
  background: #fff;
  color: #c5a77f;
  border: 1px solid #c5a77f;
}

.review-btn:hover {
  background: #c5a77f;
  color: white;
}

.detail-btn {
  background: #fff;
  color: #666;
  border: 1px solid #ddd;
}

.detail-btn:hover {
  background: #c5a77f;
  color: white;
  border-color: #c5a77f;
}

/* 订单详情弹窗 */
.order-detail-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.order-detail-content {
  background: white;
  border-radius: 12px;
  width: 100%;
  max-width: 600px;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #eee;
  background: #faf7f2;
  border-radius: 12px 12px 0 0;
}

.detail-header h3 {
  margin: 0;
  color: #333;
  font-size: 20px;
}

.detail-header .close-btn {
  background: none;
  border: none;
  font-size: 28px;
  color: #999;
  cursor: pointer;
  line-height: 1;
}

.detail-header .close-btn:hover {
  color: #333;
}

.detail-body {
  padding: 20px;
}

.detail-section {
  margin-bottom: 25px;
}

.detail-section:last-child {
  margin-bottom: 0;
}

.detail-section h4 {
  margin: 0 0 15px 0;
  color: #333;
  font-size: 16px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 14px;
}

.detail-label {
  color: #666;
}

.detail-value {
  color: #333;
  font-weight: 500;
}

.detail-value.status {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 13px;
}

.detail-value.status.pending {
  background: #fff3cd;
  color: #856404;
}

.detail-value.status.paid {
  background: #d4edda;
  color: #155724;
}

.detail-value.status.shipped {
  background: #cce5ff;
  color: #004085;
}

.detail-value.status.completed {
  background: #d1ecf1;
  color: #0c5460;
}

.detail-value.status.cancelled {
  background: #f8d7da;
  color: #721c24;
}

.detail-value.total-price {
  color: #e74c3c;
  font-size: 20px;
  font-weight: bold;
}

.detail-items {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: #faf7f2;
  border-radius: 8px;
}

.detail-item-image {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid #eee;
}

.detail-item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.detail-item-name {
  font-weight: 500;
  color: #333;
}

.detail-item-category {
  font-size: 12px;
  color: #999;
}

.detail-item-price {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
}

.detail-item-price span:first-child {
  color: #e74c3c;
  font-weight: bold;
}

.detail-item-qty {
  font-size: 13px;
  color: #666;
}

.total-section {
  background: #faf7f2;
  padding: 15px;
  border-radius: 8px;
}

.detail-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 20px;
  border-top: 1px solid #eee;
  background: #faf7f2;
  border-radius: 0 0 12px 12px;
}

.close-detail-btn {
  background: #fff;
  color: #666;
  border: 1px solid #ddd;
}

.close-detail-btn:hover {
  background: #f5f5f5;
  border-color: #999;
}

@media (max-width: 768px) {
  .order-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .order-info {
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
  }

  .order-item {
    flex-wrap: wrap;
  }

  .item-price-qty {
    flex-direction: row;
    width: 100%;
    justify-content: space-between;
    margin-top: 10px;
  }

  .order-actions {
    flex-wrap: wrap;
  }
}
</style>

<template>
  <div class="home-page">
    <div class="carousel-container">
      <div class="carousel" :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
        <div class="carousel-item" v-for="(img, index) in images" :key="index">
          <img :src="img" :alt="'轮播图' + (index + 1)" />
        </div>
      </div>
      <div class="carousel-indicators">
        <span
          v-for="(_, index) in images"
          :key="index"
          :class="{ active: index === currentIndex }"
          @click="currentIndex = index"
        ></span>
      </div>
    </div>

    <div class="content">
      <div class="classic-section">
        <h2 class="page-title">中医</h2>

        <!-- 图片 + 文本 横向布局 -->
        <div class="classic-body">
          <div class="classic-left">
            <img src="/photos/zy11.png" alt="中医经典" />
          </div>
          <div class="classic-right">
            <p>中医有四大经典著作，《黄帝内经》《难经》《伤寒杂病论》和《神农本草经》。其中，《黄帝内经》成书最早，内容最多，成为中国医学宝库的经典。</p>
            <p>有人说，《黄帝内经》是一本 "天书"，晦涩难懂。俗话说，"半部《论语》治天下"，而真读懂《黄帝内经》，也可以 "半部《内经》养人生"。</p>
            <p>《伤寒论》以《汤液经法》为基础而成书。《汤液经法》，相传为商代宰相伊尹所著。《汤液经法》有 32 卷。</p>
            <p>对汉字文化圈国家影响深远，如越南东医学、朝鲜医学、日本医学、韩国韩医学等都是以中医为基础发展起来的。</p>
            <p>中医学以阴阳五行作为理论基础，将人体看成是气、形、神的统一体，通过 "望闻问切" 四诊合参的方法，探求病因、病性、病位，分析病机及人体内五脏六腑、经络关节、气血津液的变化，判断邪正消长，进而得出病名，归纳出证型，以辨证论治原则，制定 "汗、吐、下、和、温、清、补、消" 等治法，使用中药、针灸、推拿、按摩、拔罐、气功、食疗等多种治疗手段，使人体达到阴阳调和而康复。</p>
            <p>2018 年 10 月 1 日，世界卫生组织首次将中医纳入其具有全球影响力的医学纲要</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const images = [
  '/photos/zy1.png',
  '/photos/zy2.png',
  '/photos/zy3.png'
];

const currentIndex = ref(0);
let timer: ReturnType<typeof setInterval> | null = null;

const startAutoPlay = () => {
  timer = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % images.length;
  }, 3000);
};

onMounted(() => {
  startAutoPlay();
});

onUnmounted(() => {
  if (timer) {
    clearInterval(timer);
  }
});
</script>

<style scoped>
/* 全局页面 */
.home-page {
  max-width: 1400px;
  width: 90%;
  margin: 0 auto;
  padding: 0 20px;
}

/* 轮播图样式 */
.carousel-container {
  position: relative;
  width: 100%;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.carousel {
  display: flex;
  transition: transform 0.5s ease-in-out;
}

.carousel-item {
  min-width: 100%;
  height: 280px;
}

@media (min-width: 1200px) {
  .carousel-item {
    height: 380px;
  }
}

.carousel-item img {
  width: 100%;
  height: 100%;
  object-fit: fill;
}

.carousel-indicators {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
}

.carousel-indicators span {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgba(78, 78, 78, 0.4);
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.carousel-indicators span.active {
  background: #433b32;
  transform: scale(1.3);
  box-shadow: 0 0 10px rgba(129, 199, 132, 0.5);
}

/* 内容区域 */
.content {
  /* margin-top: 30px; */
}

/* 中医板块容器 */
.classic-section {
  background: rgba(255, 255, 255, 0.95);
  padding: 10px 40px;
  /* border-radius: 12px; */
  opacity: 0.9;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  text-align: center;
}

/* 标题 */
.classic-section .page-title {
  text-align: center;
  font-size: 32px;
  font-weight: normal;
  color: #fff;
  /* margin-bottom: 25px; */
  padding: 20px 40px;
  background: url('/photos/zy t2.png') no-repeat center center;
  background-size: cover;
  border-radius: 25px;
  display: inline-block;
  letter-spacing: 6px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  font-family: "STKaiti", "KaiTi", "楷体", "STXingkai", "Xingkai SC", "行楷", serif;
}



/* 左侧图片 */
.classic-left {
  float: left;
  width: 280px;
  height: auto;
  flex-shrink: 0;
  margin-right: 25px;
  margin-bottom: 15px;
}

.classic-left img {
  width: 100%;
  height: auto;
  border-radius: 4px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.15);
}

/* 右侧文本 */
.classic-right {
  flex: 1;
  font-size: 16px;
  line-height: 1.9;
  color: #333;
}

.classic-right p {
  text-align: justify;
  text-indent: 2em;
}

/* 响应式布局 - 全屏时 */
@media (min-width: 1200px) {
  .classic-left {
    width: 320px;
  }
  .classic-right {
    font-size: 18px;
  }
}
</style>
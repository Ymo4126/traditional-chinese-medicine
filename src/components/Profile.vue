<template>
  <div class="profile-page">
    <!-- 个人信息头部 -->
    <div class="profile-header">
      <div class="avatar-section">
        <div class="avatar-wrapper">
          <img src="/photos/doctor/1.jpg" alt="用户头像" class="avatar" />
          <div class="avatar-edit">
            <span class="avatar-edit-text">更换头像</span>
          </div>
        </div>
        <div class="user-info">
          <h2 class="user-name">养生达人小明</h2>
          <p class="user-level">Lv.8 中医爱好者</p>
          <div class="user-tags">
            <span class="tag">签约用户</span>
            <span class="tag">健康达人</span>
          </div>
        </div>
      </div>
      <div class="stats-section">
        <div class="stat-item">
          <span class="stat-value">128</span>
          <span class="stat-label">关注</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">256</span>
          <span class="stat-label">粉丝</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">89</span>
          <span class="stat-label">发帖</span>
        </div>
      </div>
    </div>

    <!-- 快捷功能入口 -->
    <div class="quick-actions">
      <div class="actions-grid">
        <div class="action-item">
          <span class="action-icon">📝</span>
          <span class="action-name">编辑资料</span>
        </div>
        <div class="action-item">
          <span class="action-icon">📊</span>
          <span class="action-name">健康档案</span>
        </div>
        <div class="action-item">
          <span class="action-icon">💊</span>
          <span class="action-name">用药提醒</span>
        </div>
        <div class="action-item">
          <span class="action-icon">📅</span>
          <span class="action-name">预约记录</span>
        </div>
        <div class="action-item">
          <span class="action-icon">⭐</span>
          <span class="action-name">我的收藏</span>
        </div>
        <div class="action-item">
          <span class="action-icon">⚙️</span>
          <span class="action-name">设置</span>
        </div>
      </div>
    </div>

    <!-- 健康数据摘要 -->
    <div class="health-summary">
      <div class="section-header">
        <h3 class="section-title">
          <span class="icon">💪</span>
          健康数据摘要
        </h3>
        <span class="update-time">上次更新: 2026-04-17</span>
      </div>
      <div class="health-cards">
        <div class="health-card">
          <div class="card-icon bmi">⚖️</div>
          <div class="card-content">
            <span class="card-label">BMI指数</span>
            <span class="card-value normal">22.5</span>
            <span class="card-status">正常</span>
          </div>
        </div>
        <div class="health-card">
          <div class="card-icon heart">❤️</div>
          <div class="card-content">
            <span class="card-label">心率</span>
            <span class="card-value normal">72</span>
            <span class="card-status">次/分</span>
          </div>
        </div>
        <div class="health-card">
          <div class="card-icon sleep">😴</div>
          <div class="card-content">
            <span class="card-label">睡眠时长</span>
            <span class="card-value good">7.5h</span>
            <span class="card-status">良好</span>
          </div>
        </div>
        <div class="health-card">
          <div class="card-icon steps">🚶</div>
          <div class="card-content">
            <span class="card-label">今日步数</span>
            <span class="card-value good">8,526</span>
            <span class="card-status">达标</span>
          </div>
        </div>
        <div class="health-card">
          <div class="card-icon water">💧</div>
          <div class="card-content">
            <span class="card-label">饮水量</span>
            <span class="card-value warning">1.2L</span>
            <span class="card-status">需补充</span>
          </div>
        </div>
        <div class="health-card">
          <div class="card-icon mood">😊</div>
          <div class="card-content">
            <span class="card-label">情绪状态</span>
            <span class="card-value good">愉悦</span>
            <span class="card-status">平和</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 成就勋章 -->
    <div class="achievements-section">
      <div class="section-header">
        <h3 class="section-title">
          <span class="icon">🏆</span>
          成就勋章
        </h3>
        <span class="achievement-count">已获得 8/20</span>
      </div>
      <div class="achievements-grid">
        <div class="achievement-item earned">
          <div class="achievement-icon">
            <img src="/photos/zy1.png" alt="初识中医" />
          </div>
          <span class="achievement-name">初识中医</span>
          <span class="achievement-desc">完成首次登录</span>
        </div>
        <div class="achievement-item earned">
          <div class="achievement-icon">
            <img src="/photos/zy2.png" alt="养生新手" />
          </div>
          <span class="achievement-name">养生新手</span>
          <span class="achievement-desc">连续打卡7天</span>
        </div>
        <div class="achievement-item earned">
          <div class="achievement-icon">
            <img src="/photos/zy3.png" alt="健康达人" />
          </div>
          <span class="achievement-name">健康达人</span>
          <span class="achievement-desc">发布10篇帖子</span>
        </div>
        <div class="achievement-item earned">
          <div class="achievement-icon">
            <img src="/photos/zy t1.png" alt="问诊先锋" />
          </div>
          <span class="achievement-name">问诊先锋</span>
          <span class="achievement-desc">首次咨询专家</span>
        </div>
        <div class="achievement-item earned">
          <div class="achievement-icon">
            <img src="/photos/zy t2.png" alt="早睡早起" />
          </div>
          <span class="achievement-name">早睡早起</span>
          <span class="achievement-desc">连续早睡30天</span>
        </div>
        <div class="achievement-item earned">
          <div class="achievement-icon">
            <img src="/photos/zy11.png" alt="运动健将" />
          </div>
          <span class="achievement-name">运动健将</span>
          <span class="achievement-desc">日行万步达成</span>
        </div>
        <div class="achievement-item earned">
          <div class="achievement-icon">
            <img src="/photos/f4.png" alt="饮水达人" />
          </div>
          <span class="achievement-name">饮水达人</span>
          <span class="achievement-desc">每日饮水达标</span>
        </div>
        <div class="achievement-item earned">
          <div class="achievement-icon">
            <img src="/photos/Loginp.png" alt="社区活跃" />
          </div>
          <span class="achievement-name">社区活跃</span>
          <span class="achievement-desc">获赞超过100</span>
        </div>
        <div class="achievement-item locked">
          <div class="achievement-icon">
            <span class="lock-icon">🔒</span>
          </div>
          <span class="achievement-name">养生大师</span>
          <span class="achievement-desc">连续打卡100天</span>
        </div>
        <div class="achievement-item locked">
          <div class="achievement-icon">
            <span class="lock-icon">🔒</span>
          </div>
          <span class="achievement-name">专家之友</span>
          <span class="achievement-desc">咨询10位专家</span>
        </div>
        <div class="achievement-item locked">
          <div class="achievement-icon">
            <span class="lock-icon">🔒</span>
          </div>
          <span class="achievement-name">知识渊博</span>
          <span class="achievement-desc">阅读50篇文章</span>
        </div>
        <div class="achievement-item locked">
          <div class="achievement-icon">
            <span class="lock-icon">🔒</span>
          </div>
          <span class="achievement-name">人气王</span>
          <span class="achievement-desc">粉丝达到500</span>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.profile-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  color: #333;
}

/* 个人信息头部 */
.profile-header {
  background: linear-gradient(135deg, #e8c89eff 0%, #a08a6cff 100%);
  border-radius: 16px;
  padding: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.avatar-section {
  display: flex;
  align-items: center;
  gap: 20px;
}

.avatar-wrapper {
  position: relative;
  width: 100px;
  height: 100px;
  flex-shrink: 0;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid #d4c4a8;
}

.avatar {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
}

.avatar-edit {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.5);
  padding: 4px;
  text-align: center;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.3s;
}

.avatar-wrapper:hover .avatar-edit {
  opacity: 1;
}

.avatar-edit-text {
  font-size: 12px;
  color: #fff;
  position: relative;
  top: -4px;
}

.user-info {
  color: #fff;
}

.user-name {
  font-size: 24px;
  font-weight: bold;
  margin: 0 0 8px 0;
}

.user-level {
  font-size: 14px;
  opacity: 0.9;
  margin: 0 0 12px 0;
}

.user-tags {
  display: flex;
  gap: 8px;
}

.tag {
  background: rgba(255, 255, 255, 0.3);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
}

.stats-section {
  display: flex;
  gap: 40px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #fff;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
}

.stat-label {
  font-size: 14px;
  opacity: 0.9;
  margin-top: 4px;
}

/* 健康数据摘要 */
.health-summary {
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-title {
  font-size: 18px;
  font-weight: bold;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-title .icon {
  font-size: 22px;
}

.update-time {
  font-size: 12px;
  color: #999;
}

.achievement-count {
  font-size: 14px;
  color: #c5a77f;
  font-weight: 500;
}

.health-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
}

.health-card {
  background: #f8f6f3;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.health-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.card-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.card-icon.bmi { background: #e3f2fd; }
.card-icon.heart { background: #ffebee; }
.card-icon.sleep { background: #f3e5f5; }
.card-icon.steps { background: #e8f5e9; }
.card-icon.water { background: #e0f7fa; }
.card-icon.mood { background: #fff3e0; }

.card-content {
  display: flex;
  flex-direction: column;
}

.card-label {
  font-size: 12px;
  color: #666;
  margin-bottom: 4px;
}

.card-value {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 2px;
}

.card-value.normal { color: #4caf50; }
.card-value.good { color: #2196f3; }
.card-value.warning { color: #ff9800; }

.card-status {
  font-size: 11px;
  color: #999;
}

/* 成就勋章 */
.achievements-section {
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.achievements-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 20px;
}

.achievement-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 16px 12px;
  border-radius: 12px;
  transition: all 0.3s;
}

.achievement-item.earned {
  background: #faf7f2;
}

.achievement-item.earned:hover {
  background: #f5efe6;
  transform: translateY(-4px);
}

.achievement-item.locked {
  background: #f5f5f5;
  opacity: 0.6;
}

.achievement-icon {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  overflow: hidden;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.achievement-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.lock-icon {
  font-size: 28px;
}

.achievement-name {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.achievement-desc {
  font-size: 11px;
  color: #999;
}

/* 快捷功能 */
.quick-actions {
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 16px;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 12px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s;
}

.action-item:hover {
  background: #f8f6f3;
  transform: translateY(-2px);
}

.action-icon {
  font-size: 28px;
  margin-bottom: 8px;
}

.action-name {
  font-size: 13px;
  color: #666;
}

/* 响应式 */
@media (max-width: 768px) {
  .profile-header {
    flex-direction: column;
    gap: 20px;
    text-align: center;
  }

  .avatar-section {
    flex-direction: column;
  }

  .stats-section {
    width: 100%;
    justify-content: space-around;
  }

  .health-cards {
    grid-template-columns: repeat(2, 1fr);
  }

  .achievements-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>

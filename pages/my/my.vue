<template>
  <view class="page">
    <view class="header">
      <text class="header-emoji">🖥️</text>
      <text class="header-title">装机助手</text>
    </view>

    <!-- 功能入口 -->
    <view class="nav-list">
      <view class="nav-item" @click="goConfig">
        <text class="nav-icon">📋</text>
        <view class="nav-info">
          <text class="nav-name">我的配置单</text>
          <text class="nav-desc">{{ configCount }}件配件</text>
        </view>
        <text class="nav-arrow">›</text>
      </view>
    </view>

    <!-- 使用说明 -->
    <view class="card">
      <text class="card-title">📖 使用说明</text>
      <view class="step-list">
        <view class="step">
          <text class="step-num">1</text>
          <view class="step-body">
            <text class="step-title">浏览配件</text>
            <text class="step-desc">在首页选择不同配件分类，查看各品类热门产品</text>
          </view>
        </view>
        <view class="step">
          <text class="step-num">2</text>
          <view class="step-body">
            <text class="step-title">加入配置单</text>
            <text class="step-desc">点击心仪的配件，自动加入配置单</text>
          </view>
        </view>
        <view class="step">
          <text class="step-num">3</text>
          <view class="step-body">
            <text class="step-title">检测兼容性</text>
            <text class="step-desc">在配置单页面查看自动兼容性检测结果</text>
          </view>
        </view>
        <view class="step">
          <text class="step-num">4</text>
          <view class="step-body">
            <text class="step-title">推荐电源</text>
            <text class="step-desc">根据CPU和显卡功耗自动推荐合适的电源瓦数</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 版权 -->
    <view class="footer">
      <text class="footer-text">装机助手 v1.0</text>
      <text class="footer-text">数据来源：中关村在线</text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return { configCount: 0 }
  },
  onShow() {
    var config = uni.getStorageSync('pc_config') || {}
    this.configCount = Object.keys(config).length
  },
  methods: {
    goConfig() {
      uni.switchTab({ url: '/pages/config/config' })
    }
  }
}
</script>

<style scoped>
.page { min-height: 100vh; background: #0a0f1a; padding-bottom: 60rpx; }

.header {
  text-align: center;
  padding: 60rpx 0 40rpx;
}
.header-emoji { font-size: 100rpx; display: block; margin-bottom: 16rpx; }
.header-title { font-size: 52rpx; font-weight: 800; color: #e0e6f0; }

.nav-list {
  padding: 0 30rpx;
  margin-bottom: 30rpx;
}
.nav-item {
  background: #111827;
  border-radius: 20rpx;
  padding: 28rpx 24rpx;
  display: flex;
  align-items: center;
}
.nav-icon { font-size: 48rpx; margin-right: 20rpx; flex-shrink: 0; }
.nav-info { flex: 1; }
.nav-name { font-size: 32rpx; color: #e0e6f0; font-weight: 600; display: block; margin-bottom: 4rpx; }
.nav-desc { font-size: 24rpx; color: #5a6474; display: block; }
.nav-arrow { font-size: 48rpx; color: #2a3a5a; flex-shrink: 0; }

.card {
  margin: 0 30rpx 30rpx;
  background: #111827;
  border-radius: 20rpx;
  padding: 28rpx 24rpx;
}
.card-title { font-size: 30rpx; font-weight: 700; color: #e0e6f0; display: block; margin-bottom: 24rpx; }
.step-list { display: flex; flex-direction: column; gap: 20rpx; }
.step { display: flex; align-items: flex-start; }
.step-num {
  width: 44rpx; height: 44rpx;
  background: #1a2840;
  color: #00d4ff;
  font-size: 24rpx;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  margin-right: 16rpx; flex-shrink: 0;
  font-weight: 700;
}
.step-body { flex: 1; }
.step-title { font-size: 28rpx; color: #e0e6f0; font-weight: 600; display: block; margin-bottom: 4rpx; }
.step-desc { font-size: 24rpx; color: #5a6474; display: block; }

.footer {
  text-align: center;
  padding: 20rpx 30rpx 0;
}
.footer-text { font-size: 24rpx; color: #2a3a5a; display: block; margin-bottom: 8rpx; }
</style>

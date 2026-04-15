<template>
  <view class="page">
    <!-- 头部 -->
    <view class="hero">
      <text class="hero-emoji">🖥️</text>
      <text class="hero-title">装机助手</text>
      <text class="hero-sub">智能配件推荐 · 兼容性检测</text>
    </view>

    <!-- 快捷分类 -->
    <view class="categories">
      <view
        v-for="cat in categories"
        :key="cat.key"
        class="cat-card"
        :style="{ borderColor: cat.color }"
        @click="goCategory(cat.key)"
      >
        <text class="cat-icon">{{ cat.icon }}</text>
        <text class="cat-label">{{ cat.label }}</text>
        <text class="cat-count">{{ cat.list.length }}款</text>
      </view>
    </view>

    <!-- 热门CPU -->
    <view class="section">
      <view class="section-header">
        <text class="section-title">🔥 热门CPU</text>
        <text class="section-more" @click="goCategory('cpu')">更多 ›</text>
      </view>
      <view
        v-for="cpu in topCpu"
        :key="cpu.id"
        class="item-card"
        @click="goCategory('cpu')"
      >
        <text class="item-icon">🟠</text>
        <view class="item-info">
          <text class="item-name">{{ cpu.name }}</text>
          <view class="item-tags">
            <text class="tag">{{ cpu.platform }}</text>
            <text class="tag">{{ cpu.socket }}</text>
            <text class="tag">TDP {{ cpu.tdp }}W</text>
          </view>
        </view>
        <view class="item-right">
          <text class="item-price">¥{{ cpu.price }}</text>
          <text class="item-score">⭐{{ cpu.score }}</text>
        </view>
      </view>
    </view>

    <!-- 提示 -->
    <view class="tip-card">
      <text class="tip-icon">💡</text>
      <text class="tip-text">选完配件后，查看「配置单」自动检测兼容性</text>
    </view>
  </view>
</template>

<script>
import { CATEGORIES, CPU_LIST } from '@/utils/data.js'

export default {
  data() {
    return {
      categories: CATEGORIES
    }
  },
  computed: {
    topCpu() {
      return CPU_LIST.slice(0, 3)
    }
  },
  methods: {
    goCategory(key) {
      uni.navigateTo({ url: '/pages/' + key + '/' + key })
    }
  }
}
</script>

<style scoped>
.page { min-height: 100vh; background: #0a0f1a; padding-bottom: 40rpx; }

.hero { text-align: center; padding: 60rpx 0 40rpx; }
.hero-emoji { font-size: 80rpx; display: block; margin-bottom: 12rpx; }
.hero-title { font-size: 52rpx; font-weight: 800; color: #e0e6f0; display: block; }
.hero-sub { font-size: 26rpx; color: #5a6474; display: block; margin-top: 8rpx; }

.categories {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20rpx;
  padding: 0 30rpx;
  margin-bottom: 30rpx;
}
.cat-card {
  background: #111827;
  border: 2rpx solid;
  border-radius: 20rpx;
  padding: 28rpx 16rpx;
  text-align: center;
}
.cat-icon { font-size: 44rpx; display: block; margin-bottom: 8rpx; }
.cat-label { font-size: 28rpx; color: #e0e6f0; font-weight: 600; display: block; }
.cat-count { font-size: 22rpx; color: #5a6474; display: block; margin-top: 4rpx; }

.section { padding: 0 30rpx; margin-bottom: 30rpx; }
.section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20rpx; }
.section-title { font-size: 30rpx; font-weight: 700; color: #e0e6f0; }
.section-more { font-size: 26rpx; color: #5a6474; }

.item-card {
  background: #111827;
  border-radius: 16rpx;
  padding: 24rpx;
  display: flex;
  align-items: center;
  margin-bottom: 16rpx;
}
.item-icon { font-size: 44rpx; margin-right: 20rpx; flex-shrink: 0; }
.item-info { flex: 1; }
.item-name { font-size: 28rpx; color: #e0e6f0; font-weight: 600; display: block; margin-bottom: 8rpx; }
.item-tags { display: flex; gap: 8rpx; flex-wrap: wrap; }
.tag { background: #1a2236; color: #5a6474; font-size: 20rpx; padding: 4rpx 12rpx; border-radius: 8rpx; }
.item-right { text-align: right; flex-shrink: 0; margin-left: 16rpx; }
.item-price { font-size: 30rpx; color: #ff6b35; font-weight: 700; display: block; }
.item-score { font-size: 22rpx; color: #ffc400; display: block; margin-top: 4rpx; }

.tip-card {
  margin: 0 30rpx;
  background: linear-gradient(135deg, #1a2a3a 0%, #0f2040 100%);
  border-radius: 16rpx;
  padding: 24rpx;
  display: flex;
  align-items: center;
}
.tip-icon { font-size: 36rpx; margin-right: 16rpx; flex-shrink: 0; }
.tip-text { font-size: 26rpx; color: #8ba3c4; }
</style>

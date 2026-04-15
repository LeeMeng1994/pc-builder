<template>
  <view class="page">
    <view class="header">
      <text class="back-btn" @click="goBack">‹</text>
      <text class="header-title">{{ title }}</text>
    </view>

    <view class="filters">
      <view
        v-for="f in filters"
        :key="f"
        class="filter-tag"
        :class="{ active: currentFilter === f }"
        @click="currentFilter = f"
      >{{ f }}</view>
    </view>

    <view class="items">
      <view
        v-for="item in filteredList"
        :key="item.id"
        class="item-card"
        @click="selectItem(item)"
      >
        <view class="item-top">
          <view class="item-left">
            <text class="item-icon">🟠</text>
            <view class="item-info">
              <text class="item-name">{{ item.name }}</text>
              <view class="item-tags">
                <text class="tag">{{ item.platform }}</text>
                <text class="tag">{{ item.socket }}</text>
                <text class="tag">TDP {{ item.tdp }}W</text>
              </view>
            </view>
          </view>
          <view class="item-right">
            <text class="item-price">¥{{ item.price }}</text>
            <text class="item-score">⭐{{ item.score }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { CPU_LIST } from '@/utils/data.js'

export default {
  data() {
    return {
      title: 'CPU',
      type: 'cpu',
      filters: ['全部', 'Intel', 'AMD'],
      currentFilter: '全部',
      list: CPU_LIST
    }
  },
  onLoad() {
    uni.setNavigationBarTitle({ title: 'CPU' })
  },
  computed: {
    filteredList() {
      if (this.currentFilter === '全部') return this.list
      return this.list.filter(i => i.platform === this.currentFilter)
    }
  },
  methods: {
    goBack() { uni.navigateBack() },
    selectItem(item) {
      const config = uni.getStorageSync('pc_config') || {}
      config.cpu = item
      uni.setStorageSync('pc_config', config)
      uni.showToast({ title: '已加入配置单', icon: 'success' })
      setTimeout(() => { uni.navigateBack() }, 800)
    }
  }
}
</script>

<style scoped>
.page { min-height: 100vh; background: #0a0f1a; padding-bottom: 40rpx; }
.header { display: flex; align-items: center; padding: 20rpx 30rpx; background: #0a0f1a; }
.back-btn { font-size: 56rpx; color: #5a6474; margin-right: 16rpx; line-height: 1; }
.header-title { font-size: 36rpx; font-weight: 700; color: #e0e6f0; }
.filters { display: flex; gap: 16rpx; padding: 0 30rpx 20rpx; flex-wrap: wrap; }
.filter-tag { background: #111827; color: #5a6474; padding: 12rpx 28rpx; border-radius: 40rpx; font-size: 26rpx; border: 1rpx solid #1a2236; }
.filter-tag.active { background: #1a2840; color: #00d4ff; border-color: #00d4ff; }
.items { padding: 0 30rpx; }
.item-card { background: #111827; border-radius: 20rpx; padding: 24rpx; margin-bottom: 16rpx; }
.item-top { display: flex; justify-content: space-between; align-items: flex-start; }
.item-left { display: flex; flex: 1; }
.item-icon { font-size: 40rpx; margin-right: 16rpx; flex-shrink: 0; }
.item-info { flex: 1; }
.item-name { font-size: 28rpx; color: #e0e6f0; font-weight: 600; display: block; margin-bottom: 10rpx; }
.item-tags { display: flex; gap: 8rpx; flex-wrap: wrap; }
.tag { background: #1a2236; color: #5a6474; font-size: 20rpx; padding: 4rpx 12rpx; border-radius: 8rpx; }
.item-right { text-align: right; flex-shrink: 0; margin-left: 16rpx; }
.item-price { font-size: 32rpx; color: #ff6b35; font-weight: 700; display: block; }
.item-score { font-size: 22rpx; color: #ffc400; display: block; margin-top: 4rpx; }
</style>

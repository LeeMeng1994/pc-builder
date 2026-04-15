<template>
  <view class="page">
    <view class="header">
      <text class="back-btn" @click="goBack">‹</text>
      <text class="header-title">显卡</text>
    </view>
    <view class="filters">
      <view v-for="f in filters" :key="f" class="filter-tag" :class="{ active: currentFilter === f }" @click="currentFilter = f">{{ f }}</view>
    </view>
    <view class="items">
      <view v-for="item in filteredList" :key="item.id" class="item-card" @click="selectItem(item)">
        <text class="item-icon">🟢</text>
        <view class="item-info">
          <text class="item-name">{{ item.name }}</text>
          <view class="item-tags">
            <text class="tag">{{ item.vram }}</text>
            <text class="tag">TDP {{ item.tdp }}W</text>
            <text class="tag">{{ item.length }}mm</text>
          </view>
        </view>
        <view class="item-right">
          <text class="item-price">¥{{ item.price }}</text>
          <text class="item-score">⭐{{ item.score }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { GPU_LIST } from '@/utils/data.js'

export default {
  data: function() {
    return {
      filters: ['全部', 'RTX5090', 'RTX5080', 'RTX5070', 'RTX5060', 'RX9070'],
      currentFilter: '全部',
      list: GPU_LIST
    }
  },
  computed: {
    filteredList: function() {
      var f = this.currentFilter
      if (f === '全部') return this.list
      var result = []
      for (var i = 0; i < this.list.length; i++) {
        if (this.list[i].name.indexOf(f) > -1) {
          result.push(this.list[i])
        }
      }
      return result
    }
  },
  onLoad: function() {
    uni.setNavigationBarTitle({ title: '显卡' })
  },
  methods: {
    goBack: function() { uni.navigateBack() },
    selectItem: function(item) {
      var cfg = uni.getStorageSync('pc_config') || {}
      cfg.gpu = item
      uni.setStorageSync('pc_config', cfg)
      uni.showToast({ title: '已加入配置单', icon: 'success' })
      setTimeout(function() { uni.navigateBack() }, 800)
    }
  }
}
</script>

<style scoped>
.page { min-height: 100vh; background: #0a0f1a; padding-bottom: 40rpx; }
.header { display: flex; align-items: center; padding: 20rpx 30rpx; }
.back-btn { font-size: 56rpx; color: #5a6474; margin-right: 16rpx; line-height: 1; }
.header-title { font-size: 36rpx; font-weight: 700; color: #e0e6f0; }
.filters { display: flex; gap: 16rpx; padding: 0 30rpx 20rpx; flex-wrap: wrap; }
.filter-tag { background: #111827; color: #5a6474; padding: 12rpx 28rpx; border-radius: 40rpx; font-size: 26rpx; border: 1rpx solid #1a2236; }
.filter-tag.active { background: #1a2840; color: #00d4ff; border-color: #00d4ff; }
.items { padding: 0 30rpx; }
.item-card { background: #111827; border-radius: 20rpx; padding: 24rpx; display: flex; align-items: center; margin-bottom: 16rpx; }
.item-icon { font-size: 40rpx; margin-right: 16rpx; flex-shrink: 0; }
.item-info { flex: 1; }
.item-name { font-size: 28rpx; color: #e0e6f0; font-weight: 600; display: block; margin-bottom: 10rpx; }
.item-tags { display: flex; gap: 8rpx; flex-wrap: wrap; }
.tag { background: #1a2236; color: #5a6474; font-size: 20rpx; padding: 4rpx 12rpx; border-radius: 8rpx; }
.item-right { text-align: right; flex-shrink: 0; margin-left: 16rpx; }
.item-price { font-size: 32rpx; color: #ff6b35; font-weight: 700; display: block; }
.item-score { font-size: 22rpx; color: #ffc400; display: block; margin-top: 4rpx; }
</style>

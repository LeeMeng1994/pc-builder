<template>
  <view class="page">
    <!-- 头部 -->
    <view class="hero">
      <text class="hero-emoji">🖥️</text>
      <text class="hero-title">装机助手</text>
      <text class="hero-sub">智能配件推荐 · 兼容性检测</text>
    </view>

    <!-- 预算推荐卡片 -->
    <view class="budget-card">
      <text class="budget-title">🎯 预算推荐</text>
      <view class="budget-input-row">
        <text class="budget-label">输入预算：</text>
        <input
          class="budget-input"
          type="number"
          v-model="budget"
          placeholder="如 5000"
          @confirm="generateBuild"
        />
        <text class="budget-unit">元</text>
      </view>
      <view class="budget-presets">
        <view
          v-for="p in presets"
          :key="p.budget"
          class="preset-btn"
          @click="setPreset(p)"
        >{{ p.label }}</view>
      </view>
      <view class="gen-btn" @click="generateBuild">
        <text class="gen-btn-text">✨ 智能推荐配置</text>
      </view>
    </view>

    <!-- 推荐结果 -->
    <view class="result-card" v-if="recommendation.length > 0">
      <view class="result-header">
        <text class="result-title">📋 推荐配置单 · {{ totalPrice }}元</text>
        <text class="result-tag">💰 预算内最优</text>
      </view>

      <view
        v-for="item in recommendation"
        :key="item.key"
        class="result-item"
        @click="goCategory(item.key)"
      >
        <text class="result-icon">{{ item.icon }}</text>
        <view class="result-info">
          <text class="result-name">{{ item.data.name }}</text>
          <text class="result-tags">{{ getSpecs(item) }}</text>
        </view>
        <view class="result-right">
          <text class="result-price">¥{{ item.data.price }}</text>
          <text class="result-check">✓</text>
        </view>
      </view>

      <view class="result-actions">
        <view class="action-btn" @click="applyBuild">
          <text>📋 应用到配置单</text>
        </view>
        <view class="action-btn-outline" @click="recommendation = []">
          <text>重新选择</text>
        </view>
      </view>
    </view>

    <!-- 快捷分类 -->
    <view class="section">
      <view class="section-header">
        <text class="section-title">📦 浏览配件</text>
      </view>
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
      <text class="tip-text">输入预算，智能推荐最佳配置方案</text>
    </view>
  </view>
</template>

<script>
import { CATEGORIES, CPU_LIST, GPU_LIST, MOTHERBOARD_LIST, MEMORY_LIST, PSU_LIST, CASE_LIST } from '@/utils/data.js'

// 预算区间 → 配置方案
const PLAN_LISTS = {
  'cpu': CPU_LIST,
  'gpu': GPU_LIST,
  'motherboard': MOTHERBOARD_LIST,
  'memory': MEMORY_LIST,
  'psu': PSU_LIST,
  'case': CASE_LIST
}

// 预算预设（严格不超过预算）
const PRESETS = [
  {
    label: '¥3500 办公家用',
    budget: 3500,
    plan: [
      { key: 'cpu', id: 3 },
      { key: 'motherboard', id: 3 },
      { key: 'memory', id: 1 },
      { key: 'gpu', id: 10 },
      { key: 'case', id: 5 },
      { key: 'psu', id: 7 },
    ],
    total: 1359 + 699 + 269 + 2499 + 189 + 259
  },
  {
    label: '¥6000 主流游戏',
    budget: 6000,
    plan: [
      { key: 'cpu', id: 6 },
      { key: 'motherboard', id: 4 },
      { key: 'memory', id: 1 },
      { key: 'gpu', id: 7 },
      { key: 'case', id: 4 },
      { key: 'psu', id: 2 },
    ],
    total: 1280 + 699 + 269 + 2899 + 299 + 479
  },
  {
    label: '¥8500 高端游戏',
    budget: 8500,
    plan: [
      { key: 'cpu', id: 2 },
      { key: 'motherboard', id: 3 },
      { key: 'memory', id: 3 },
      { key: 'gpu', id: 5 },
      { key: 'case', id: 4 },
      { key: 'psu', id: 4 },
    ],
    total: 3099 + 899 + 479 + 7599 + 299 + 1079
  },
  {
    label: '¥13000 旗舰',
    budget: 13000,
    plan: [
      { key: 'cpu', id: 5 },
      { key: 'motherboard', id: 5 },
      { key: 'memory', id: 3 },
      { key: 'gpu', id: 3 },
      { key: 'case', id: 1 },
      { key: 'psu', id: 4 },
    ],
    total: 3799 + 1099 + 479 + 13999 + 569 + 1079
  },
  {
    label: '¥20000 发烧顶配',
    budget: 20000,
    plan: [
      { key: 'cpu', id: 5 },
      { key: 'motherboard', id: 5 },
      { key: 'memory', id: 3 },
      { key: 'gpu', id: 4 },
      { key: 'case', id: 1 },
      { key: 'psu', id: 5 },
    ],
    total: 3799 + 1099 + 479 + 8499 + 569 + 1499
  }
]

const CATEGORY_ICON = {
  cpu: '🟠',
  gpu: '🟢',
  motherboard: '🔵',
  memory: '🟣',
  psu: '🟡',
  case: '⚪'
}

export default {
  data: function() {
    return {
      budget: '',
      presets: PRESETS,
      categories: CATEGORIES,
      recommendation: []
    }
  },
  computed: {
    topCpu: function() {
      return CPU_LIST.slice(0, 3)
    },
    totalPrice: function() {
      return this.recommendation.reduce(function(s, i) { return s + (i.data.price || 0) }, 0)
    }
  },
  methods: {
    setPreset: function(preset) {
      this.budget = preset.budget
      this.generateBuild()
    },
    goCategory: function(key) {
      uni.navigateTo({ url: '/pages/' + key + '/' + key })
    },
    getSpecs: function(item) {
      var d = item.data
      if (item.key === 'cpu') return d.platform + ' · ' + d.socket + ' · TDP ' + d.tdp + 'W'
      if (item.key === 'gpu') return d.vram + ' · ' + d.tdp + 'W · ' + d.length + 'mm'
      if (item.key === 'motherboard') return d.socket + ' · ' + d.chipset + ' · ' + d.memory + ' · ' + d.form
      if (item.key === 'memory') return d.type + ' · ' + d.speed + 'MHz · ' + d.size
      if (item.key === 'psu') return d.watt + 'W · ' + d.efficiency + ' · ' + d.modular
      if (item.key === 'case') return d.form + ' · 显卡限长' + d.gpuLimit + 'mm'
      return ''
    },
    generateBuild: function() {
      var budget = parseInt(this.budget) || 0
      if (!budget || budget < 1000) {
        uni.showToast({ title: '请输入有效预算（≥1000）', icon: 'none' })
        return
      }

      // 找最接近但不超预算的预设方案
      var best = null
      for (var i = 0; i < PRESETS.length; i++) {
        var p = PRESETS[i]
        if (p.total <= budget && (!best || p.total > best.total)) {
          best = p
        }
      }

      // 如果所有预设都超预算，按最低预算方案降级
      if (!best) best = PRESETS[0]

      // 构建推荐列表
      var rec = []
      for (var j = 0; j < best.plan.length; j++) {
        var entry = best.plan[j]
        var list = PLAN_LISTS[entry.key] || []
        for (var k = 0; k < list.length; k++) {
          if (list[k].id === entry.id) {
            var icon = CATEGORY_ICON[entry.key] || '📦'
            rec.push({ key: entry.key, data: list[k], icon: icon })
            break
          }
        }
      }

      this.recommendation = rec
      uni.showToast({ title: '推荐方案（' + best.total + '元）', icon: 'success' })
    },
    applyBuild: function() {
      var cfg = {}
      for (var i = 0; i < this.recommendation.length; i++) {
        var it = this.recommendation[i]
        cfg[it.key] = it.data
      }
      uni.setStorageSync('pc_config', cfg)
      uni.showToast({ title: '已应用配置单！', icon: 'success' })
      var self = this
      setTimeout(function() {
        uni.switchTab({ url: '/pages/config/config' })
      }, 800)
    }
  }
}
</script>

<style scoped>
.page { min-height: 100vh; background: #0a0f1a; padding-bottom: 40rpx; }

.hero { text-align: center; padding: 40rpx 0 30rpx; }
.hero-emoji { font-size: 80rpx; display: block; margin-bottom: 12rpx; }
.hero-title { font-size: 52rpx; font-weight: 800; color: #e0e6f0; display: block; }
.hero-sub { font-size: 26rpx; color: #5a6474; display: block; margin-top: 8rpx; }

/* 预算推荐卡片 */
.budget-card {
  margin: 0 30rpx 30rpx;
  background: linear-gradient(135deg, #0a2040 0%, #0d3050 100%);
  border: 1rpx solid #1a4060;
  border-radius: 24rpx;
  padding: 28rpx 24rpx;
}
.budget-title { font-size: 30rpx; font-weight: 700; color: #e0e6f0; display: block; margin-bottom: 20rpx; }
.budget-input-row { display: flex; align-items: center; margin-bottom: 16rpx; }
.budget-label { font-size: 28rpx; color: #8ba3c4; margin-right: 16rpx; flex-shrink: 0; }
.budget-input {
  flex: 1;
  background: #0a1428;
  border: 1rpx solid #1a3050;
  border-radius: 16rpx;
  padding: 16rpx 20rpx;
  font-size: 36rpx;
  color: #00d4ff;
  font-weight: 700;
}
.budget-unit { font-size: 28rpx; color: #5a6474; margin-left: 16rpx; }
.budget-presets { display: flex; gap: 12rpx; flex-wrap: wrap; margin-bottom: 20rpx; }
.preset-btn {
  background: #0a1428;
  color: #00d4ff;
  border: 1rpx solid #1a3050;
  padding: 10rpx 20rpx;
  border-radius: 40rpx;
  font-size: 24rpx;
}
.gen-btn {
  background: linear-gradient(135deg, #00d4ff 0%, #0080ff 100%);
  border-radius: 48rpx;
  padding: 24rpx;
  text-align: center;
}
.gen-btn-text { font-size: 30rpx; color: #ffffff; font-weight: 700; }

/* 推荐结果 */
.result-card {
  margin: 0 30rpx 30rpx;
  background: #111827;
  border: 1rpx solid #1a3050;
  border-radius: 24rpx;
  padding: 24rpx;
}
.result-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20rpx; }
.result-title { font-size: 28rpx; font-weight: 700; color: #e0e6f0; }
.result-tag { background: #0a3020; color: #4caf50; font-size: 22rpx; padding: 6rpx 16rpx; border-radius: 20rpx; }
.result-item {
  display: flex;
  align-items: center;
  padding: 18rpx 0;
  border-bottom: 1rpx solid #1a2236;
}
.result-item:last-of-type { border-bottom: none; }
.result-icon { font-size: 36rpx; margin-right: 16rpx; flex-shrink: 0; }
.result-info { flex: 1; }
.result-name { font-size: 28rpx; color: #e0e6f0; font-weight: 600; display: block; }
.result-tags { font-size: 22rpx; color: #5a6474; display: block; margin-top: 4rpx; }
.result-right { text-align: right; flex-shrink: 0; margin-left: 16rpx; }
.result-price { font-size: 28rpx; color: #ff6b35; font-weight: 700; display: block; }
.result-check { font-size: 24rpx; color: #4caf50; display: block; margin-top: 4rpx; }
.result-actions { display: flex; gap: 16rpx; margin-top: 20rpx; }
.action-btn {
  flex: 1;
  background: #00d4ff;
  border-radius: 48rpx;
  padding: 20rpx;
  text-align: center;
  color: #0a0f1a;
  font-size: 28rpx;
  font-weight: 700;
}
.action-btn-outline {
  flex: 1;
  background: transparent;
  border: 1rpx solid #2a3a5a;
  border-radius: 48rpx;
  padding: 20rpx;
  text-align: center;
  color: #5a6474;
  font-size: 28rpx;
}

/* 分类 */
.section { padding: 0 30rpx; margin-bottom: 30rpx; }
.section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20rpx; }
.section-title { font-size: 30rpx; font-weight: 700; color: #e0e6f0; }
.section-more { font-size: 26rpx; color: #5a6474; }
.categories { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20rpx; margin-bottom: 20rpx; }
.cat-card { background: #111827; border: 2rpx solid; border-radius: 20rpx; padding: 24rpx 16rpx; text-align: center; }
.cat-icon { font-size: 44rpx; display: block; margin-bottom: 8rpx; }
.cat-label { font-size: 28rpx; color: #e0e6f0; font-weight: 600; display: block; }
.cat-count { font-size: 22rpx; color: #5a6474; display: block; margin-top: 4rpx; }

/* 热门 */
.item-card { background: #111827; border-radius: 16rpx; padding: 20rpx; display: flex; align-items: center; margin-bottom: 14rpx; }
.item-icon { font-size: 40rpx; margin-right: 16rpx; flex-shrink: 0; }
.item-info { flex: 1; }
.item-name { font-size: 28rpx; color: #e0e6f0; font-weight: 600; display: block; margin-bottom: 8rpx; }
.item-tags { display: flex; gap: 8rpx; flex-wrap: wrap; }
.tag { background: #1a2236; color: #5a6474; font-size: 20rpx; padding: 4rpx 12rpx; border-radius: 8rpx; }
.item-right { text-align: right; flex-shrink: 0; margin-left: 16rpx; }
.item-price { font-size: 30rpx; color: #ff6b35; font-weight: 700; display: block; }
.item-score { font-size: 22rpx; color: #ffc400; display: block; margin-top: 4rpx; }

.tip-card { margin: 0 30rpx; background: #111827; border-radius: 16rpx; padding: 20rpx 24rpx; display: flex; align-items: center; }
.tip-icon { font-size: 32rpx; margin-right: 12rpx; flex-shrink: 0; }
.tip-text { font-size: 24rpx; color: #5a6474; }
</style>

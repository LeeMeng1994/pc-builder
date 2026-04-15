<template>
  <view class="page">
    <view class="header">
      <text class="header-title">我的配置单</text>
      <text class="header-sub">{{ selectedCount }}件配件 · ¥{{ totalPrice }}</text>
    </view>

    <view class="parts">
      <view
        v-for="cat in categories"
        :key="cat.key"
        class="part-row"
        @click="addPart(cat.key)"
      >
        <view class="part-left">
          <text class="part-icon">{{ cat.icon }}</text>
          <view class="part-info">
            <text class="part-label">{{ cat.label }}</text>
            <text class="part-value" :class="{ empty: !selected[cat.key] }">
              {{ selected[cat.key] ? selected[cat.key].name : '未选择' }}
            </text>
          </view>
        </view>
        <view class="part-right">
          <text class="part-price" :class="{ active: selected[cat.key] }">
            {{ selected[cat.key] ? '¥' + selected[cat.key].price : '选择' }}
          </text>
          <text class="part-arrow">›</text>
        </view>
      </view>
    </view>

    <!-- 兼容性检测 -->
    <view class="section" v-if="selectedCount >= 2">
      <view class="section-title">🔍 兼容性检测</view>

      <view class="compat-item" :class="result.cpuMb.ok ? 'ok' : 'error'">
        <text class="compat-icon">{{ result.cpuMb.ok ? '✅' : '❌' }}</text>
        <view class="compat-info">
          <text class="compat-label">CPU + 主板</text>
          <text class="compat-reason">{{ result.cpuMb.reason || '—' }}</text>
        </view>
      </view>

      <view class="compat-item" :class="result.mbMem.ok ? 'ok' : 'error'">
        <text class="compat-icon">{{ result.mbMem.ok ? '✅' : '❌' }}</text>
        <view class="compat-info">
          <text class="compat-label">主板 + 内存</text>
          <text class="compat-reason">{{ result.mbMem.reason || '—' }}</text>
        </view>
      </view>

      <view class="compat-item" :class="result.mbCase.ok ? 'ok' : 'error'">
        <text class="compat-icon">{{ result.mbCase.ok ? '✅' : '❌' }}</text>
        <view class="compat-info">
          <text class="compat-label">主板 + 机箱</text>
          <text class="compat-reason">{{ result.mbCase.reason || '—' }}</text>
        </view>
      </view>

      <view class="compat-item" :class="result.gpuCase.ok ? 'ok' : 'error'">
        <text class="compat-icon">{{ result.gpuCase.ok ? '✅' : '❌' }}</text>
        <view class="compat-info">
          <text class="compat-label">显卡 + 机箱</text>
          <text class="compat-reason">{{ result.gpuCase.reason || '—' }}</text>
        </view>
      </view>
    </view>

    <!-- 电源推荐 -->
    <view class="section psu-section" v-if="recommendedPsu">
      <view class="section-title">⚡ 推荐电源</view>
      <view class="psu-row">
        <view class="psu-left">
          <text class="psu-watt">{{ recommendedPsu.watt }}W</text>
          <text class="psu-name">{{ recommendedPsu.name }}</text>
          <text class="psu-effi">{{ recommendedPsu.efficiency }}</text>
        </view>
        <text class="psu-price">¥{{ recommendedPsu.price }}</text>
      </view>
      <text class="psu-hint">根据CPU + 显卡功耗 × 1.4 推荐</text>
    </view>

    <!-- 清空按钮 -->
    <view class="clear-btn" @click="clearAll" v-if="selectedCount > 0">
      <text>🗑️ 清空配置单</text>
    </view>
  </view>
</template>

<script>
import { CATEGORIES, checkCpuMotherboard, checkMbMemory, checkMbCase, checkGpuCase, calcPsu, recommendPsu } from '@/utils/data.js'

export default {
  data() {
    return {
      selected: {},
      categories: CATEGORIES
    }
  },
  onShow() {
    const saved = uni.getStorageSync('pc_config')
    if (saved) this.selected = saved
  },
  computed: {
    selectedCount() {
      return Object.keys(this.selected).length
    },
    totalPrice() {
      const total = Object.values(this.selected).reduce((sum, item) => sum + (item.price || 0), 0)
      return total > 0 ? total.toLocaleString() : 0
    },
    result() {
      const cpu = this.selected.cpu || null
      const gpu = this.selected.gpu || null
      const mb = this.selected.motherboard || null
      const mem = this.selected.memory || null
      const cs = this.selected.case || null
      return {
        cpuMb: checkCpuMotherboard(cpu, mb),
        mbMem: checkMbMemory(mb, mem),
        mbCase: checkMbCase(mb, cs),
        gpuCase: checkGpuCase(gpu, cs),
      }
    },
    recommendedPsu() {
      const cpu = this.selected.cpu || null
      const gpu = this.selected.gpu || null
      if (!cpu && !gpu) return null
      const watt = calcPsu(cpu, gpu)
      return recommendPsu(watt)
    }
  },
  methods: {
    addPart(key) {
      uni.navigateTo({ url: '/pages/' + key + '/' + key })
    },
    clearAll() {
      this.selected = {}
      uni.removeStorageSync('pc_config')
      uni.showToast({ title: '已清空', icon: 'success' })
    }
  }
}
</script>

<style scoped>
.page { min-height: 100vh; background: #0a0f1a; padding-bottom: 60rpx; }

.header { padding: 40rpx 30rpx 30rpx; }
.header-title { font-size: 44rpx; font-weight: 800; color: #e0e6f0; display: block; }
.header-sub { font-size: 26rpx; color: #5a6474; display: block; margin-top: 6rpx; }

.parts { padding: 0 30rpx; margin-bottom: 30rpx; }
.part-row {
  background: #111827;
  border-radius: 20rpx;
  padding: 28rpx 24rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16rpx;
}
.part-left { display: flex; align-items: center; flex: 1; }
.part-icon { font-size: 40rpx; margin-right: 20rpx; }
.part-info { flex: 1; }
.part-label { font-size: 26rpx; color: #5a6474; display: block; margin-bottom: 4rpx; }
.part-value { font-size: 28rpx; color: #e0e6f0; font-weight: 600; display: block; }
.part-value.empty { color: #5a6474; }
.part-right { display: flex; align-items: center; }
.part-price { font-size: 28rpx; color: #5a6474; }
.part-price.active { color: #ff6b35; font-weight: 700; }
.part-arrow { font-size: 40rpx; color: #2a3a5a; margin-left: 16rpx; }

.section { margin: 0 30rpx 20rpx; background: #111827; border-radius: 20rpx; padding: 28rpx 24rpx; }
.section-title { font-size: 28rpx; font-weight: 700; color: #e0e6f0; margin-bottom: 20rpx; }

.compat-item {
  display: flex;
  align-items: flex-start;
  padding: 16rpx 0;
  border-bottom: 1rpx solid #1a2236;
}
.compat-item:last-child { border-bottom: none; }
.compat-icon { font-size: 36rpx; margin-right: 16rpx; margin-top: 2rpx; flex-shrink: 0; }
.compat-info { flex: 1; }
.compat-label { font-size: 28rpx; color: #e0e6f0; font-weight: 600; display: block; margin-bottom: 4rpx; }
.compat-reason { font-size: 24rpx; display: block; }
.compat-item.ok .compat-reason { color: #4caf50; }
.compat-item.error .compat-reason { color: #f44336; }

.psu-section { background: linear-gradient(135deg, #1a1a0a 0%, #0f1f0a 100%); border: 1rpx solid #2a3a1a; }
.psu-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10rpx; }
.psu-left {}
.psu-watt { font-size: 52rpx; font-weight: 900; color: #ffc400; display: block; line-height: 1.1; }
.psu-name { font-size: 26rpx; color: #e0e6f0; display: block; margin-bottom: 4rpx; }
.psu-effi { font-size: 22rpx; color: #5a6474; display: block; }
.psu-price { font-size: 36rpx; color: #ffc400; font-weight: 700; }
.psu-hint { font-size: 22rpx; color: #5a6474; }

.clear-btn {
  margin: 0 30rpx;
  background: #111827;
  border-radius: 48rpx;
  padding: 28rpx;
  text-align: center;
  color: #5a6474;
  font-size: 28rpx;
}
</style>

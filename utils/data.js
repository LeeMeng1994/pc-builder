// ===== CPU 数据 =====
export const CPU_LIST = [
  { id: 1, name: 'Intel 酷睿 Ultra 9 285K', price: 4799, score: 9.9, platform: 'Intel', socket: 'LGA1851', chipsets: ['Z890', 'B860', 'H810'], tdp: 125 },
  { id: 2, name: 'AMD Ryzen 7 7800X3D', price: 3099, score: 9.9, platform: 'AMD', socket: 'AM5', chipsets: ['B650E', 'B650', 'A620', 'X670E', 'X670'], tdp: 120 },
  { id: 3, name: 'AMD Ryzen 5 5600', price: 1359, score: 9.5, platform: 'AMD', socket: 'AM4', chipsets: ['X570', 'B550', 'B450', 'A520'], tdp: 65 },
  { id: 4, name: 'AMD Ryzen 7 9700X', price: 2849, score: 9.8, platform: 'AMD', socket: 'AM5', chipsets: ['B650E', 'B650', 'A620', 'X670E', 'X670'], tdp: 65 },
  { id: 5, name: 'AMD Ryzen 7 9800X3D', price: 3799, score: 10.0, platform: 'AMD', socket: 'AM5', chipsets: ['B650E', 'B650', 'X670E', 'X670'], tdp: 120 },
  { id: 6, name: 'Intel 酷睿 i5 12490F', price: 1280, score: 9.5, platform: 'Intel', socket: 'LGA1700', chipsets: ['Z790', 'B760', 'B660', 'H610'], tdp: 65 },
  { id: 7, name: 'Intel 酷睿 i5 14600KF', price: 2499, score: 9.7, platform: 'Intel', socket: 'LGA1700', chipsets: ['Z790', 'B760', 'B660', 'H610'], tdp: 125 },
  { id: 8, name: 'Intel 酷睿 Ultra 7 265KF', price: 1989, score: 9.8, platform: 'Intel', socket: 'LGA1851', chipsets: ['Z890', 'B860', 'H810'], tdp: 125 },
  { id: 9, name: 'Intel 酷睿 Ultra 7 265K', price: 3199, score: 9.8, platform: 'Intel', socket: 'LGA1851', chipsets: ['Z890', 'B860', 'H810'], tdp: 125 },
  { id: 10, name: 'Intel 酷睿 i5 12600KF', price: 1830, score: 9.6, platform: 'Intel', socket: 'LGA1700', chipsets: ['Z790', 'B660', 'H610'], tdp: 125 },
]

// ===== GPU 数据 =====
export const GPU_LIST = [
  { id: 1, name: '技嘉 RTX 5060 8G', price: 2499, score: 9.9, vram: '8GB GDDR7', tdp: 150, length: 240 },
  { id: 2, name: 'NVIDIA RTX 5090', price: 24399, score: 9.6, vram: '32GB GDDR7', tdp: 575, length: 336 },
  { id: 3, name: '影驰 RTX 5080 HOF', price: 13999, score: 10.0, vram: '16GB GDDR7', tdp: 360, length: 336 },
  { id: 4, name: '华硕 RTX 5070TI 16G', price: 8499, score: 9.9, vram: '16GB GDDR7', tdp: 300, length: 300 },
  { id: 5, name: '七彩虹 RTX 5070 Ti', price: 7599, score: 9.9, vram: '16GB GDDR7', tdp: 300, length: 305 },
  { id: 6, name: '瀚铠 RX 9070 XT', price: 5399, score: 9.9, vram: '16GB GDDR6', tdp: 304, length: 280 },
  { id: 7, name: '微星 RTX 5060 8G', price: 2899, score: 9.9, vram: '8GB GDDR7', tdp: 150, length: 250 },
  { id: 8, name: '摩尔线程 MTT S80', price: 2999, score: 9.8, vram: '16GB GDDR6', tdp: 250, length: 290 },
  { id: 9, name: '蓝宝石 RX 9070 XT', price: 4999, score: 10.0, vram: '16GB GDDR6', tdp: 304, length: 285 },
  { id: 10, name: 'NVIDIA RTX 3060 12G', price: 3899, score: 8.5, vram: '12GB GDDR6', tdp: 170, length: 242 },
]

// ===== 内存数据 =====
export const MEMORY_LIST = [
  { id: 1, name: '金百达 银爵 DDR4 16GB', price: 359, score: 9.4, type: 'DDR4', speed: 3200, size: '16GB', brand: '金百达' },
  { id: 2, name: '金士顿 HyperX DDR4 8GB', price: 235, score: 9.9, type: 'DDR4', speed: 2400, size: '8GB', brand: '金士顿' },
  { id: 3, name: '金士顿 叛逆者 DDR5 32GB', price: 479, score: 10.0, type: 'DDR5', speed: 6000, size: '32GB', brand: '金士顿' },
  { id: 4, name: '英睿达 DDR5 16GB', price: 299, score: 9.9, type: 'DDR5', speed: 5600, size: '16GB', brand: '英睿达' },
  { id: 5, name: '芝奇 幻锋戟 DDR5 32GB', price: 899, score: 9.8, type: 'DDR5', speed: 6000, size: '32GB', brand: '芝奇' },
  { id: 6, name: '海盗船 复仇者 DDR5 32GB', price: 749, score: 9.7, type: 'DDR5', speed: 5600, size: '32GB', brand: '海盗船' },
  { id: 7, name: '金士顿 FURY DDR5 32GB', price: 759, score: 9.6, type: 'DDR5', speed: 6000, size: '32GB', brand: '金士顿' },
  { id: 8, name: '金百达 黑刃 DDR5 64GB', price: 779, score: 9.5, type: 'DDR5', speed: 6800, size: '64GB', brand: '金百达' },
]

// ===== 主板数据 =====
export const MOTHERBOARD_LIST = [
  { id: 1, name: '华硕 ROG Z890 HERO', price: 5999, score: 9.9, socket: 'LGA1851', chipset: 'Z890', memory: 'DDR5', form: 'ATX', brand: '华硕' },
  { id: 2, name: '微星 B860 TOMAHAWK', price: 1299, score: 9.5, socket: 'LGA1851', chipset: 'B860', memory: 'DDR5', form: 'ATX', brand: '微星' },
  { id: 3, name: '技嘉 B650M AORUS', price: 899, score: 9.4, socket: 'AM5', chipset: 'B650', memory: 'DDR5', form: 'MATX', brand: '技嘉' },
  { id: 4, name: '七彩虹 CVN B760M', price: 699, score: 9.2, socket: 'LGA1700', chipset: 'B760', memory: 'DDR4', form: 'MATX', brand: '七彩虹' },
  { id: 5, name: '华硕 B650M GAMING', price: 1099, score: 9.3, socket: 'AM5', chipset: 'B650', memory: 'DDR5', form: 'MATX', brand: '华硕' },
  { id: 6, name: '微星 PRO B760M-G', price: 599, score: 9.1, socket: 'LGA1700', chipset: 'B760', memory: 'DDR4', form: 'MATX', brand: '微星' },
]

// ===== 电源数据 =====
export const PSU_LIST = [
  { id: 1, name: '华硕 ROG LOKI 850P', price: 549, score: 10.0, watt: 850, modular: '全模组', efficiency: '80+ Gold', brand: '华硕' },
  { id: 2, name: '航嘉 WD750K 全模组', price: 479, score: 9.9, watt: 750, modular: '全模组', efficiency: '80+ Gold', brand: '航嘉' },
  { id: 3, name: '长城 V8 金牌全模组', price: 699, score: 10.0, watt: 850, modular: '全模组', efficiency: '80+ Gold', brand: '长城' },
  { id: 4, name: '海韵 FOCUS GX-850', price: 1079, score: 9.1, watt: 850, modular: '全模组', efficiency: '80+ Gold', brand: '海韵' },
  { id: 5, name: '振华 LEADEX 1000W', price: 1499, score: 9.5, watt: 1000, modular: '全模组', efficiency: '80+ Platinum', brand: '振华' },
  { id: 6, name: '酷冷至尊 MWE 650W', price: 599, score: 9.2, watt: 650, modular: '非模组', efficiency: '80+ Gold', brand: '酷冷至尊' },
  { id: 7, name: '先马 金牌650W', price: 259, score: 9.0, watt: 650, modular: '非模组', efficiency: '80+ Gold', brand: '先马' },
]

// ===== 机箱数据 =====
export const CASE_LIST = [
  { id: 1, name: '乔思伯 V12', price: 569, score: 10.0, form: 'ATX', gpuLimit: 320, brand: '乔思伯' },
  { id: 2, name: '瓦尔基里 VK03', price: 439, score: 9.8, form: 'ATX', gpuLimit: 310, brand: '瓦尔基里' },
  { id: 3, name: '酷冷至尊 MB520', price: 279, score: 9.7, form: 'ATX', gpuLimit: 310, brand: '酷冷至尊' },
  { id: 4, name: '爱国者 星璨小岚', price: 299, score: 9.9, form: 'ATX', gpuLimit: 320, brand: '爱国者' },
  { id: 5, name: '先马 趣造mini', price: 189, score: 9.5, form: 'MATX', gpuLimit: 270, brand: '先马' },
  { id: 6, name: '爱国者 YOGO M2', price: 199, score: 9.3, form: 'ATX', gpuLimit: 300, brand: '爱国者' },
]

// ===== 兼容规则 =====

// CPU接口 → 兼容主板芯片组
export const SOCKET_CHIPSETS = {
  'LGA1700': ['Z790', 'Z690', 'B760', 'B660', 'H610'],
  'LGA1851': ['Z890', 'B860', 'H810'],
  'AM5': ['X670E', 'X670', 'B650E', 'B650', 'A620'],
  'AM4': ['X570', 'X470', 'B550', 'B450', 'A520'],
}

// 主板内存类型 → 兼容内存类型
export const MEMORY_COMPAT = {
  'DDR4': ['DDR4'],
  'DDR5': ['DDR5'],
}

// 主板板型 → 兼容机箱
export const FORM_COMPAT = {
  'ATX': ['ATX', 'MATX', 'ITX'],
  'MATX': ['MATX', 'ITX'],
  'ITX': ['ITX'],
}

// ===== 兼容检查函数 =====

export function checkCpuMotherboard(cpu, mb) {
  if (!cpu || !mb) return { ok: true, reason: '' }
  if (cpu.socket !== mb.socket) {
    return { ok: false, reason: `CPU接口${cpu.socket}与主板接口${mb.socket}不匹配` }
  }
  if (!SOCKET_CHIPSETS[cpu.socket] || !SOCKET_CHIPSETS[cpu.socket].includes(mb.chipset)) {
    return { ok: false, reason: `主板芯片组${mb.chipset}不支持该CPU接口` }
  }
  return { ok: true, reason: '兼容' }
}

export function checkMbMemory(mb, mem) {
  if (!mb || !mem) return { ok: true, reason: '' }
  const compat = MEMORY_COMPAT[mb.memory] || []
  if (!compat.includes(mem.type)) {
    return { ok: false, reason: `主板支持${mb.memory}，内存为${mem.type}，不兼容` }
  }
  return { ok: true, reason: '兼容' }
}

export function checkMbCase(mb, cs) {
  if (!mb || !cs) return { ok: true, reason: '' }
  const compat = FORM_COMPAT[mb.form] || []
  if (!compat.includes(cs.form)) {
    return { ok: false, reason: `主板板型${mb.form}，机箱支持${cs.form}，不兼容` }
  }
  return { ok: true, reason: '兼容' }
}

export function checkGpuCase(gpu, cs) {
  if (!gpu || !cs) return { ok: true, reason: '' }
  if (gpu.length > cs.gpuLimit) {
    return { ok: false, reason: `显卡长度${gpu.length}mm，超出机箱限制${cs.gpuLimit}mm` }
  }
  return { ok: true, reason: '兼容' }
}

// 计算推荐电源瓦数
export function calcPsu(cpu, gpu) {
  const cpuW = cpu ? cpu.tdp : 0
  const gpuW = gpu ? gpu.tdp : 0
  const total = (cpuW + gpuW) * 1.4
  return Math.ceil(total / 50) * 50
}

// 推荐电源
export function recommendPsu(watt) {
  const eligible = PSU_LIST.filter(p => p.watt >= watt)
  if (eligible.length === 0) return PSU_LIST[0]
  return eligible[Math.floor(eligible.length / 2)]
}

// 格式价格
export function formatPrice(price) {
  return price ? '¥' + price.toLocaleString() : '—'
}

// 分类定义
export const CATEGORIES = [
  { key: 'cpu', label: 'CPU', icon: '🟠', color: '#ff6b35', list: CPU_LIST },
  { key: 'gpu', label: '显卡', icon: '🟢', color: '#00c853', list: GPU_LIST },
  { key: 'motherboard', label: '主板', icon: '🔵', color: '#2979ff', list: MOTHERBOARD_LIST },
  { key: 'memory', label: '内存', icon: '🟣', color: '#aa00ff', list: MEMORY_LIST },
  { key: 'psu', label: '电源', icon: '🟡', color: '#ffc400', list: PSU_LIST },
  { key: 'case', label: '机箱', icon: '⚪', color: '#78909c', list: CASE_LIST },
]

export const CATEGORY_MAP = {}
CATEGORIES.forEach(c => { CATEGORY_MAP[c.key] = c })

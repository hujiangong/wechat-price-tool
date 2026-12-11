// detail.js
const app = getApp()

function formatQuote(quote) {
  const discountText = (quote.discounts || []).map(discount => {
    if (typeof discount === 'string') {
      return discount
    }
    return discount.amount && Number(discount.amount) > 0
      ? `${discount.name} -￥${discount.amount}`
      : discount.name
  }).join(' · ')
  return { ...quote, discountText }
}

// 示例数据的时间是相对描述，这里换算成时间戳用于筛选
function quoteTimestamp(quote) {
  const text = quote.time || ''
  const now = Date.now()
  let match = text.match(/(\d+)\s*分钟前/)
  if (match) return now - Number(match[1]) * 60 * 1000
  match = text.match(/(\d+)\s*小时前/)
  if (match) return now - Number(match[1]) * 60 * 60 * 1000
  if (text.indexOf('昨天') >= 0) return now - 24 * 60 * 60 * 1000
  match = text.match(/(\d+)\s*天前/)
  if (match) return now - Number(match[1]) * 24 * 60 * 60 * 1000
  return now
}

function formatDate(date) {
  const y = date.getFullYear()
  const m = ('0' + (date.getMonth() + 1)).slice(-2)
  const d = ('0' + date.getDate()).slice(-2)
  return `${y}-${m}-${d}`
}

Page({
  data: {
    id: '',
    product: {},
    specs: [],
    specOptions: [],
    specNames: [],
    selectedSpecIndex: 0,
    selectedSpecName: '全部规格',
    selectedPriceLabel: '产品底价',
    specLowestPrice: '--',
    lowestPrice: '--',
    lowestSpecName: '',
    quotes: [],
    filteredQuotes: [],
    timeRanges: ['全部时间', '一周内', '一月内', '三个月内', '半年内', '一年内', '自定义'],
    timeRangeIndex: 0,
    customIndex: 6,
    customDate: '',
    showCustomDate: false,
    dateYears: [],
    dateMonths: [],
    dateDays: [],
    dateValue: [0, 0, 0]
  },

  onLoad(options) {
    const id = options.id || ''
    const product = app.globalData.products.find(item => item.id === id) || {}
    const years = []
    const months = []
    const days = []
    const currentYear = new Date().getFullYear()
    for (let year = currentYear - 2; year <= currentYear; year++) {
      years.push(year)
    }
    for (let month = 1; month <= 12; month++) {
      months.push(month)
    }
    for (let day = 1; day <= 31; day++) {
      days.push(day)
    }
    const today = new Date()
    this.setData({
      id,
      product,
      dateYears: years,
      dateMonths: months,
      dateDays: days,
      dateValue: [
        years.indexOf(today.getFullYear()),
        today.getMonth(),
        today.getDate() - 1
      ]
    })
  },

  onShow() {
    this.refresh()
  },

  selectSpec(e) {
    this.setData({
      selectedSpecIndex: Number(e.currentTarget.dataset.index)
    }, () => this.refresh())
  },

  onSpecPickerChange(e) {
    this.setData({
      selectedSpecIndex: Number(e.detail.value)
    }, () => this.refresh())
  },

  onTimeRangeChange(e) {
    const index = Number(e.detail.value)
    this.setData({
      timeRangeIndex: index,
      showCustomDate: index === this.data.customIndex
    }, () => this.applyTimeFilter())
  },

  openCustomDate() {
    this.setData({ showCustomDate: true })
  },

  closeCustomDate() {
    this.setData({ showCustomDate: false })
  },

  onDateValueChange(e) {
    this.setData({ dateValue: e.detail.value })
  },

  confirmCustomDate() {
    const value = this.data.dateValue
    const year = this.data.dateYears[value[0]] || this.data.dateYears[0]
    const month = this.data.dateMonths[value[1]] || 1
    const maxDay = new Date(year, month, 0).getDate()
    const day = Math.min(this.data.dateDays[value[2]] || 1, maxDay)
    this.setData({
      customDate: formatDate(new Date(year, month - 1, day)),
      showCustomDate: false,
      timeRangeIndex: this.data.customIndex
    }, () => this.applyTimeFilter())
  },

  applyTimeFilter() {
    const index = this.data.timeRangeIndex
    const now = Date.now()
    const day = 24 * 60 * 60 * 1000
    const ranges = [0, 7, 30, 90, 180, 365]
    let filteredQuotes = this.data.quotes

    if (index > 0 && index < 6) {
      const cutoff = now - ranges[index] * day
      filteredQuotes = filteredQuotes.filter(item => quoteTimestamp(item) >= cutoff)
    } else if (index === this.data.customIndex && this.data.customDate) {
      const start = new Date(`${this.data.customDate}T00:00:00`).getTime()
      filteredQuotes = filteredQuotes.filter(item => quoteTimestamp(item) >= start)
    }

    this.setData({ filteredQuotes })
  },

  refresh() {
    const product = app.globalData.products.find(item => item.id === this.data.id) || this.data.product
    const specs = (product.specs || []).map(spec => {
      const quotes = app.globalData.quotes[spec.id] || []
      const lowestPrice = quotes.length
        ? quotes.reduce((min, quote) => Number(quote.price) < Number(min.price) ? quote : min, quotes[0]).price
        : '--'
      return {
        ...spec,
        lowestPrice,
        priceText: lowestPrice === '--' ? '暂无报价' : `￥${lowestPrice}`
      }
    })

    const allQuotes = specs.reduce((list, spec) => {
      return list.concat(app.globalData.quotes[spec.id] || [])
    }, [])
    const lowestPrice = allQuotes.length
      ? allQuotes.reduce((min, quote) => Number(quote.price) < Number(min.price) ? quote : min, allQuotes[0]).price
      : '--'
    const lowestSpec = specs.reduce((min, spec) => {
      if (spec.lowestPrice === '--') {
        return min
      }
      return !min || Number(spec.lowestPrice) < Number(min.lowestPrice) ? spec : min
    }, null)

    const specOptions = [{
      name: '全部规格',
      priceText: lowestPrice === '--' ? '暂无报价' : `￥${lowestPrice}`
    }].concat(specs)

    let selectedSpecIndex = this.data.selectedSpecIndex
    if (selectedSpecIndex >= specOptions.length) {
      selectedSpecIndex = 0
    }
    const selectedSpec = selectedSpecIndex > 0 ? specs[selectedSpecIndex - 1] : null
    const quotes = selectedSpec
      ? (app.globalData.quotes[selectedSpec.id] || []).map(formatQuote)
      : allQuotes.map(formatQuote)

    this.setData({
      product,
      specs,
      specOptions,
      specNames: specOptions.map(option => option.name),
      selectedSpecIndex,
      selectedSpecName: selectedSpec ? selectedSpec.name : '全部规格',
      selectedPriceLabel: selectedSpec ? '规格底价' : '产品底价',
      specLowestPrice: selectedSpec ? selectedSpec.lowestPrice : lowestPrice,
      lowestPrice,
      lowestSpecName: lowestSpec ? lowestSpec.name : '',
      quotes
    }, () => this.applyTimeFilter())
  },

  goPublishQuote() {
    const spec = this.data.selectedSpecIndex > 0
      ? this.data.specs[this.data.selectedSpecIndex - 1]
      : null
    const specParam = spec ? `&specId=${spec.id}` : ''
    wx.navigateTo({
      url: `/pages/publish/publish?type=quote&id=${this.data.id}${specParam}`
    })
  }
})

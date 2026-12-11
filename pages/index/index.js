// index.js
const app = getApp()

Page({
  data: {
    keyword: '',
    activeCategory: '全部',
    categories: ['全部', '手机数码', '家用电器', '数码影音', '游戏主机', '其他'],
    groups: [],
    resultCount: 0
  },

  onShow() {
    this.buildGroups()
  },

  buildGroups() {
    const keyword = this.data.keyword.trim().toLowerCase()
    const activeCategory = this.data.activeCategory

    const list = app.globalData.products
      .filter(product => {
        const matchCategory = activeCategory === '全部' || product.category === activeCategory
        const matchKeyword = !keyword || product.name.toLowerCase().includes(keyword)
        return matchCategory && matchKeyword
      })
      .map(product => {
        const specs = product.specs || []
        let lowest = null
        let lowestSpecName = ''
        let quoteCount = 0
        specs.forEach(spec => {
          const quotes = app.globalData.quotes[spec.id] || []
          quoteCount += quotes.length
          quotes.forEach(quote => {
            if (!lowest || Number(quote.price) < Number(lowest.price)) {
              lowest = quote
              lowestSpecName = spec.name
            }
          })
        })
        return {
          ...product,
          specCount: specs.length,
          quoteCount,
          lowestPrice: lowest ? lowest.price : '--',
          lowestSpecName
        }
      })

    const grouped = {}
    list.forEach(product => {
      if (!grouped[product.category]) {
        grouped[product.category] = []
      }
      grouped[product.category].push(product)
    })
    const groups = Object.keys(grouped).map(category => ({
      category,
      items: grouped[category]
    }))

    this.setData({
      groups,
      resultCount: list.length
    })
  },

  onSearchInput(e) {
    this.setData({
      keyword: e.detail.value
    }, () => this.buildGroups())
  },

  clearSearch() {
    this.setData({
      keyword: ''
    }, () => this.buildGroups())
  },

  chooseCategory(e) {
    this.setData({
      activeCategory: e.currentTarget.dataset.category
    }, () => this.buildGroups())
  },

  goDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  },

  goPublish() {
    wx.navigateTo({
      url: '/pages/publish/publish'
    })
  }
})

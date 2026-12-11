// publish.js
const app = getApp()

Page({
  data: {
    currentTab: 'product',
    categories: [],
    categoryIndex: -1,
    platforms: ['淘宝/天猫', '京东', '拼多多', '抖音'],
    platformIndex: -1,
    products: [],
    productTitles: [],
    productIndex: -1,
    productLocked: false,
    quoteProductName: '',
    suggestions: [],
    specNames: [],
    specIndex: -1,
    quoteSpecInput: '',
    discountTags: [
      { name: '百亿补贴', selected: false, amount: '' },
      { name: '平台满减券', selected: false, amount: '' },
      { name: '店铺券', selected: false, amount: '' },
      { name: '淘金币/京豆', selected: false, amount: '' },
      { name: '红包', selected: false, amount: '' },
      { name: '其他', selected: false, amount: '' }
    ],
    selectedTagIndexes: [],
    productName: '',
    specInput: '',
    description: '',
    amount: '',
    extraDiscount: ''
  },

  onLoad(options) {
    const products = app.globalData.products
    this.setData({
      categories: app.globalData.categories,
      products,
      productTitles: products.map(item => item.name)
    })

    if (options.type === 'quote') {
      this.setData({ currentTab: 'quote' })
    }
    if (options.id) {
      const productIndex = products.findIndex(item => item.id === options.id)
      if (productIndex >= 0) {
        const product = products[productIndex]
        const specs = product.specs || []
        const specIndex = options.specId
          ? specs.findIndex(item => item.id === options.specId)
          : -1
        this.setData({
          productIndex,
          productLocked: true,
          quoteProductName: product.name,
          specNames: specs.map(item => item.name),
          specIndex,
          currentTab: 'quote'
        })
      }
    }
  },

  switchTab(e) {
    this.setData({
      currentTab: e.currentTarget.dataset.tab
    })
  },

  onProductNameInput(e) {
    this.setData({ productName: e.detail.value })
  },

  onQuoteProductNameInput(e) {
    const value = e.detail.value
    const keyword = value.trim().toLowerCase()
    const suggestions = !keyword
      ? []
      : this.data.products
        .map((item, index) => ({
          ...item,
          index,
          specCount: (item.specs || []).length
        }))
        .filter(item => item.name.toLowerCase().includes(keyword))
        .slice(0, 5)
    this.setData({
      quoteProductName: value,
      suggestions,
      productIndex: -1,
      specNames: [],
      specIndex: -1,
      quoteSpecInput: ''
    })
  },

  chooseSuggestion(e) {
    const index = Number(e.currentTarget.dataset.index)
    const product = this.data.products[index]
    this.setData({
      productIndex: index,
      quoteProductName: product.name,
      specNames: (product.specs || []).map(item => item.name),
      specIndex: -1,
      suggestions: []
    })
  },

  onSpecInput(e) {
    this.setData({ specInput: e.detail.value })
  },

  onQuoteSpecInput(e) {
    this.setData({ quoteSpecInput: e.detail.value })
  },

  onDescriptionInput(e) {
    this.setData({ description: e.detail.value })
  },

  onCategoryChange(e) {
    this.setData({ categoryIndex: Number(e.detail.value) })
  },

  onSpecChange(e) {
    this.setData({ specIndex: Number(e.detail.value) })
  },

  onPlatformChange(e) {
    this.setData({ platformIndex: Number(e.detail.value) })
  },

  onAmountInput(e) {
    this.setData({ amount: e.detail.value })
  },

  onExtraInput(e) {
    this.setData({ extraDiscount: e.detail.value })
  },

  toggleTag(e) {
    const index = Number(e.currentTarget.dataset.index)
    const tags = this.data.discountTags.slice()
    tags[index].selected = !tags[index].selected
    const selectedTagIndexes = tags.reduce((indexes, item, i) => {
      if (item.selected) {
        indexes.push(i)
      }
      return indexes
    }, [])
    this.setData({
      discountTags: tags,
      selectedTagIndexes
    })
  },

  onDiscountAmountInput(e) {
    const index = Number(e.currentTarget.dataset.index)
    const tags = this.data.discountTags.slice()
    tags[index].amount = e.detail.value
    this.setData({
      discountTags: tags
    })
  },

  submitProduct() {
    const { productName, categoryIndex, categories, description, specInput } = this.data
    if (!productName.trim()) {
      wx.showToast({ title: '请填写产品名称', icon: 'none' })
      return
    }
    if (categoryIndex < 0) {
      wx.showToast({ title: '请选择商品分类', icon: 'none' })
      return
    }
    const specs = specInput.split(/[,，、\n]/).map(item => item.trim()).filter(Boolean)
    if (specs.length === 0) {
      wx.showToast({ title: '请填写产品规格', icon: 'none' })
      return
    }
    app.addProduct(productName.trim(), categories[categoryIndex], description.trim(), specs)
    wx.showToast({ title: '发布成功', icon: 'success' })
    setTimeout(() => {
      wx.navigateBack()
    }, 800)
  },

  submitQuote() {
    const { productIndex, products, specIndex, quoteProductName, quoteSpecInput, platformIndex, platforms, amount, discountTags, extraDiscount } = this.data

    let specId
    if (productIndex >= 0) {
      if (specIndex < 0) {
        wx.showToast({ title: '请选择产品规格', icon: 'none' })
        return
      }
      specId = products[productIndex].specs[specIndex].id
    } else {
      const name = quoteProductName.trim()
      if (!name) {
        wx.showToast({ title: '请填写商品名称', icon: 'none' })
        return
      }
      const newId = app.addProduct(name, '其他', '', [quoteSpecInput.trim() || '标准规格'])
      specId = `${newId}-0`
    }

    if (platformIndex < 0) {
      wx.showToast({ title: '请选择购买平台', icon: 'none' })
      return
    }
    if (!amount || Number(amount) <= 0) {
      wx.showToast({ title: '请填写实际支付金额', icon: 'none' })
      return
    }

    const selectedDiscounts = discountTags.filter(item => item.selected)
    for (const item of selectedDiscounts) {
      if (!item.amount || Number(item.amount) <= 0) {
        wx.showToast({ title: `请填写${item.name}的金额`, icon: 'none' })
        return
      }
    }

    const discounts = selectedDiscounts.map(item => ({
      name: item.name,
      amount: String(Number(item.amount))
    }))
    if (extraDiscount.trim()) {
      discounts.push({ name: extraDiscount.trim(), amount: '' })
    }

    app.addQuote(specId, {
      id: String(Date.now()),
      platform: platforms[platformIndex],
      price: amount,
      discounts,
      time: '刚刚'
    })

    wx.showToast({ title: '报价成功', icon: 'success' })
    setTimeout(() => {
      wx.navigateBack()
    }, 800)
  }
})

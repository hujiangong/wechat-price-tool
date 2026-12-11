// app.js
App({
  globalData: {
    categories: ['手机数码', '家用电器', '数码影音', '游戏主机', '其他'],
    products: [
      {
        id: '1',
        name: 'iPhone 16 Pro',
        category: '手机数码',
        detail: '近期热门机型，欢迎大家晒出真实成交价。',
        user: '匿名网友',
        time: '2小时前',
        specs: [
          { id: '1-1', name: '256G 国行 原色钛金属' },
          { id: '1-2', name: '512G 国行 原色钛金属' },
          { id: '1-3', name: '1TB 国行 原色钛金属' }
        ]
      },
      {
        id: '2',
        name: '小米 15 Ultra',
        category: '手机数码',
        detail: '影像旗舰，想对比一下各渠道到手价。',
        user: '匿名网友',
        time: '昨天',
        specs: [
          { id: '2-1', name: '16GB+512GB 白色' },
          { id: '2-2', name: '12GB+256GB 黑色' }
        ]
      },
      {
        id: '3',
        name: '美的 空调挂机',
        category: '家用电器',
        detail: '卧室用，含安装的价格多少算合适？',
        user: '匿名网友',
        time: '昨天',
        specs: [
          { id: '3-1', name: '1.5匹 新一级能效 大1.5P' },
          { id: '3-2', name: '1匹 新一级能效 大1P' }
        ]
      },
      {
        id: '4',
        name: '戴森吸尘器 V12 Detect Slim',
        category: '家用电器',
        detail: '家里有宠物，求近期真实成交价。',
        user: '匿名网友',
        time: '2天前',
        specs: [
          { id: '4-1', name: '轻量版 旗舰套装' },
          { id: '4-2', name: '轻量版 标准套装' }
        ]
      },
      {
        id: '5',
        name: '索尼 WH-1000XM5',
        category: '数码影音',
        detail: '通勤降噪耳机，求各平台优惠组合。',
        user: '匿名网友',
        time: '昨天',
        specs: [
          { id: '5-1', name: '铂金银 国行' },
          { id: '5-2', name: '黑色 国行' }
        ]
      },
      {
        id: '6',
        name: '任天堂 Switch 2',
        category: '游戏主机',
        detail: '想看看大家是哪家平台买的。',
        user: '匿名网友',
        time: '3天前',
        specs: [
          { id: '6-1', name: '国行 单机标准版' },
          { id: '6-2', name: '港版 单机标准版' }
        ]
      }
    ],
    quotes: {
      '1-1': [
        { id: 'q101', platform: '京东', price: '6999', discounts: [{ name: '百亿补贴', amount: '300' }, { name: '平台满减券', amount: '100' }, { name: '红包', amount: '20' }], time: '1小时前' },
        { id: 'q102', platform: '淘宝/天猫', price: '7099', discounts: [{ name: '平台满减券', amount: '200' }, { name: '店铺券', amount: '50' }], time: '1小时前' },
        { id: 'q103', platform: '拼多多', price: '6899', discounts: [{ name: '百亿补贴', amount: '500' }], time: '45分钟前' }
      ],
      '1-2': [
        { id: 'q111', platform: '京东', price: '8499', discounts: [{ name: '百亿补贴', amount: '400' }, { name: '平台满减券', amount: '150' }], time: '昨天' },
        { id: 'q112', platform: '拼多多', price: '8399', discounts: [{ name: '百亿补贴', amount: '550' }], time: '昨天' }
      ],
      '1-3': [
        { id: 'q121', platform: '淘宝/天猫', price: '9999', discounts: [{ name: '平台满减券', amount: '300' }, { name: '店铺券', amount: '100' }], time: '2天前' }
      ],
      '2-1': [
        { id: 'q201', platform: '京东', price: '5499', discounts: [{ name: '平台满减券', amount: '300' }, { name: '红包', amount: '30' }], time: '昨天' },
        { id: 'q202', platform: '淘宝/天猫', price: '5399', discounts: [{ name: '平台满减券', amount: '400' }], time: '昨天' }
      ],
      '2-2': [
        { id: 'q211', platform: '拼多多', price: '4699', discounts: [{ name: '百亿补贴', amount: '400' }], time: '2天前' },
        { id: 'q212', platform: '京东', price: '4799', discounts: [{ name: '平台满减券', amount: '200' }], time: '2天前' }
      ],
      '3-1': [
        { id: 'q301', platform: '京东', price: '2199', discounts: [{ name: '平台满减券', amount: '200' }, { name: '淘金币/京豆', amount: '50' }], time: '昨天' },
        { id: 'q302', platform: '拼多多', price: '2099', discounts: [{ name: '百亿补贴', amount: '300' }], time: '22小时前' }
      ],
      '3-2': [
        { id: 'q311', platform: '淘宝/天猫', price: '1699', discounts: [{ name: '平台满减券', amount: '200' }], time: '2天前' }
      ],
      '4-1': [
        { id: 'q401', platform: '京东', price: '2699', discounts: [{ name: '平台满减券', amount: '200' }, { name: '红包', amount: '30' }], time: '2天前' },
        { id: 'q402', platform: '淘宝/天猫', price: '2599', discounts: [{ name: '平台满减券', amount: '250' }, { name: '淘金币/京豆', amount: '40' }], time: '2天前' }
      ],
      '4-2': [
        { id: 'q411', platform: '拼多多', price: '2299', discounts: [{ name: '百亿补贴', amount: '300' }], time: '3天前' }
      ],
      '5-1': [
        { id: 'q501', platform: '拼多多', price: '1799', discounts: [{ name: '百亿补贴', amount: '200' }, { name: '红包', amount: '20' }], time: '昨天' },
        { id: 'q502', platform: '抖音', price: '1849', discounts: [{ name: '平台满减券', amount: '100' }, { name: '店铺券', amount: '50' }], time: '昨天' }
      ],
      '5-2': [
        { id: 'q511', platform: '京东', price: '1899', discounts: [{ name: '平台满减券', amount: '150' }, { name: '淘金币/京豆', amount: '30' }], time: '2天前' }
      ],
      '6-1': [
        { id: 'q601', platform: '淘宝/天猫', price: '3299', discounts: [{ name: '平台满减券', amount: '300' }, { name: '红包', amount: '50' }], time: '3天前' },
        { id: 'q602', platform: '拼多多', price: '3199', discounts: [{ name: '百亿补贴', amount: '400' }], time: '2天前' }
      ],
      '6-2': [
        { id: 'q611', platform: '京东', price: '3499', discounts: [{ name: '平台满减券', amount: '200' }], time: '3天前' }
      ]
    }
  },

  addProduct(name, category, detail, specNames) {
    const id = String(Date.now())
    const specs = specNames.map((specName, index) => ({
      id: `${id}-${index}`,
      name: specName
    }))
    this.globalData.products.unshift({
      id,
      name,
      category,
      detail: detail || '暂无补充说明。',
      user: '匿名网友',
      time: '刚刚',
      specs
    })
    specs.forEach(spec => {
      this.globalData.quotes[spec.id] = []
    })
    return id
  },

  addQuote(specId, quote) {
    const quotes = this.globalData.quotes[specId] || []
    quotes.unshift(quote)
    this.globalData.quotes[specId] = quotes
  }
})

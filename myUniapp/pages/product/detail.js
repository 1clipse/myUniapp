const productsData = require('../../data/products.js');
const util = require('../../utils/util.js');
const config = require('../../data/config.js');

Page({
  data: {
    product: null,
    currentImageIndex: 0
  },

  onLoad: function (options) {
    const productId = parseInt(options.id);
    this.loadData(productId);
  },

  /**
   * 加载数据
   */
  loadData: function (productId) {
    const cdnBasePath = config.cdnBasePath;
    let product = productsData.products.find(item => item.id === productId);
    if (product) {
      // 转换 parameters 对象为数组，方便循环显示
      product = { ...product };
      
      // 处理产品主图
      product.image = util.getImageUrl(product.image, cdnBasePath);
      
      // 处理产品轮播图
      if (product.images && Array.isArray(product.images)) {
        product.images = product.images.map(img => util.getImageUrl(img, cdnBasePath));
      }
      
      if (product.parameters && typeof product.parameters === 'object') {
        product.parametersArray = [];
        for (const key in product.parameters) {
          product.parametersArray.push({
            name: key,
            value: product.parameters[key]
          });
        }
      }
      
      this.setData({
        product: product
      });
      wx.setNavigationBarTitle({
        title: product.name
      });
    }
  },

  /**
   * 切换图片
   */
  onImageChange: function (e) {
    this.setData({
      currentImageIndex: e.detail.current
    });
  },

  /**
   * 点击缩略图
   */
  onThumbnailTap: function (e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      currentImageIndex: index
    });
  },

  /**
   * 一键拨号
   */
  makePhoneCall: function () {
    util.makePhoneCall(config.customerService.phone);
  },

  /**
   * 在线咨询
   */
  onConsult: function () {
    wx.navigateTo({
      url: '/pages/form/lead'
    });
  },

  /**
   * 分享给好友
   */
  onShareAppMessage: function () {
    const title = this.data.product ? this.data.product.name : '产品详情';
    return util.shareApp({
      title: title,
      path: '/pages/product/detail?id=' + (this.data.product ? this.data.product.id : '')
    });
  }
})

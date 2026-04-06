const config = require('../../data/config.js');
const productsData = require('../../data/products.js');
const casesData = require('../../data/cases.js');
const util = require('../../utils/util.js');

Page({
  data: {
    enterprise: {},
    banners: [],
    quickAccess: config.quickAccess,
    categories: [],
    recommendProducts: [],
    recentCases: []
  },

  onLoad: function () {
    this.loadData();
  },

  /**
   * 加载数据
   */
  loadData: function () {
    const cdnBasePath = config.cdnBasePath;
    
    // 处理企业信息图片
    const enterprise = { ...config.enterprise };
    if (enterprise.logo) {
      enterprise.logo = util.getImageUrl(enterprise.logo, cdnBasePath);
    }
    
    // 处理轮播图
    const banners = config.banners.map(banner => ({
      ...banner,
      image: util.getImageUrl(banner.image, cdnBasePath)
    }));
    
    // 获取一级分类
    const categories = productsData.categories.filter(item => item.parentId === 0);
    
    // 获取推荐产品（前 4 个）
    const recommendProducts = productsData.products.slice(0, 4).map(product => ({
      ...product,
      image: util.getImageUrl(product.image, cdnBasePath)
    }));
    
    // 获取最新案例（前 3 个）
    const recentCases = casesData.cases.slice(0, 3).map(caseItem => ({
      ...caseItem,
      image: util.getImageUrl(caseItem.image, cdnBasePath)
    }));
    
    this.setData({
      enterprise: enterprise,
      banners: banners,
      categories: categories,
      recommendProducts: recommendProducts,
      recentCases: recentCases
    });
  },

  /**
   * 页面跳转
   */
  navigateTo: function (e) {
    const link = e.currentTarget.dataset.link;
    if (link) {
      // TabBar 页面列表
      const tabBarPages = [
        '/pages/index/index',
        '/pages/product/list',
        '/pages/case/list',
        '/pages/about/about'
      ];
      
      // 判断是否是 TabBar 页面
      if (tabBarPages.includes(link)) {
        wx.switchTab({
          url: link
        });
      } else {
        wx.navigateTo({
          url: link
        });
      }
    }
  },

  /**
   * 跳转到分类
   */
  goCategory: function (e) {
    console.log('点击了分类', e);
    const categoryId = e.currentTarget.dataset.id;
    console.log('分类ID:', categoryId);
    
    wx.showToast({
      title: '正在跳转...',
      icon: 'loading',
      duration: 500
    });
    
    setTimeout(() => {
      // TabBar 页面需要用 switchTab
      wx.switchTab({
        url: '/pages/product/list',
        success: function() {
          console.log('跳转成功');
          // 保存分类ID到全局变量
          getApp().globalData = getApp().globalData || {};
          getApp().globalData.pendingCategoryId = categoryId;
        },
        fail: function(err) {
          console.error('跳转失败', err);
          wx.showToast({
            title: '跳转失败',
            icon: 'none'
          });
        }
      });
    }, 500);
  },

  /**
   * 跳转到产品详情
   */
  goProductDetail: function (e) {
    const productId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/product/detail?id=${productId}`
    });
  },

  /**
   * 跳转到案例详情
   */
  goCaseDetail: function (e) {
    const caseId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/case/detail?id=${caseId}`
    });
  },

  /**
   * 一键拨号
   */
  makePhoneCall: function () {
    util.makePhoneCall(config.customerService.phone);
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh: function () {
    this.loadData();
    wx.stopPullDownRefresh();
  },

  /**
   * 分享给好友
   */
  onShareAppMessage: function () {
    return util.shareApp({
      title: config.enterprise.name,
      path: '/pages/index/index'
    });
  }
})

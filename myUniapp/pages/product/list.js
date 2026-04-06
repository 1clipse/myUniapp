const config = require('../../data/config.js');
const productsData = require('../../data/products.js');
const util = require('../../utils/util.js');

Page({
  data: {
    categories: [],
    allProducts: [],
    filteredProducts: [],
    currentCategory: 0,
    searchKeyword: '',
    scrollTop: 0
  },

  onLoad: function (options) {
    this.loadData();
    
    // 如果有传入分类 ID，自动选中该分类
    if (options.categoryId) {
      const categoryId = parseInt(options.categoryId);
      this.setData({
        currentCategory: categoryId
      });
      this.filterProducts();
    }
  },

  /**
   * 页面显示时
   */
  onShow: function () {
    // 检查是否有待处理的分类ID
    const app = getApp();
    if (app.globalData && app.globalData.pendingCategoryId) {
      const categoryId = app.globalData.pendingCategoryId;
      console.log('检测到待处理的分类ID:', categoryId);
      
      this.setData({
        currentCategory: categoryId
      });
      this.filterProducts();
      
      // 清除待处理的分类ID
      app.globalData.pendingCategoryId = null;
    }
  },

  /**
   * 加载数据
   */
  loadData: function () {
    const cdnBasePath = config.cdnBasePath;
    
    // 获取所有一级分类
    const categories = productsData.categories.filter(item => item.parentId === 0);
    
    // 获取所有产品，并处理图片路径
    const allProducts = productsData.products.map(product => ({
      ...product,
      image: util.getImageUrl(product.image, cdnBasePath)
    }));
    
    this.setData({
      categories: categories,
      allProducts: allProducts,
      filteredProducts: allProducts
    });
  },

  /**
   * 获取某个分类下的所有子分类ID（包括自身）
   */
  getCategoryIds: function (categoryId) {
    if (categoryId === 0) return [];
    
    let ids = [categoryId];
    
    // 查找所有子分类
    const children = productsData.categories.filter(item => item.parentId === categoryId);
    children.forEach(child => {
      ids.push(child.id);
      // 递归查找孙分类（如果有）
      const grandChildren = productsData.categories.filter(item => item.parentId === child.id);
      grandChildren.forEach(gc => ids.push(gc.id));
    });
    
    return ids;
  },

  /**
   * 选择分类
   */
  selectCategory: function (e) {
    const categoryId = parseInt(e.currentTarget.dataset.id);
    this.setData({
      currentCategory: categoryId
    });
    
    this.filterProducts();
  },

  /**
   * 搜索输入
   */
  onSearchInput: function (e) {
    this.setData({
      searchKeyword: e.detail.value.trim()
    });
  },

  /**
   * 执行搜索
   */
  doSearch: function () {
    this.filterProducts();
  },

  /**
   * 筛选产品
   */
  filterProducts: function () {
    let products = this.data.allProducts;
    
    // 按分类筛选
    if (this.data.currentCategory !== 0) {
      const categoryIds = this.getCategoryIds(this.data.currentCategory);
      products = products.filter(item => categoryIds.includes(item.categoryId));
    }
    
    // 按关键词搜索
    if (this.data.searchKeyword) {
      const keyword = this.data.searchKeyword.toLowerCase();
      products = products.filter(item => {
        return item.name.toLowerCase().includes(keyword) ||
               item.shortDesc.toLowerCase().includes(keyword);
      });
    }
    
    this.setData({
      filteredProducts: products
    });
  },

  /**
   * 跳转到详情页
   */
  goDetail: function (e) {
    const productId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/product/detail?id=${productId}`
    });
  },

  /**
   * 页面滚动
   */
  onPageScroll: function (e) {
    this.setData({
      scrollTop: e.scrollTop
    });
  },

  /**
   * 返回顶部
   */
  backToTop: function () {
    wx.pageScrollTo({
      scrollTop: 0,
      duration: 300
    });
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
      title: '产品中心 - 某某科技有限公司',
      path: '/pages/product/list'
    });
  }
})

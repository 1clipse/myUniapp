const config = require('../../data/config.js');
const casesData = require('../../data/cases.js');
const util = require('../../utils/util.js');

Page({
  data: {
    cases: [],
    scrollTop: 0
  },

  onLoad: function () {
    this.loadData();
  },

  /**
   * 加载数据
   */
  loadData: function () {
    const cdnBasePath = config.cdnBasePath;
    
    // 处理案例图片
    const cases = casesData.cases.map(caseItem => ({
      ...caseItem,
      image: util.getImageUrl(caseItem.image, cdnBasePath)
    }));
    
    this.setData({
      cases: cases
    });
  },

  /**
   * 跳转到详情页
   */
  goDetail: function (e) {
    const caseId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/case/detail?id=${caseId}`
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
      title: '成功案例 - 某某科技有限公司',
      path: '/pages/case/list'
    });
  }
})

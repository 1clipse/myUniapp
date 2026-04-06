const config = require('../../data/config.js');
const newsData = require('../../data/news.js');
const util = require('../../utils/util.js');

Page({
  data: {
    news: [],
    scrollTop: 0
  },

  onLoad: function () {
    this.loadData();
  },

  loadData: function () {
    const cdnBasePath = config.cdnBasePath;
    
    // 处理新闻图片
    const news = newsData.news.map(newsItem => ({
      ...newsItem,
      image: util.getImageUrl(newsItem.image, cdnBasePath)
    }));
    
    this.setData({
      news: news
    });
  },

  goDetail: function (e) {
    const newsId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/news/detail?id=${newsId}`
    });
  },

  onPageScroll: function (e) {
    this.setData({
      scrollTop: e.scrollTop
    });
  },

  backToTop: function () {
    wx.pageScrollTo({
      scrollTop: 0,
      duration: 300
    });
  },

  onPullDownRefresh: function () {
    this.loadData();
    wx.stopPullDownRefresh();
  },

  onShareAppMessage: function () {
    return util.shareApp({
      title: '新闻资讯 - 某某科技有限公司',
      path: '/pages/news/list'
    });
  }
})

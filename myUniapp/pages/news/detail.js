const config = require('../../data/config.js');
const newsData = require('../../data/news.js');
const util = require('../../utils/util.js');

Page({
  data: {
    newsInfo: null
  },

  onLoad: function (options) {
    const newsId = parseInt(options.id);
    this.loadData(newsId);
  },

  loadData: function (newsId) {
    const cdnBasePath = config.cdnBasePath;
    let newsInfo = newsData.news.find(item => item.id === newsId);
    if (newsInfo) {
      newsInfo = { ...newsInfo };
      
      // 处理新闻图片
      newsInfo.image = util.getImageUrl(newsInfo.image, cdnBasePath);
      
      this.setData({
        newsInfo: newsInfo
      });
      wx.setNavigationBarTitle({
        title: newsInfo.title
      });
    }
  },

  onShareAppMessage: function () {
    const title = this.data.newsInfo ? this.data.newsInfo.title : '新闻资讯';
    return util.shareApp({
      title: title,
      path: '/pages/news/detail?id=' + (this.data.newsInfo ? this.data.newsInfo.id : '')
    });
  }
})

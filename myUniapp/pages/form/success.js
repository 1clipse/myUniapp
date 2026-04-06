const config = require('../../data/config.js');
const util = require('../../utils/util.js');

Page({
  data: {},

  onLoad: function () {
    wx.setNavigationBarTitle({
      title: '提交成功'
    });
  },

  /**
   * 返回首页
   */
  goHome: function () {
    wx.switchTab({
      url: '/pages/index/index'
    });
  },

  /**
   * 继续留言
   */
  goBack: function () {
    wx.navigateBack();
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

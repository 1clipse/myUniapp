const config = require('../../data/config.js');
const util = require('../../utils/util.js');

Page({
  data: {
    enterprise: config.enterprise,
    customerService: config.customerService
  },

  onLoad: function () {
    wx.setNavigationBarTitle({
      title: '联系我们'
    });
  },

  /**
   * 一键拨号
   */
  makePhoneCall: function () {
    util.makePhoneCall(config.customerService.phone);
  },

  /**
   * 跳转到留言页
   */
  goToForm: function () {
    wx.navigateTo({
      url: '/pages/form/lead'
    });
  },

  /**
   * 打开地图导航
   */
  openMap: function () {
    wx.openLocation({
      latitude: 34.3296,
      longitude: 108.7175,
      name: config.enterprise.name,
      address: config.enterprise.address,
      scale: 18
    });
  },

  /**
   * 分享给好友
   */
  onShareAppMessage: function () {
    return util.shareApp({
      title: '联系我们 - ' + config.enterprise.name,
      path: '/pages/contact/contact'
    });
  }
})

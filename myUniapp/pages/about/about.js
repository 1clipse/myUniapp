const config = require('../../data/config.js');
const util = require('../../utils/util.js');

Page({
  data: {
    enterprise: {},
    timeline: config.timeline,
    certificates: [],
    team: [],
    culture: config.culture
  },

  onLoad: function () {
    this.loadData();
    wx.setNavigationBarTitle({
      title: '关于我们'
    });
  },

  loadData: function () {
    const cdnBasePath = config.cdnBasePath;
    
    // 处理企业信息图片
    const enterprise = { ...config.enterprise };
    enterprise.logo = util.getImageUrl(enterprise.logo, cdnBasePath);
    
    // 处理证书图片
    const certificates = config.certificates.map(cert => ({
      ...cert,
      image: util.getImageUrl(cert.image, cdnBasePath)
    }));
    
    // 处理团队图片
    const team = config.team.map(member => ({
      ...member,
      image: util.getImageUrl(member.image, cdnBasePath)
    }));
    
    this.setData({
      enterprise: enterprise,
      certificates: certificates,
      team: team
    });
  },

  /**
   * 查看证书
   */
  previewCertificate: function (e) {
    const url = e.currentTarget.dataset.url;
    wx.previewImage({
      urls: [url],
      current: url
    });
  },

  /**
   * 一键拨号
   */
  makePhoneCall: function () {
    util.makePhoneCall(config.customerService.phone);
  },

  /**
   * 分享给好友
   */
  onShareAppMessage: function () {
    return util.shareApp({
      title: '关于我们 - ' + config.enterprise.name,
      path: '/pages/about/about'
    });
  }
})

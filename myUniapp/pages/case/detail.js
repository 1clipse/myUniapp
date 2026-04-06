const config = require('../../data/config.js');
const casesData = require('../../data/cases.js');
const util = require('../../utils/util.js');

Page({
  data: {
    caseInfo: null
  },

  onLoad: function (options) {
    const caseId = parseInt(options.id);
    this.loadData(caseId);
  },

  /**
   * 加载数据
   */
  loadData: function (caseId) {
    const cdnBasePath = config.cdnBasePath;
    let caseInfo = casesData.cases.find(item => item.id === caseId);
    if (caseInfo) {
      caseInfo = { ...caseInfo };
      
      // 处理案例封面图
      caseInfo.image = util.getImageUrl(caseInfo.image, cdnBasePath);
      
      // 处理案例详情图片
      if (caseInfo.images && Array.isArray(caseInfo.images)) {
        caseInfo.images = caseInfo.images.map(img => util.getImageUrl(img, cdnBasePath));
      }
      
      this.setData({
        caseInfo: caseInfo
      });
      wx.setNavigationBarTitle({
        title: caseInfo.title
      });
    }
  },

  /**
   * 分享给好友
   */
  onShareAppMessage: function () {
    const title = this.data.caseInfo ? this.data.caseInfo.title : '成功案例';
    return util.shareApp({
      title: title,
      path: '/pages/case/detail?id=' + (this.data.caseInfo ? this.data.caseInfo.id : '')
    });
  }
})

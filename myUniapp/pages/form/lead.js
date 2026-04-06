const config = require('../../data/config.js');
const util = require('../../utils/util.js');

Page({
  data: {
    formData: {
      name: '',
      phone: '',
      email: '',
      company: '',
      content: ''
    }
  },

  onLoad: function () {
    wx.setNavigationBarTitle({
      title: '在线留言'
    });
  },

  /**
   * 输入框变化
   */
  onInputChange: function (e) {
    const field = e.currentTarget.dataset.field;
    const value = e.detail.value;
    this.setData({
      [`formData.${field}`]: value
    });
  },

  /**
   * 提交表单
   */
  submitForm: function () {
    const { name, phone } = this.data.formData;

    if (!name || !phone) {
      wx.showToast({
        title: '请填写必填项',
        icon: 'none'
      });
      return;
    }

    wx.showLoading({
      title: '提交中...'
    });

    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({
        title: '提交成功！',
        icon: 'success'
      });

      setTimeout(() => {
        wx.navigateTo({
          url: '/pages/form/success'
        });
      }, 1500);
    }, 1000);
  },

  /**
   * 分享给好友
   */
  onShareAppMessage: function () {
    return util.shareApp({
      title: '在线留言 - ' + config.enterprise.name,
      path: '/pages/form/lead'
    });
  }
})

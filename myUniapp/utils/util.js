function formatTime(date) {
  var year = date.getFullYear()
  var month = date.getMonth() + 1
  var day = date.getDate()
  var hour = date.getHours()
  var minute = date.getMinutes()
  var second = date.getSeconds()
  return [year, month, day].map(formatNumber).join('/') + ' ' + [hour, minute, second].map(formatNumber).join(':')
}

function formatNumber(n) {
  n = n.toString()
  return n[1] ? n : '0' + n
}

function makePhoneCall(phoneNumber) {
  if (!phoneNumber) {
    wx.showToast({
      title: '电话号码不能为空',
      icon: 'none'
    });
    return;
  }
  wx.makePhoneCall({
    phoneNumber: phoneNumber,
    success: function() {
      console.log('拨号成功');
    },
    fail: function() {
      wx.showToast({
        title: '拨号失败',
        icon: 'none'
      });
    }
  });
}

function shareApp(options) {
  return {
    title: options.title || '分享',
    path: options.path || '/pages/index/index',
    imageUrl: options.imageUrl || ''
  };
}

function getImageUrl(path, cdnBasePath) {
  if (!path) return '';
  
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  
  if (cdnBasePath) {
    const isLocalIcon = path.includes('/images/icons/') || 
                        path.includes('/images/tabbar/') || 
                        path.includes('/images/category/') || 
                        path.includes('/images/logo.png');
    
    if (isLocalIcon) {
      return path;
    }
    
    const fileName = path.replace('/images/', '');
    return cdnBasePath + '/' + fileName;
  }
  
  return path;
}

module.exports = {
  formatTime: formatTime,
  makePhoneCall: makePhoneCall,
  shareApp: shareApp,
  getImageUrl: getImageUrl
}

/**
 * 企业配置数据
 * 可在此修改企业信息，无需改动代码
 */
module.exports = {
  // CDN 基础路径（上传图片后替换为您的实际 CDN 地址）
  cdnBasePath: 'http://td2bux3yg.hd-bkt.clouddn.com',
  
  // 企业基本信息
  enterprise: {
    name: '金子科技有限公司',
    slogan: '专注行业解决方案，助力企业数字化转型',
    description: '金子的科技有限公司成立于 2002 年，好吧其实是我出生于2002年~',
    logo: '/images/cb164a529d7fec44630d784c16649d0d.jpg',
    primaryColor: '#1890ff',
    secondaryColor: '#36cfc9',
    phone: '400-123-4567',
    email: '1905232201@qq.com',
    address: '陕西省咸阳市',
    website: 'www.baidu.com',
    businessLicense: '1234567890'
  },

  // 客服信息
  customerService: {
    phone: '13669102551',
    workingHours: '工作日 9:00-18:00',
    responseTime: '1 小时内',
    qq: '1905232201@qq.com',
    wechat: 'enterprise_service'
  },

  // 轮播图配置
  banners: [

    {
      id: 2,
      image: '/images/banner2.jpg',
      title: '行业领先的解决方案',
      link: ''
    },
    {
      id: 3,
      image: '/images/banner3.jpg',
      title: '服务超过 1000+ 企业客户',
      link: ''
    }
  ],

  // 快速入口图标
  quickAccess: [
    {
      id: 1,
      name: '产品中心',
      icon: '/images/icons/棒球.png',
      link: '/pages/product/list'
    },
    {
      id: 2,
      name: '成功案例',
      icon: '/images/icons/力量球.png',
      link: '/pages/case/list'
    },
    {
      id: 3,
      name: '新闻资讯',
      icon: '/images/icons/沙袋.png',
      link: '/pages/news/list'
    },
    {
      id: 4,
      name: '关于我们',
      icon: '/images/icons/橄榄球.png',
      link: '/pages/about/about'
    },
    {
      id: 5,
      name: '联系我们',
      icon: '/images/icons/动感单车.jpg',
      link: '/pages/contact/contact'
    }
  ],

  // 发展历程
  timeline: [
    {
      year: '2002',
      title: '公司成立',
      description: '金子的科技有限公司在北京成立，专注于企业软件开发'
    },
    {
      year: '2014',
      title: '业务拓展',
      description: '在上海、广州设立分公司，服务网络覆盖全国'
    },
    {
      year: '2018',
      title: '战略升级',
      description: '推出云计算解决方案，服务超过 500 家企业客户'
    },
    {
      year: '2022',
      title: '行业领先',
      description: '荣获国家高新技术企业认证，客户突破 1000 家'
    },
    {
      year: '2026',
      title: '上面你看到的都是我编的',
      description: '费心思你看到这里了，我给你看个烟花吧🎇'
    }
  ],

  // 资质证书
  certificates: [
    {
      id: 1,
      name: '高新技术企业证书',
      image: '/images/企业证书.png'
    },
    {
      id: 2,
      name: 'ISO9001 质量管理体系认证',
      image: '/images/质量管理.webp'
    },
    {
      id: 3,
      name: '软件企业认定证书',
      image: '/images/软件企业认证.png'
    },
    {
      id: 4,
      name: 'AAA 级信用企业',
      image: '/images/AAA.webp'
    },
    {
      id: 5,
      name: '这是我自己创建的个人主页~',
      image: '/images/个人主页.png'
    }
  ],

  // 核心团队
  team: [
    {
      id: 1,
      name: '李白',
      position: '创始人 & CEO',
      image: '/images/李白.jfif',
      description: '盛唐诗坛「流量一哥」 AKA 诗仙（官方认证・贺知章盖章）'
    },
    {
      id: 2,
      name: '苏轼',
      position: 'CTO',
      image: '/images/苏轼.webp',
      description: '宋代文坛「全能六边形战士」AKA 三苏集团顶流担当'
    },
    {
      id: 3,
      name: '王阳明',
      position: '产品总监',
      image: '/images/王阳明.webp',
      description: '明代心学「开山鼻祖」 AKA 心学天花板（儒家最后一位圣人）'
    }
  ],

  // 企业文化
  culture: {
    vision: '上一休六',
    mission: '班要好好上，饭要好好吃',
    values: '健康第一健康第一健康第一'
  }
}

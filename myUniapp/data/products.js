/**
 * 产品数据配置
 * 可在此添加、修改产品信息
 */
module.exports = {
  // 产品分类
  categories: [
    {
      id: 1,
      name: '硬件产品',
      parentId: 0,
      icon: '/images/圣诞冰淇淋.png'
    },
    {
      id: 2,
      name: '软件服务',
      parentId: 0,
      icon: '/images/圣诞礼盒.png'
    },
    {
      id: 3,
      name: '解决方案',
      parentId: 0,
      icon: '/images/圣诞晚餐.png'
    },
    // 二级分类
    {
      id: 11,
      name: '智能设备',
      parentId: 1
    },
    {
      id: 12,
      name: '服务器',
      parentId: 1
    },
    {
      id: 21,
      name: '企业管理软件',
      parentId: 2
    },
    {
      id: 22,
      name: '云服务',
      parentId: 2
    },
    {
      id: 31,
      name: '数字化转型方案',
      parentId: 3
    },
    {
      id: 32,
      name: '智能制造方案',
      parentId: 3
    }
  ],

  // 产品列表
  products: [
    {
      id: 1,
      categoryId: 11,
      name: '智能网关设备 X1',
      price: '￥1880',
      image: '/images/智能网关.png',
      images: ['/images/product1-1.jpg', '/images/product1-2.jpg', '/images/product1-3.jpg'],
      shortDesc: '高性能工业级智能网关，支持多协议转换',
      description: '智能网关 X1 是我司自主研发的工业级智能网关设备，支持多种工业协议转换，广泛应用于智能制造、物联网等领域。',
      advantages: [
        '支持 10+ 种工业协议',
        '毫秒级数据处理速度',
        '工业级防护设计',
        '远程运维管理',
        '世界级的现象级产品！'
      ],
      parameters: {
        '处理器': 'ARM Cortex-A7 双核',
        '内存': '512MB DDR3',
        '存储': '4GB eMMC',
        '网络': '双网口 + WiFi + 4G',
        '工作温度': '-40℃~75℃',
        '防护等级': 'IP30'
      },
      scenarios: [
        {
          title: '智能制造',
          description: '工厂设备数据采集与监控'
        },
        {
          title: '智慧能源',
          description: '能源设备远程监测与管理'
        }
      ]
    },
    {
      id: 2,
      categoryId: 11,
      name: '工业传感器 S200',
      price: '￥1,280',
      image: '/images/工业传感器.jpg',
      images: ['/images/product2-1.jpg', '/images/product2-2.jpg'],
      shortDesc: '高精度工业级传感器，适用于多种场景',
      description: 'S200 系列工业传感器采用先进传感技术，具有高精度、高稳定性特点，适用于温度、湿度、压力等多种参数监测。',
      advantages: [
        '精度高达 0.1%',
        '长期稳定性好',
        '安装简便',
        '支持无线传输'
      ],
      parameters: {
        '测量范围': '-50℃~200℃',
        '精度': '±0.1%',
        '响应时间': '<1s',
        '输出信号': '4-20mA/RS485',
        '供电': '24V DC',
        '防护等级': 'IP65'
      },
      scenarios: [
        {
          title: '环境监测',
          description: '温湿度、空气质量监测'
        },
        {
          title: '工业控制',
          description: '生产过程参数监控'
        }
      ]
    },
    {
      id: 3,
      categoryId: 21,
      name: '企业资源管理系统 ERP',
      price: '￥3,280',
      image: '/images/erp管理系统.png',
      images: ['/images/product3-1.jpg', '/images/product3-2.jpg', '/images/product3-3.jpg'],
      shortDesc: '一站式企业管理解决方案',
      description: 'ERP 系统整合企业财务、采购、销售、库存、生产等核心业务流程，实现数据共享和业务协同，提升企业管理效率。',
      advantages: [
        '模块化设计，灵活配置',
        '实时数据分析',
        '移动办公支持',
        '云端部署'
      ],
      parameters: {
        '部署方式': '云端/本地',
        '用户数': '不限',
        '数据库': 'MySQL/PostgreSQL',
        '支持终端': 'PC/Web/APP',
        '语言': '中文/英文'
      },
      scenarios: [
        {
          title: '制造业',
          description: '生产计划与执行管理'
        },
        {
          title: '贸易业',
          description: '进销存与财务管理'
        }
      ]
    },
    {
      id: 4,
      categoryId: 22,
      name: '云计算服务平台',
      price: '￥9,900/年',
      image: '/images/云计算.webp',
      images: ['/images/product4-1.jpg', '/images/product4-2.jpg'],
      shortDesc: '安全可靠的云服务平台',
      description: '提供弹性计算、存储、数据库、安全等全方位云服务，支持按需付费，帮助企业降低 IT 成本，快速部署业务系统。',
      advantages: [
        '99.99% 可用性保障',
        '弹性伸缩',
        '多重安全防护',
        '7x24 小时技术支持'
      ],
      parameters: {
        '计算资源': '1-128 核可选',
        '存储': '100GB-10TB',
        '带宽': '1Mbps-10Gbps',
        '数据库': 'MySQL/Redis/MongoDB',
        '安全': 'DDoS 防护/WAF'
      },
      scenarios: [
        {
          title: '网站应用',
          description: '企业官网、电商平台'
        },
        {
          title: '大数据分析',
          description: '数据存储与计算'
        }
      ]
    },
    {
      id: 5,
      categoryId: 31,
      name: '数字化转型整体方案',
      price: '￥12999',
      image: '/images/数字化整型.jfif',
      images: ['/images/product5-1.jpg', '/images/product5-2.jpg', '/images/product5-3.jpg'],
      shortDesc: '一对一定制化数字化转型方案',
      description: '基于企业现状和需求，提供从咨询规划、系统设计到实施落地的全流程数字化转型服务，助力企业实现智能化升级。',
      advantages: [
        '行业专家团队',
        '定制化方案',
        '全生命周期服务',
        '持续优化升级'
      ],
      parameters: {
        '服务周期': '3-12 个月',
        '服务内容': '咨询 + 实施 + 培训',
        '交付物': '方案文档 + 系统 + 培训'
      },
      scenarios: [
        {
          title: '传统制造业',
          description: '生产线智能化改造'
        },
        {
          title: '服务业',
          description: '业务流程数字化'
        }
      ]
    },
    {
      id: 6,
      categoryId: 32,
      name: '智能制造解决方案',
      price: '￥13999',
      image: '/images/智能制造.webp',
      images: ['/images/product6-1.jpg', '/images/product6-2.jpg'],
      shortDesc: '打造智能工厂，提升生产效率',
      description: '整合 MES、WMS、SCADA 等系统，实现生产计划、执行、质量、设备的全流程数字化管理，提升生产效率 30% 以上。',
      advantages: [
        '生产可视化',
        '质量追溯',
        '设备预测性维护',
        '能耗优化'
      ],
      parameters: {
        '系统模块': 'MES+WMS+SCADA',
        '接口': '支持主流 PLC/机器人',
        '部署': '本地/云端',
        '培训': '现场培训 + 在线支持'
      },
      scenarios: [
        {
          title: '离散制造',
          description: '汽车零部件、电子产品'
        },
        {
          title: '流程制造',
          description: '化工、食品饮料'
        }
      ]
    }
  ]
}

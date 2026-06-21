export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/customers/index',
    'pages/appointments/index',
    'pages/materials/index',
    'pages/mine/index',
    'pages/customer-detail/index',
    'pages/customer-add/index',
    'pages/voice-record/index',
    'pages/appointment-set/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#FAF5FF',
    navigationBarTitleText: '医美顾问',
    navigationBarTextStyle: 'black',
    backgroundColor: '#FAF5FF'
  },
  tabBar: {
    color: '#9CA3AF',
    selectedColor: '#A855F7',
    backgroundColor: '#FFFFFF',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/home/index',
        text: '待办'
      },
      {
        pagePath: 'pages/customers/index',
        text: '客户'
      },
      {
        pagePath: 'pages/appointments/index',
        text: '预约'
      },
      {
        pagePath: 'pages/materials/index',
        text: '素材'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的'
      }
    ]
  }
})

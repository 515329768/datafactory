import router from './router'
import NProgress from 'nprogress' // Progress 进度条
import 'nprogress/nprogress.css' // Progress 进度条样式

/* eslint-disable */
router.beforeEach((to, from, next) => {
  NProgress.start()
  next()
})

router.afterEach(() => {
  NProgress.done() // 结束Progress
})

// Catch navigation errors to prevent unhandled promise rejections
router.onError((error) => {
  console.warn('Router navigation error:', error.message || error)
  NProgress.done()
})

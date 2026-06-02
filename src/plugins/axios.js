'use strict'

import axios from 'axios'
import qs from 'qs'
import { ElMessage as Message } from 'element-plus'

let config = {
  timeout: 5 * 60 * 1000, // Timeout 单位毫秒
  headers: {
    'Content-Type': '',
    'Access-Control-Allow-Origin': '*',
  },
  withCredentials: true, // 是否允许携带cookie
}

const message = (msg, code = '', type = 'error') => {
  const messageText = code ? `${msg}, 错误码${code}` : `${msg}`
  return Message({
    showClose: true,
    message: messageText,
    type: type,
    duration: 5 * 1000,
    customClass: 'my-message-class',
  })
}
const errArr = {
  400: '错误请求',
  401: '没有权限',
  403: '服务器拒绝请求',
  404: '请求的网页不存在',
  500: '服务器错误',
  503: '服务不可用',
  504: '服务请求超时',
}
const configHeaders = {
  json: 'application/json; charset=UTF-8',
  form: 'application/x-www-form-urlencoded; charset=UTF-8',
  stream: 'application/octet-stream',
}
const _axios = axios.create(config)
// 请求头增加token信息
_axios.interceptors.request.use(
  (option) => {
    option.headers['Content-Type'] = config.headers['Content-Type']
    return option
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 请求返回拦截信息
_axios.interceptors.response.use(
  function (response) {
    const res = response.data
    const reqUrl = response.config.url || ''

    // dev 模式下放行 factorygateway 接口（绕过登录鉴权拦截）
    if (process.env.NODE_ENV === 'development' && reqUrl.indexOf('factorygateway') !== -1) {
      return response
    }

    if (response.config.responseType === 'arraybufferTwo') {
      return response
    }

    if (response.config.responseType === 'arraybuffer') {
      if (res.success === false || res.success == 0) {
        this.$message.error(res.message)
        return
      }
      return res
    }
    if (response.config.responseType === 'blob') {
      return res
    }
    if (res.success || res.status === 1) {
      return res
    } else {
      if (res.status === 0) {
        message(res.message || '出错了!')
      }
      if (res.status === 2) {
        message(res.message || '出错了!', '', 'warning')
      }

      return Promise.reject(res)
    }
  },
  function (error) {
    const keys = Object.keys(errArr)
    if (error.response) {
      if (
        error.response.status === 401 &&
        error.response.data &&
        error.response.data.loginUrl
      ) {
        window.location.href = `${error.response.data.loginUrl}${window.location.href}`
        return
      }

      // 和跟后端定义的错误范围里
      if (keys.includes(error.response.status + '')) {
        // 后台正在同步数据，请稍后点击查询，获取同步结果。
        const str =
          error.response.config.url.indexOf('detect/refreshProject') != -1 &&
          error.response.status == 504
            ? '后台正在同步数据，请稍后点击查询，获取同步结果。'
            : errArr[error.response.status] || '服务器出错'

        if (error.response.data && error.response.data.message) {
          message(`${str}，错误原因：[${error.response.data.message}]`)
          return Promise.reject(error)
        }
        message(str)
        return Promise.reject(error)
      }

      // 3xx表示请求参数有问题。5xx表示业务有问题

      // 数据仓库数据同步的特殊处理
      if (
        error.response.status === 502 &&
        error.response.config &&
        error.response.config.url.indexOf('detect/refreshProject') != -1
      ) {
        message(`数据表正在后台同步中`)
        return Promise.reject(error)
      }

      // 不在已定义的错误范围和跟后端定义的错误范围里
      message('服务器出错')
      return Promise.reject(error)
    }
    return Promise.reject(error)
  }
)

let CancelToken = axios.CancelToken

const _http = {
  get: '',
  delete: '',
  post: '',
  put: '',
}

/**
 * @param {String} url     请求地址
 * @param {Object} param   请求参数必须为{}，只能有一层
 * @param {String} type    请求头类型json/form
 */
_http.get = (url, param, type, responseType) => {
  config.headers['Content-Type'] = configHeaders[type]
  // 数据处理刷新配置refurbish及数据仓库同步请求refreshProject时长单独配置
  if (
    url.indexOf('/refurbish') != -1 ||
    url.indexOf('detect/refreshProject') != -1
  ) {
    _axios.defaults.timeout = 30 * 60 * 1000
  } else {
    _axios.defaults.timeout = 5 * 60 * 1000
  }

  return new Promise((resolve, reject) => {
    _axios({
      url: url,
      method: 'get',
      params: param,
      responseType: responseType,
    })
      .then((res) => {
        resolve(res)
      })
      .catch((err) => {
        reject(err)
      })
  })
}
/**
 * @param {String} url     请求地址
 * @param {Object} param   请求参数必须为{}，只能有一层
 * @param {String} type    请求头类型json/form
 */
_http.delete = (url, param, type) => {
  config.headers['Content-Type'] = configHeaders[type]
  return new Promise((resolve, reject) => {
    _axios({
      url: url,
      method: 'delete',
      data: type == 'form' ? qs.stringify(param) : param,
    })
      .then((res) => {
        resolve(res)
      })
      .catch((err) => {
        reject(err)
      })
  })
}
/**
 * @param {String} url    请求地址
 * @param {*} param       请求参数json/form表单
 * @param {Sring} type    请求头类型json/form
 */
_http.post = (url, param, type, responseType) => {
  config.headers['Content-Type'] = configHeaders[type]
  return new Promise((resolve, reject) => {
    _axios({
      url: url,
      method: 'post',
      data: type == 'form' ? qs.stringify(param) : param,
      responseType: responseType,
      cancelToken: new CancelToken(function executor(c) {
        window.cancelWay = c
      }),
    })
      .then((res) => {
        resolve(res)
      })
      .catch((err) => {
        reject(err)
      })
  })
}
/**
 * @param {String} url    请求地址
 * @param {*} param       请求参数json/form表单
 * @param {Sring} type    请求头类型json/form
 */
_http.put = (url, param, type) => {
  config.headers['Content-Type'] = configHeaders[type]
  return new Promise((resolve, reject) => {
    _axios({
      url: url,
      method: 'put',
      data: param,
    })
      .then((res) => {
        resolve(res)
      })
      .catch((err) => {
        reject(err)
      })
  })
}

export function setupAxios(app) {
  window.axios = _axios
  app.config.globalProperties.$axios = _axios
  app.config.globalProperties.$http = _http
}

export default {
  $axios: _axios,
  $http: _http,
}

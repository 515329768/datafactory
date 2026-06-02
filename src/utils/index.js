/**
 * Created by jiachenpan on 16/11/18.
 */

export function parseTime(time, cFormat) {
  if (arguments.length === 0) {
    return null
  }
  const format = cFormat || '{y}-{m}-{d} {h}:{i}:{s}'
  let date
  if (typeof time === 'object') {
    date = time
  } else {
    if (('' + time).length === 10) time = parseInt(time) * 1000
    date = new Date(time)
  }
  const formatObj = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay(),
  }
  const time_str = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result, key) => {
    let value = formatObj[key]
    if (key === 'a')
      return ['一', '二', '三', '四', '五', '六', '日'][value - 1]
    if (result.length > 0 && value < 10) {
      value = '0' + value
    }
    return value || 0
  })
  return time_str
}

export function formatTime(time, option) {
  time = +time * 1000
  const d = new Date(time)
  const now = Date.now()

  const diff = (now - d) / 1000

  if (diff < 30) {
    return '刚刚'
  } else if (diff < 3600) {
    // less 1 hour
    return Math.ceil(diff / 60) + '分钟前'
  } else if (diff < 3600 * 24) {
    return Math.ceil(diff / 3600) + '小时前'
  } else if (diff < 3600 * 24 * 2) {
    return '1天前'
  }
  if (option) {
    return parseTime(time, option)
  } else {
    return (
      d.getMonth() +
      1 +
      '月' +
      d.getDate() +
      '日' +
      d.getHours() +
      '时' +
      d.getMinutes() +
      '分'
    )
  }
}

export function formatDate(date, fmt) {
  if (/(y+)/.test(fmt)) {
    fmt = fmt.replace(
      RegExp.$1,
      (date.getFullYear() + '').substr(4 - RegExp.$1.length)
    )
  }
  let o = {
    'M+': date.getMonth() + 1,
    'd+': date.getDate(),
    'H+': date.getHours(),
    'm+': date.getMinutes(),
    's+': date.getSeconds(),
  }
  for (let k in o) {
    if (new RegExp('(' + k + ')').test(fmt)) {
      fmt = fmt.replace(
        RegExp.$1,
        RegExp.$1.length === 1 ? o[k] : ('00' + o[k]).substr(('' + o[k]).length)
      )
    }
  }
  return fmt
}

// 时间戳转化为时间
export function timeStampToTime(timestamp) {
  if (timestamp == '' || timestamp == null) return
  var date = new Date(timestamp)
  var Y = date.getFullYear() + '-'
  var M =
    (date.getMonth() + 1 < 10
      ? '0' + (date.getMonth() + 1)
      : date.getMonth() + 1) + '-'
  var D = (date.getDate() < 10 ? '0' + date.getDate() : date.getDate()) + ' '
  var H = (date.getHours() < 10 ? '0' + date.getHours() : date.getHours()) + ':'
  var m =
    (date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()) + ':'
  var s = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds()
  return Y + M + D + H + m + s
}

export function dateDiff(dateStr1, dateStr2) {
  let date1 = new Date(dateStr1)
  let date2 = new Date(dateStr2)
  date1 = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate())
  date2 = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate())
  const diff = date1.getTime() - date2.getTime()
  const diffDay = Math.abs(diff / (24 * 60 * 60 * 1000))
  return diffDay
}

export function NumberAdd(arg1, arg2) {
  var r1, r2, m, n
  try {
    r1 = arg1.toString().split('.')[1].length
  } catch (e) {
    r1 = 0
  }
  try {
    r2 = arg2.toString().split('.')[1].length
  } catch (e) {
    r2 = 0
  }
  m = Math.pow(10, Math.max(r1, r2))
  n = r1 >= r2 ? r1 : r2
  return ((arg1 * m + arg2 * m) / m).toFixed(n)
}

export function NumberMul(arg1, arg2) {
  var m = 0
  var s1 = arg1.toString()
  var s2 = arg2.toString()
  try {
    m += s1.split('.')[1].length
  } catch (e) {}
  try {
    m += s2.split('.')[1].length
  } catch (e) {}
  return (
    (Number(s1.replace('.', '')) * Number(s2.replace('.', ''))) /
    Math.pow(10, m)
  )
}

export function compare(prop) {
  return function (obj1, obj2) {
    let val1 = obj1[prop]
    let val2 = obj2[prop]
    if (val1 < val2) {
      return -1
    } else if (val1 > val2) {
      return 1
    } else {
      return 0
    }
  }
}

export function _debounce(fn, delay = 300) {
  var timer = null
  return function () {
    var _this = this
    var args = arguments
    if (timer) clearTimeout(timer)
    timer = setTimeout(function () {
      fn.apply(_this, args)
    }, delay)
  }
}

/**
 * 文件复制的命名算法
 * @param {string} oName 被复制的文件的名称
 * @param {Array} filenames 目录下的所有文件名数组
 * @param {string} suffix 后缀（默认为'的副本'）
 */
export function getCopyName(oName, filenames, suffix = '_') {
  if (filenames.indexOf(oName) > -1) {
    let index
    let root // 词根
    let match = new RegExp(`${suffix}( \\d+)?$`).exec(oName)
    console.log(match)

    // 1. 求出 oName 的 索引值 和 词根（不含后缀和索引的源文件名 ）
    if (match) {
      if (match[1]) index = parseInt(match[1])
      else index = 0
      root = oName.slice(0, match.index)
    } else {
      index = 0
      root = oName
    }
    console.log('被复制文件的词根：', root)
    console.log('被复制文件的索引：', index)

    // 2. 根据“词根”，获得当前目录下的相同词根 索引列表。纯词根（没有后缀）不在范围内，因为复制的新名字必然有后缀。
    const reg = new RegExp(`^${root}${suffix}([1-9][0-9]*)?$`) // 注意这里要求为非0开始的数字
    let indexs = []
    filenames &&
      filenames.forEach((item) => {
        match = reg.exec(item)
        if (match) {
          const i = match[1] ? parseInt(match[1]) : 1
          indexs.push(i)
        }
      })
    // indexs 理论上不会有重复的值。如果你的目录可能会有重名的文件，请做“去重”处理。

    // 3. 寻找可用的 index
    // 从 indexs 找出与 index + 1 相等的值，如果不存在，新的文件名即为 root + suffix + (index+1)
    // 如果存在，继续找出 index + 2 的值，直到发现一个 index + n 在 数组中不存在。
    indexs.sort((a, b) => a - b)
    console.log('目录下的同词根的文件index（排序）：', indexs)
    index++
    for (let i = 0, len = indexs.length; i < len; i++) {
      if (indexs[i] == index) index++
      else if (indexs[i] > index) break
    }
    console.log('复制后的文件名：', root + suffix + ' ' + index)
    return root + suffix + index
  } else {
    return oName
  }
}

export function formatGB(val) {
  let res = { number: val, unit: 'GB' }
  if (val < 1) {
    return res
  }
  let k = 1024
  let sizes = ['GB', 'TB', 'PB']
  let i = Math.floor(Math.log(val) / Math.log(k))
  res.number = padToFixed(parseFloat(val / Math.pow(k, i)).toFixed(2))
  res.unit = sizes[i]
  res.str = res.number + '' + res.unit
  return res
}

export function padToFixed(num) {
  let nums = (num || 0).toString().split('.')
  return nums[0] + '.' + (nums[1] || '0').padEnd(2, '0')
}

export function escapeReg(str) {
  return str.replace(/[\-\/\\\^\$\*\+\?\.\(\)\|\[\]\{\}]/g, '\\$&')
}

export function unescapeReg(str) {
  return str.replace(/\\\\/g, '\\')
}

export function objectFreeze(obj) {
  return Object.freeze(obj)
}

export function objClearEmptyData(obj, flag) {
  const params = {}
  Object.keys(obj).map((key) => {
    if (obj[key] || (flag && obj[key] === 0)) {
      params[key] = obj[key]
    }
    //if (obj[key]) params[key] = obj[key];
  })
  return params
}

/**
 * @param {Function} func
 * @param {number} wait
 * @param {boolean} immediate
 * @return {*}
 */
export function debounce(func, wait, immediate) {
  let timeout, args, context, timestamp, result
  const later = function () {
    // 据上一次触发时间间隔
    const last = +new Date() - timestamp

    // 上次被包装函数被调用时间间隔 last 小于设定时间间隔 wait
    if (last < wait && last > 0) {
      timeout = setTimeout(later, wait - last)
    } else {
      timeout = null
      // 如果设定为immediate===true，因为开始边界已经调用过了此处无需调用
      if (!immediate) {
        result = func.apply(context, args)
        if (!timeout) context = args = null
      }
    }
  }

  return function (...args) {
    context = this
    timestamp = +new Date()
    const callNow = immediate && !timeout
    // 如果延时不存在，重新设定延时
    if (!timeout) timeout = setTimeout(later, wait)
    if (callNow) {
      result = func.apply(context, args)
      context = args = null
    }
    return result
  }
}

//简单格式化数据
export function parseObj(obj) {
  return JSON.parse(JSON.stringify(obj))
}

/**
 * @description: 返回缓存的数据
 * @param {String} key 缓存的key
 */
export function getLocalStorageData(key) {
  if (!key) return ''
  const data = window.localStorage.getItem(key)
  return data ? JSON.parse(data) : ''
}

/**
 * @description: 返回缓存的数据
 * @param {String} key 缓存的key
 * @param {Object | String} data 缓存的数据
 * @param {Boolean} needStringify 格式化
 */
export function setLocalStorageData(key, data, needStringify) {
  if (!key || !data) return ''
  if (needStringify) data = JSON.stringify(data)
  window.localStorage.setItem(key, data)
}

/**
 * @description: 去除缓存
 * @param {String} key 缓存的key
 */
export function removeLocalStorageData(key) {
  if (!key) return ''
  window.localStorage.removeItem(key)
}

/**
 * 递归删除机构数组里空的children
 * @param {Array} organs 机构数组
 */
export function deleteNullChildren(organs) {
  organs.forEach((val) => {
    if (
      val.children &&
      Array.isArray(val.children) &&
      val.children.length > 0
    ) {
      deleteNullChildren(val.children)
    } else {
      delete val.children
    }
  })
}

export const pageSize = 10
export const pageSizes = [10, 20, 30, 50, 100]

//判断是否为空
export function checkIsNull(value) {
  if (value == 'undefine' || value == null || value == 'NaN' || value == '') {
    return true
  }
  return false
}

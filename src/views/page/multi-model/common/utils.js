// JS`正则表达式`获取地址栏url参数：
export function getUrlParam(name = 'userId') {
  if (!document.referrer) return ''
  let url = document.referrer
  let num = url.indexOf('?')
  url = url.substr(num + 1)
  let reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)') // 构造一个含有目标参数的正则表达式对象
  let r = url.match(reg) // 匹配目标参数
  if (r != null) return unescape(r[2])
  return '' // 返回参数值
}
export function getCookie(key) {
  let arr,
    reg = new RegExp('(^|)' + key + '=([^;]*)(;|$)')
  if ((arr = document.cookie.match(reg))) {
    return arr[2]
  }
  return null
}

export function setCookie() {
  document.cookie = `userId=${getUrlParam()};`
  // document.cookie = `userId=123456;`;
}

export function getParameter(query, param) {
  var iLen = param.length
  var iStart = query.indexOf(param)
  if (iStart == -1) return ''
  iStart += iLen + 1
  var isEnd = query.indexOf('&', iStart)
  if (isEnd == -1) return query.substring(iStart)
  return query.substring(iStart, isEnd)
}

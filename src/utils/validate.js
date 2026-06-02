export function isvalidUsername(str) {
  const valid_map = ['admin', 'editor']
  return valid_map.indexOf(str.trim()) >= 0
}
/**
 * @param {string} path
 * @returns {Boolean}
 */
export function isExternal(path) {
  return (
    path.indexOf('LargeScreen') >= 0 ||
    path.indexOf('dataAssetScreen') >= 0 ||
    path.indexOf('xjGaScreen') >= 0
  )
}

/* 合法uri*/
export function validateURL(textval) {
  const urlregex =
    /^(https?|ftp):\/\/([a-zA-Z0-9.-]+(:[a-zA-Z0-9.&%$-]+)*@)*((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]?)(\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])){3}|([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+\.(com|edu|gov|int|mil|net|org|biz|arpa|info|name|pro|aero|coop|museum|[a-zA-Z]{2}))(:[0-9]+)*(\/($|[a-zA-Z0-9.,?'\\+&%$#=~_-]+))*$/
  return urlregex.test(textval)
}

/* 小写字母*/
export function validateLowerCase(str) {
  const reg = /^[a-z]+$/
  return reg.test(str)
}

/* 大写字母*/
export function validateUpperCase(str) {
  const reg = /^[A-Z]+$/
  return reg.test(str)
}

/* 大小写字母*/
export function validateAlphabets(str) {
  const reg = /^[A-Za-z]+$/
  return reg.test(str)
}
/* 验证身份证号码*/
export function validateIdCard(str) {
  let code = str
  const city = {
    11: '北京',
    12: '天津',
    13: '河北',
    14: '山西',
    15: '内蒙古',
    21: '辽宁',
    22: '吉林',
    23: '黑龙江 ',
    31: '上海',
    32: '江苏',
    33: '浙江',
    34: '安徽',
    35: '福建',
    36: '江西',
    37: '山东',
    41: '河南',
    42: '湖北 ',
    43: '湖南',
    44: '广东',
    45: '广西',
    46: '海南',
    50: '重庆',
    51: '四川',
    52: '贵州',
    53: '云南',
    54: '西藏 ',
    61: '陕西',
    62: '甘肃',
    63: '青海',
    64: '宁夏',
    65: '新疆',
    71: '台湾',
    81: '香港',
    82: '澳门',
    91: '国外 ',
  }
  let tip = ''
  let pass = true
  //验证身份证格式（6个地区编码，8位出生日期，3位顺序号，1位校验位）
  if (
    !code ||
    !/^\d{6}(18|19|20)?\d{2}(0[1-9]|1[12])(0[1-9]|[12]\d|3[01])\d{3}(\d|X)$/i.test(
      code
    )
  ) {
    tip = '身份证号格式错误'
    pass = false
  } else if (!city[code.substr(0, 2)]) {
    tip = '地址编码错误'
    pass = false
  } else {
    //18位身份证需要验证最后一位校验位
    if (code.length == 18) {
      code = code.split('')
      //∑(ai×Wi)(mod 11)
      //加权因子
      const factor = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2]
      //校验位
      const parity = [1, 0, 'X', 9, 8, 7, 6, 5, 4, 3, 2]
      let sum = 0
      let ai = 0
      let wi = 0
      for (let i = 0; i < 17; i++) {
        ai = code[i]
        wi = factor[i]
        sum += ai * wi
      }
      if (parity[sum % 11] != code[17]) {
        tip = '身份证号校验位错误'
        pass = false
      }
    }
  }
  return {
    tip: tip,
    pass: pass,
  }
}

/* 验证手机号码*/
export function validateMobilePhone(str) {
  const reg =
    /^((13[0-9])|(14[5,7])|(15[0-3,5-9])|(17[0,3,5-8])|(18[0-9])|166|198|199|(147))[0-9]{8}$/
  return reg.test(str)
}

/* 取出身份证里的出生日期 */
export function getBirthday(str) {
  const bri =
    str.length === 15
      ? '19' + str.substr(6, 6)
      : str.length === 18
      ? str.substr(6, 8)
      : ''
  return bri.replace(/(.{4})(.{2})/, '$1-$2-')
}
export function getDate(count) {
  let nowDate = new Date()
  nowDate.setDate(nowDate.getDate() - count)
  let year = nowDate.getFullYear()
  let month =
    nowDate.getMonth() + 1 < 10
      ? '0' + (nowDate.getMonth() + 1)
      : nowDate.getMonth() + 1
  let day = nowDate.getDate() < 10 ? '0' + nowDate.getDate() : nowDate.getDate()
  return `${year}/${month}/${day}`
}

export function getPreDays(day) {
  // let _this = this;
  let PreDaysObj = []
  for (let i = day; i > 0; i--) {
    PreDaysObj.push(getDate(day - i))
  }
  return PreDaysObj
}

/**
 * 验证value是否为一个数字，正整数
 * 如果是数字返回true，否则返回false
 */
export function checkInt(value) {
  if (!value) {
    return false
  }
  let reg = /^[0-9]\d*$/
  if (new RegExp(reg).test(value) == false) {
    return false
  } else {
    return true
  }
}

/**
 * 验证 lower<=n<=upper
 * @param n 待验证数字
 * @param lower 下限
 * @param upper 上限
 * @returns {boolean} lower<=n<=upper true,否则false
 */
export function check02n(n, lower, upper) {
  if (!checkInt(lower) || !checkInt(upper)) {
    return false
  } else {
    let nInt = parseInt(n)
    return nInt >= lower && nInt <= upper
  }
}

export function checkLeng(value, length) {
  if (!value || !length || length < 0) {
    return false
  }
  return value.length < length
}

export const pageSizes = [10, 20, 30, 50, 100]
export const pageSize = 20

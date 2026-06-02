/*
 * @Author: your name
 * @Date: 2024-04-25 13:15:08
 * @LastEditTime: 2024-06-17 10:07:01
 * @LastEditors: your name
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \governance-v2.3.0\src\utils\auth.js
 */
import Cookies from 'js-cookie'

const TokenKey = 'CASTGC'

export function getToken() {
  return Cookies.get(TokenKey)
}

export function setAllInfo(name, info) {
  return Cookies.set(name, info)
}

export function getAllInfo(info) {
  return Cookies.get(info)
}

export function setAllTimeInfo(name, info, times) {
  return Cookies.set(name, info, { expires: times })
}

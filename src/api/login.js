/*
 * @Author: your name
 * @Date: 2024-04-25 13:15:45
 * @LastEditTime: 2024-07-12 10:37:02
 * @LastEditors: Do not edit
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \datafactory-V2.3.1-20240702\governance\src\api\login.js
 */
import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function login(username, password) {
  return http.$http.post(
    BaseUrl.login,
    {
      username,
      password,
    },
    'json'
  )
}

export function getInfo(token) {
  return http.$http.get(`${BaseUrl.info}/${token}?token=${token}`, {}, 'json')
}

export function getLoginInfo() {
  return http.$http.get(BaseUrl.loginInfoUrl, {}, 'json')
}
export function authRedirectFn() {
  return http.$http.get(BaseUrl.authRedirect, {}, 'json')
}

export function logout() {
  return http.$http.get(BaseUrl.logoutUrl, {}, 'json')
}

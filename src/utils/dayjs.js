/*
 * @Author: dingguanfei dingguanfei
 * @Date: 2023-09-06 16:31:15
 * @LastEditors: dingguanfei dingguanfei
 * @LastEditTime: 2023-09-11 16:25:46
 * @FilePath: \governance\src\utils\dayjs.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import dayjs from 'dayjs'

/**
 * @description 返回格式日期
 */
export function formatDateDayjs(day, format = 'YYYY-MM-DD HH:mm:ss') {
  if (!day) return ''
  return dayjs(day).format(format)
}

/**
 * @description 返回最近日期
 */
export function subtractDateDayjs(day, format = 'YYYY-MM-DD') {
  //const format = "YYYY-MM-DD"; // YYYY-MM-DD HH:mm:ss
  return dayjs().subtract(day, 'days').format(format)
}

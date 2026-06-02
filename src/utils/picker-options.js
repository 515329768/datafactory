/*
 * @Author: dingguanfei dingguanfei@sanhui.cn
 * @Date: 2024-03-26 16:35:43
 * @LastEditors: dingguanfei dingguanfei@sanhui.cn
 * @LastEditTime: 2024-03-28 18:49:42
 * @FilePath: \governance04\src\utils\shortcuts.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

export function getDisabledDate() {
  return {
    disabledDate(time) {
      return time.getTime() > Date.now()
    },
  }
}

export function getShortcuts() {
  return [
    {
      text: '昨日',
      onClick(picker) {
        const start = new Date()
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 1)
        picker.$emit('pick', [start, start])
      },
    },
    {
      text: '今日',
      onClick(picker) {
        const start = new Date()
        start.setTime(start.getTime())
        picker.$emit('pick', [start, start])
      },
    },
    {
      text: '最近一周',
      onClick(picker) {
        const end = new Date()
        const start = new Date()
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
        picker.$emit('pick', [start, end])
      },
    },
    {
      text: '最近一个月',
      onClick(picker) {
        const end = new Date()
        const start = new Date()
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
        picker.$emit('pick', [start, end])
      },
    },
    {
      text: '全部',
      onClick(picker) {
        picker.$emit('pick', [])
      },
    },
  ]
}

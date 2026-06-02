/*
 * @Author: chengqiaoli
 * @Date: 2024-09-13 10:50:05
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2026-05-20 10:46:52
 * @Description:
 * @FilePath: \governance\src\views\page\dataGovernance\dataUpdate\operateLog\config.js
 */
export const TableColumns = [
  {
    label: '序号',
    prop: 'sIndex',
    width: 80,
  },
  {
    label: '操作模块',
    prop: 'operateName',
    width: 120,
  },
  {
    label: '操作标识',
    prop: 'operateTypeName',
    width: 120,
  },
  {
    label: '操作内容', // 表类型 0不是分区表 1是分区表 |
    prop: 'operateCondition',
  },
  {
    label: '操作人员',
    prop: 'userName',
    width: 120,
  },
  {
    label: '操作机构',
    prop: 'organization',
    width: 120,
  },
  {
    label: '操作时间',
    prop: 'operateTime',
    width: 180,
  },
  {
    label: '操作终端IP',
    prop: 'terminalId',
    width: 180,
  },
]

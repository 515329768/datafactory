/*
 * @Author: chengqiaoli
 * @Date: 2024-08-16 09:54:05
 * @LastEditors: Do not edit
 * @LastEditTime: 2024-10-08 09:23:03
 * @Description:
 * @FilePath: \governance\src\views\page\dataWareHouse\problemBaseManage\problemManage\config.js
 */

export const allColumnList = [
  {
    label: '序号',
    value: 'index',
  },
  {
    label: '数据资源名称',
    value: 'tableName',
  },
  {
    label: '数据资源标识',
    value: 'tableId',
  },
  {
    label: '数据来源', // 表类型 0不是分区表 1是分区表 |
    value: 'dataSource',
  },
  {
    label: '程序标识',
    value: 'appId',
  },
  {
    label: '问题类型',
    value: 'errorCode',
  },
  {
    label: '问题描述',
    value: 'errorInfo',
  },
  {
    label: '数据内容',
    value: 'content',
  },
  {
    label: '问题采集时间',
    value: 'captureTime',
  },
]

// 检索字段类型(0-全局检索，1-数据资源名称，2-数据资源标识)
export const DATA_OPTION = [
  {
    label: '全局检索',
    value: 0,
  },
  {
    label: '数据资源名称',
    value: 1,
  },
  {
    label: '数据资源标识',
    value: 2,
  },
]

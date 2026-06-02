/*
 * @Author: your name
 * @Date: 2025-11-13 13:19:48
 * @LastEditTime: 2025-11-17 16:44:52
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \governance\src\views\page\dataQuality\components\key-quality\config.js
 */

export const cols = [
  {
    show: true,
    prop: 'dataName',
    label: '数据名称',
    minWidth: '120',
    align: 'left',
  },
  {
    show: true,
    prop: 'tableName',
    label: '数据表名',
    minWidth: '120',
    align: 'left',
  },
  {
    show: true,
    prop: 'resultSrc',
    label: '核验模块',
    minWidth: '120',
    align: 'left',
    filters: [],
    'column-key': 'resultKey',
  },
  {
    show: true,
    prop: 'beforeGovernRatio',
    label: '治理前最新合格率',
    minWidth: '220',
    align: 'center',
  },
  {
    show: true,
    prop: 'inGovernRatio',
    label: '治理中最新合格率(%)',
    minWidth: '220',
    align: 'center',
  },
  {
    show: true,
    prop: 'afterGovernRatio(%)',
    label: '治理后最新合格率',
    minWidth: '220',
    align: 'center',
  },

  {
    show: true,
    prop: 'governStatus',
    label: '治理状态',
    minWidth: '160',
    align: 'center',
    filters: [],
    'column-key': 'governKey',
  },
]

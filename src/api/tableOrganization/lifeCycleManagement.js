import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 获取生命周期表格数据
export function getLifeCycleTableData(param) {
  return http.$http.post(BaseUrl.getLifeCycleTableDataUrl, param, 'json')
}

// 过滤表格数据
export function getLifeCycleTableDataFilters(param) {
  return http.$http.post(BaseUrl.getLifeCycleTableDataFiltersUrl, param, 'json')
}

// 一键更新
export function updateAllValDensity(param) {
  return http.$http.post(BaseUrl.updateAllValDensityUrl, param, 'json')
}
// 批量更新
export function updateBatchValDensity(param) {
  return http.$http.post(BaseUrl.updateBatchValDensityUrl, param, 'json')
}
// 一键更新状态
export function updateAllValDensityStatus(param) {
  return http.$http.post(BaseUrl.updateAllValDensityStatusUrl, param, 'json')
}

// 获取价值密度值
export function getValDensity(param) {
  return http.$http.post(BaseUrl.getValDensityUrl, param, 'json')
}

// 保存价值密度值
export function saveValDensity(param) {
  return http.$http.post(BaseUrl.saveValDensityUrl, param, 'json')
}

// 搜索的模糊匹配
export function queryConditionSuggestion(param) {
  return http.$http.get(BaseUrl.queryConditionSuggestionUrl, param, 'json')
}
// 更新生命周期
export function updateLifeCycle(
  value,
  oldValue,
  tableType,
  tableProject,
  tableNameEn,
  userName,
  userId,
  organId
) {
  return http.$http.post(
    BaseUrl.updateLifeCycleUrl,
    {
      value,
      oldValue,
      tableType,
      tableProject,
      tableNameEn,
      userName,
      userId,
      organId,
    },
    'json'
  )
}

//更新表数据显示列
export function saveLifeCycleShowField(params) {
  return http.$http.post(BaseUrl.saveLifeCycleShowFieldUrl, params, 'json')
}
//获取表数据显示列
export function getLifeCycleShowField() {
  return http.$http.post(BaseUrl.getLifeCycleShowFieldUrl)
}

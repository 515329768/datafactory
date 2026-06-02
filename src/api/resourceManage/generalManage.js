import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 数据资产、数据质量、告警推送获取数据
export function getGeneralSetting(params) {
  return http.$http.post(BaseUrl.getGeneralSettingUrl, params, 'json')
}

// 保存数据资产配置
// 保存数据质量配置
// 告警推送添加按钮
export function saveOrUpdateGeneralSetting(params) {
  return http.$http.post(BaseUrl.saveOrUpdateGeneralSettingUrl, params, 'json')
}

// 告警推送编辑按钮
export function editPushSetting(params) {
  return http.$http.post(BaseUrl.editPushSettingUrl, params, 'json')
}

// 告警推送(数据堆积)删除按钮
export function delPushSetting(params) {
  return http.$http.post(BaseUrl.delPushSettingUrl, params, 'json')
}

// 保存数据对账配置
export function saveOrUpdateReconciliationAlarmSetting(params) {
  return http.$http.post(
    BaseUrl.saveOrUpdateReconciliationAlarmSetting2Url,
    params,
    'json'
  )
}

// 获取对账配置数据
export function getReconciliationAlarmSetting(params) {
  return http.$http.post(
    BaseUrl.getReconciliationAlarmSetting2Url,
    params,
    'json'
  )
}

// 获取数据中心列表
export function getDataCenter() {
  return http.$http.get(BaseUrl.getDataCenterDataPiledUrl, null, 'json')
}
// 获取数据源列表
export function getDataResourceByDataCenterIdAndType(params) {
  return http.$http.get(
    BaseUrl.getDataResourceByDataCenterIdAndTypeUrl,
    params,
    'json'
  )
}
// 获取数据源信息
export function getDataResourceById(params) {
  return http.$http.get(BaseUrl.getDataResourceByIdUrl, params, 'json')
}
// 获取项目(主题)信息列表
export function getProjects(params) {
  return http.$http.get(BaseUrl.getProjectsUrl, params, 'json')
}

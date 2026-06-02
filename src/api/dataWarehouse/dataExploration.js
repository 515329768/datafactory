import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 数据探查信息获取
export function getTableDetectInfo(params) {
  return http.$http.get(BaseUrl.getTableDetectInfoUrl, params, 'json')
}

// 新增/编辑探查
export function saveOrUpdateTableDetectInfo(params) {
  return http.$http.post(BaseUrl.saveOrUpdateTableDetectInfoUrl, params, 'json')
}

// 空值率探查
export function detectFieldNulls(params) {
  return http.$http.post(BaseUrl.detectFieldNullsUrl, params, 'form')
}

// 取值范围探查
export function detectFieldRange(params) {
  return http.$http.post(BaseUrl.detectFieldRangeUrl, params, 'form')
}

// 数据元探查
export function detectFieldMetaInfo(params) {
  return http.$http.post(BaseUrl.detectFieldMetaInfoUrl, params, 'json')
}

// 全部探查
export function detectFieldAll(params) {
  return http.$http.post(BaseUrl.detectFieldAllUrl, params, 'json')
}

// 下拉框数据
export function getDetectCodeTable(params) {
  return http.$http.get(BaseUrl.getDetectCodeTableUrl, params, 'json')
}

export function getFieldCodeVal(params) {
  return http.$http.get(BaseUrl.getFieldCodeValUrl, params, 'json')
}

// 数据结构获取
export function getTableStructure(params) {
  return http.$http.get(BaseUrl.getTableStructureInfoUrl, params, 'json')
}

// 已探查数据结构获取
export function getFieldDetectInfo(params) {
  return http.$http.get(BaseUrl.getFieldDetectInfoUrl, params, 'json')
}

// 数据结构刷新
export function refreshTableStructure(params) {
  return http.$http.post(BaseUrl.refreshTableStructureUrl, params, 'json')
}

// 样例数据获取
export function getExampleData(params) {
  return http.$http.get(BaseUrl.getExampleDataUrl, params, 'json')
}

// 导入
export function uploadFile(param) {
  return http.$http.post(BaseUrl.uploadFileUrl, param, 'json')
}

// 限定词下拉
export function getFieldDeterminers() {
  return http.$http.get(BaseUrl.getFieldDeterminersUrl, null, 'json')
}

// 限定词详情
export function getFieldDeterminerDetails(params) {
  return http.$http.get(BaseUrl.getFieldDeterminerDetailsUrl, params, 'json')
}

// 数据元下拉
export function getSynlteFields(params) {
  return http.$http.post(BaseUrl.getSynlteFieldsUrl, params, 'json')
}

// 数据元详情
export function getSynlteFieldDetails(params) {
  return http.$http.get(BaseUrl.getSynlteFieldDetailsUrl, params, 'json')
}

// 字段保存
export function saveOrUpdateFieldDetectInfo(params) {
  return http.$http.post(BaseUrl.saveOrUpdateFieldDetectInfoUrl, params, 'json')
}

// 样例数据保存
export function saveTableExampleData(params) {
  return http.$http.post(BaseUrl.saveTableExampleDataUrl, params, 'json')
}

// 获取数据定义
export function getStandardOutTableIdBySourceId(params) {
  return http.$http.get(
    BaseUrl.getStandardOutTableIdBySourceIdUrl,
    params,
    'json'
  )
}

// 探查管理列表
export function getTableDetectManage(params) {
  return http.$http.post(BaseUrl.getTableDetectManageUrl, params, 'json')
}

// 获取探查管理列表过滤项
export function getTableDetectFilter() {
  return http.$http.get(BaseUrl.getTableDetectFilterUrl, null, 'json')
}

// 导出列表
export function downloadDetectTableExcel(params) {
  return http.$http.post(
    BaseUrl.downloadDetectTableExcelUrl,
    params,
    'json',
    'arraybuffer'
  )
}

// 删除探查单记录
export function deleteDetectById(params) {
  return http.$http.delete(BaseUrl.deleteDetectByIdUrl, params, 'form')
}

// 删除探查多记录
export function deleteDetectByIds(params) {
  return http.$http.post(BaseUrl.deleteDetectByIdsUrl, params, 'json')
}

//导出模板
export function downloadTemplate() {
  return http.$http.post(BaseUrl.downloadFileUrl, {}, 'json', 'arraybuffer')
}

// 数据要素获取
export function getElementList() {
  return http.$http.get(BaseUrl.getElementListUrl, null, 'json')
}

// 数据集探查开始
export function handleDatasetDetect(params) {
  return http.$http.post(BaseUrl.handleDatasetDetectUrl, params, 'json')
}

// 数据集探查列表获取
export function getDatasetDetectList(params) {
  return http.$http.post(BaseUrl.getDatasetDetectListUrl, params, 'json')
}

// 数据集探查映射关系获取
export function getDatasetDetectMapping(params) {
  return http.$http.post(BaseUrl.getDatasetDetectMappingUrl, params, 'json')
}

// 数据集探查映射关系保存
export function saveDatasetDetectMapping(params) {
  return http.$http.post(BaseUrl.saveDatasetDetectMappingUrl, params, 'json')
}

export function saveDatasetDetectMappingDetail(params) {
  return http.$http.post(
    BaseUrl.saveDatasetDetectMappingDetailUrl,
    params,
    'json'
  )
}

//导出映射关系
export function exportDatasetDetectMapping(params) {
  return http.$http.post(
    BaseUrl.exportDatasetDetectMappingUrl,
    params,
    'json',
    'arraybuffer'
  )
}

import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/**
 * 数据要素管理的接口
 */
/** 获取左侧树 */
export function getElementTreeData(param) {
  return http.$http.get(BaseUrl.getElementTreeDataUrl, param, 'json')
}

/** 获取列表 */
export function getElementManageData(param) {
  return http.$http.post(BaseUrl.getElementManageDataUrl, param, 'json')
}

/** 获取关联主体的筛选数据 */
export function searchAllElementObjectInfo() {
  return http.$http.get(BaseUrl.searchAllElementObjectInfoUrl, 'json')
}

/** 获取数据元的实时搜索内容 */
export function getDataElementList(param) {
  return http.$http.get(BaseUrl.getDataElementListUrl, param, 'json')
}

/** 获取一级数据字典的实时搜索内容 */
export function getFirstDictionaryMethods(param) {
  return http.$http.get(BaseUrl.searchSecondSynlteFieldUrl, param, 'json')
}
/** 获取二级数据字典的实时搜索内容 */
export function getSecondaryDictionaryMethods(param) {
  return http.$http.get(BaseUrl.searchAnotherFieldUrl, param, 'json')
}

/** 获取二级数据字典的实时搜索内容 */
export function deleteElementByCode(param) {
  return http.$http.get(BaseUrl.deleteElementByCodeUrl, param, 'json')
}

/** 新增要素信息 */
export function addElementManageData(param) {
  return http.$http.post(BaseUrl.addElementManageDataUrl, param, 'json')
}

/** 获取二级数据字典的实时搜索内容 */
export function updateElementManageData(param) {
  return http.$http.post(BaseUrl.updateElementManageDataUrl, param, 'json')
}

/** 对导入失败的数据进行二次导出 */
export function exportElementErrorMessage(param) {
  return http.$http.post(
    BaseUrl.exportElementErrorMessageUrl,
    param,
    'json',
    'arraybuffer'
  )
}

/** 导出数据 */
export function downloadElementTableExcel(param) {
  return http.$http.post(
    BaseUrl.downloadElementTableExcelUrl,
    param,
    'json',
    'arraybuffer'
  )
}
/** 模板下载 */
export function downloadTemplateExcel(param) {
  return http.$http.post(
    BaseUrl.downloadElementTemplateExcelUrl,
    param,
    'json',
    'arraybuffer'
  )
}

/** 模板下载 */
export function getTableFilterList() {
  return http.$http.get(BaseUrl.getTableFilterListUrl, 'json')
}

/** 数据定义页面添加数据要素标识信息 */
export function getElementInfoList() {
  return http.$http.get(BaseUrl.getElementInfoUrl, 'json')
}

/** 数据定义页面数据要素标识信息展示 */
export function getObjectElement(param) {
  return http.$http.get(BaseUrl.getObjectElementUrl, param, 'json')
}

/** 查询语义类型 */
export function searchSameWord(param) {
  return http.$http.get(BaseUrl.searchSameWordUrl, param, 'json')
}

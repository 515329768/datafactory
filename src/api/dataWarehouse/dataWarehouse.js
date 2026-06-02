import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 获取资源注册信息
export function getResourceRegisterInfo(params) {
  return http.$http.post(BaseUrl.getResourceRegisterInfoUrl, params, 'json')
}

// 同步数据元信息
export function getAsyncProjectList(param) {
  return http.$http.get(BaseUrl.getProjectListUrl, param, 'json')
}

// 获取资源分类信息
export function getDataResourceClassify() {
  return http.$http.post(BaseUrl.getDataResourceClassifyUrl, 'json')
}

// 获取源应用系统名称
export function getResourceAppSysName() {
  return http.$http.post(BaseUrl.getResourceAppSysNameUrl, 'json')
}

// 获取数据资源事权单位
export function getDataResourceGovernanceUnit() {
  return http.$http.post(BaseUrl.getDataResourceGovernanceUnitUrl, 'json')
}
//////////////
// 数据仓库树形
export function getResourceTree(param) {
  return http.$http.get(BaseUrl.getResourceTreeUrl, param, 'form')
}

// 数据仓库删除
export function deleteDataResource(param) {
  return http.$http.delete(BaseUrl.deleteDataResourceUrl, param, 'form')
}

// 数据仓库类型
export function getResourcePluginTypes() {
  return http.$http.get(BaseUrl.getResourcePluginTypesUrl, 'json')
}
// 数据仓库托管类型
export function getLocalResourceTypes() {
  return http.$http.get(BaseUrl.getLocalResourceTypesUrl, 'json')
}

// 数据仓库配置项
export function getResourcePluginConfigJson(param) {
  return http.$http.get(BaseUrl.getResourcePluginConfigJsonUrl, param, 'json')
}

// 数据源连接测试
export function isConnected(param) {
  return http.$http.post(BaseUrl.isConnectedUrl, param, 'json')
}

// 数据源连接测试
export function isConnectedById(param) {
  return http.$http.get(BaseUrl.isConnectedByIdUrl, param, 'json')
}

// hive文件上传
export function getConnectInfoByFile(param) {
  return http.$http.post(BaseUrl.getConnectInfoByFileUrl, param, 'json')
}

// 数据仓库保存
export function saveOrUpdateDataResource(param) {
  return http.$http.post(BaseUrl.saveOrUpdateDataResourceUrl, param, 'json')
}

// 数据仓库概况
export function getResourceById(param) {
  return http.$http.get(BaseUrl.getResourceByIdUrl, param, 'json')
}

// 统计信息
export function getResourceOverview(param) {
  return http.$http.get(BaseUrl.getResourceOverviewUrl, param, 'json')
}

// 数据信息
export function getTablesByResId(param) {
  return http.$http.post(
    BaseUrl.getTablesByResIdUrl +
      '?pageNum=' +
      param.pageNum +
      '&pageSize=' +
      param.pageSize,
    param,
    'json'
  )
}

// 最近同步时间
export function getRefreshInfo(param) {
  return http.$http.post(BaseUrl.getRefreshInfoUrl, param, 'json')
}

// 数据源连接信息
export function getConnectInfoByResId(param) {
  return http.$http.get(BaseUrl.getConnectInfoByResIdUrl, param, 'json')
}

// FTP树形
export function getFileSystemTree(param) {
  return http.$http.get(BaseUrl.getFileSystemTreeUrl, param, 'json')
}

// Kafka树形
export function getTopicTree(param) {
  return http.$http.get(BaseUrl.getTopicTreeUrl, param, 'json')
}

// 主题信息获取
export function getTopicInfo(param) {
  return http.$http.post(BaseUrl.getTopicInfoUrl, param, 'form')
}

// 主题信息保存
export function saveOrUpdateTopicInfo(param) {
  return http.$http.post(BaseUrl.saveOrUpdateTopicInfoUrl, param, 'json')
}

//rabbitmq
export function getQueueTree(param) {
  return http.$http.get(BaseUrl.getQueueTreeUrl, param, 'json')
}

export function getQueueInfo(param) {
  return http.$http.post(BaseUrl.getQueueInfoUrl, param, 'form')
}

// 预探查信息删除
export function deleteDetectedTableInfo(param) {
  return http.$http.post(BaseUrl.deleteDetectedTableInfoUrl, param, 'json')
}

// 预探查信息列表获取
export function getDetectedTopicDataInfo(param) {
  return http.$http.get(BaseUrl.getDetectedTopicDataInfoUrl, param, 'json')
}

// 预探查信息详情获取
export function getDetectedTopicDataDetail(param) {
  return http.$http.get(BaseUrl.getDetectedTopicDataDetailUrl, param, 'json')
}

// 主题样例
export function getTopicExampleData(param) {
  return http.$http.post(BaseUrl.getTopicExampleDataUrl, param, 'json')
}

// FTP文件信息
export function getFileInfo(param) {
  return http.$http.post(BaseUrl.getFileInfoUrl, param, 'form')
}

// FTP文件样例
export function getFileExampleData(param) {
  return http.$http.post(BaseUrl.getFileExampleDataUrl, param, 'json')
}

// FTP文件探查信息
export function getDetectedFileSystem(param) {
  return http.$http.get(BaseUrl.getDetectedFileSystemUrl, param, 'json')
}

// FTP文件列表
export function getFileListByRule(param) {
  return http.$http.get(BaseUrl.getFileListByRuleUrl, param, 'json')
}

// 保存数据信息
export function saveDetectedFileSystem(param) {
  return http.$http.post(BaseUrl.saveDetectedFileSystemUrl, param, 'json')
}

export function getTablesByProject(param) {
  return http.$http.post(BaseUrl.getTablesByProjectUrl, param, 'form')
}

// 数据信息刷新
export function refreshProject(param) {
  return http.$http.post(BaseUrl.refreshProjectUrl, param, 'form')
}

// 表探查信息刷新
export function refreshTableInfo(param) {
  return http.$http.post(BaseUrl.refreshTableInfoUrl, param, 'form')
}

// 数据信息详情
export function getTableDetailInfo(param) {
  return http.$http.get(BaseUrl.getTableDetailInfoUrl, param, 'json')
}

// 分区信息获取
export function getPartitionInfo(params) {
  return http.$http.get(BaseUrl.getPartitionInfoUrl, params, 'json')
}

// 表基本信息获取
export function getMetaInfo(params) {
  return http.$http.get(BaseUrl.getMetaInfoUrl, params, 'json')
}

// 下载数据结构Excel文档
export function downDataFormExcel(param) {
  return http.$http.post(
    BaseUrl.downDataFormExcelUrl,
    param,
    'json',
    'arraybuffer'
  )
}

export function exportTableExampleData(param) {
  return http.$http.post(
    BaseUrl.exportTableExampleData,
    param,
    'json',
    'arraybuffer'
  )
}

// 文件编码获取
export function getFileEncode(param) {
  return http.$http.post(BaseUrl.getFileEncodeUrl, param, 'json')
}

// 是否是交换平台仓库版本
export function isDataExchange() {
  return http.$http.get(BaseUrl.isDataExchangeUrl, null, 'json')
}

// 获取数据库
export function getProjectList(param) {
  return http.$http.get(BaseUrl.getProjectListUrl, param, 'json')
}

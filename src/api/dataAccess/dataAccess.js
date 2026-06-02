import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/*********************** 数据接入 *****************************/
export function queryExecuteInfoPage(param) {
  return http.$http.post(BaseUrl.queryExecuteInfoPage, param, 'json')
}
export function getAllOption(param) {
  return http.$http.get(BaseUrl.getAllOption, param, 'json')
}
export function queryWaitSize(param) {
  return http.$http.get(BaseUrl.queryWaitSize, param, 'json')
}
export function taskHandleStart(param) {
  return http.$http.post(BaseUrl.taskHandleStart, param, 'json')
}
export function taskHandleStop(param) {
  return http.$http.post(BaseUrl.taskHandleStop, param, 'json')
}
export function taskHandleDelete(param) {
  return http.$http.post(BaseUrl.taskHandleDelete, param, 'json')
}
export function taskHandleCopy(param) {
  return http.$http.get(BaseUrl.taskHandleCopy, param, 'json')
}
export function taskHandleDownExecuteInfo(param) {
  return http.$http.post(
    BaseUrl.taskHandleDownExecuteInfo,
    param,
    'json',
    'arraybuffer'
  )
}
export function taskHandleResetInc(param) {
  return http.$http.post(BaseUrl.taskHandleResetInc, param, 'json')
}
export function taskHandleGetIncInfo(param) {
  return http.$http.get(BaseUrl.taskHandleGetIncInfo, param, 'json')
}
export function queryBatchIncrementRecordPage(param) {
  return http.$http.post(BaseUrl.queryBatchIncrementRecordPage, param, 'json')
}

/*********************** 排队队列管理 *****************************/
export function queryWaitInfoPageByTaskName(param) {
  return http.$http.get(BaseUrl.queryWaitInfoPageByTaskName, param, 'json')
}
export function getUpdateWaitOrderPower(param) {
  return http.$http.get(BaseUrl.getUpdateWaitOrderPower, param, 'json')
}
export function updateWaitOrder(param) {
  return http.$http.post(BaseUrl.updateWaitOrder, param, 'json')
}

/*********************** 历史实例管理 *****************************/
export function queryBatchTaskExecutePage(param) {
  return http.$http.post(BaseUrl.queryBatchTaskExecutePage, param, 'json')
}
export function querySplitTaskExecutePage(param) {
  return http.$http.post(BaseUrl.querySplitTaskExecutePage, param, 'json')
}
export function taskRunAgain(param) {
  return http.$http.get(BaseUrl.taskRunAgain, param, 'json')
}
export function getBatchInfo(param) {
  return http.$http.get(BaseUrl.getBatchInfo, param, 'json')
}
export function getSplitInfo(param) {
  return http.$http.get(BaseUrl.getSplitInfo, param, 'json')
}

/*********************** 数据接入配置 *****************************/
export function getDataCenter(param) {
  return http.$http.get(BaseUrl.taskmanagerGetDataCenter, param, 'json')
}
export function getReadDataSourceTypes(param) {
  return http.$http.get(BaseUrl.getReadDataSourceTypes, param, 'json')
}
export function getWriteDataSourceTypes(param) {
  return http.$http.get(BaseUrl.getWriteDataSourceTypes, param, 'json')
}
export function getDataResourceName(param) {
  return http.$http.get(BaseUrl.taskmanagerGetDataResourceName, param, 'json')
}
export function getProjects(param) {
  return http.$http.get(BaseUrl.taskmanagerGetProjects, param, 'json')
}
export function getFilePaths(param) {
  return http.$http.get(BaseUrl.taskmanagerGetFilePaths, param, 'json')
}
export function getTableNames(param) {
  return http.$http.get(BaseUrl.taskmanagerGetTableNames, param, 'json')
}
export function getFileSystemTree(param) {
  return http.$http.get(BaseUrl.getFileSystemTree, param, 'json')
}
export function getTopicTree(param) {
  return http.$http.get(BaseUrl.getTopicTree, param, 'json')
}
export function getDataResourceInfo(param) {
  return http.$http.get(BaseUrl.getDataResourceInfo, param, 'json')
}
export function taskHandleGetResource(param) {
  return http.$http.get(BaseUrl.taskHandleGetResource, param, 'json')
}
export function selectNodeInfoList(param) {
  return http.$http.post(BaseUrl.selectNodeInfoList, param, 'json')
}
export function taskHandleQuery(param) {
  return http.$http.get(BaseUrl.taskHandleQuery, param, 'json')
}
export function taskHandleSaveTask(param) {
  return http.$http.post(BaseUrl.taskHandleSaveTask, param, 'json')
}
export function getTaskCreateDefaultConfig(param) {
  return http.$http.get(BaseUrl.getTaskCreateDefaultConfig, param, 'json')
}
export function pushStandardizeMetaInfo(param) {
  return http.$http.get(BaseUrl.pushStandardizeMetaInfo, param, 'json')
}
/*********************** 集群监控 *****************************/
export function queryNodeInfoPage(param) {
  return http.$http.post(BaseUrl.queryNodeInfoPage, param, 'json')
}
export function nodeStart(param) {
  return http.$http.post(BaseUrl.nodeStart, param, 'json')
}
export function nodeStop(param) {
  return http.$http.post(BaseUrl.nodeStop, param, 'json')
}
export function nodeDelete(param) {
  return http.$http.post(BaseUrl.nodeDelete, param, 'json')
}
export function setNodeInfo(param) {
  return http.$http.post(BaseUrl.setNodeInfo, param, 'json')
}
export function getTaskConfig(param) {
  return http.$http.post(BaseUrl.getTaskConfig, param, 'json')
}
export function setTaskConfig(param) {
  return http.$http.post(BaseUrl.setTaskConfig, param, 'json')
}
export function setRunSet(param) {
  return http.$http.post(BaseUrl.setRunSet, param, 'json')
}
// 获取存储脏数据的ftp信息
export function getSaveDirtyDataFtp(param) {
  return http.$http.get(BaseUrl.getSaveDirtyDataFtp, param, 'json')
}

// 立即执行
export function pointToSpan(param) {
  return http.$http.post(BaseUrl.pointToSpan, param, 'json')
}

//原始码表
export function getFacturerList(param) {
  return http.$http.get(BaseUrl.getFacturerList, param, 'json')
}
export function getDictionaryNameList(param) {
  return http.$http.get(BaseUrl.getDictionaryNameList, param, 'json')
}
export function getDictionaryById(param) {
  return http.$http.get(BaseUrl.getDictionaryById, param, 'json')
}

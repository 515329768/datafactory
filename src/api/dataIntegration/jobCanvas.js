import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function getjobListData(param) {
  return http.$http.post(BaseUrl.getjobListUrl, param, 'json')
}
export function deleteJobData(param) {
  return http.$http.post(BaseUrl.deleteJobUrl, param, 'json')
}
export function copyJobData(param) {
  return http.$http.post(BaseUrl.copyJobUrl, param, 'json')
}
export function initJobData(param) {
  return http.$http.post(BaseUrl.initJobUrl, param, 'json')
}
export function restoreJobData(param) {
  return http.$http.post(BaseUrl.restoreJobUrl, param, 'json')
}
export function startJobData(param) {
  return http.$http.post(BaseUrl.startJobUrl, param, 'json')
}
export function stopJobData(param) {
  return http.$http.post(BaseUrl.stopJobUrl, param, 'json')
}
export function pauseJobData(param) {
  return http.$http.post(BaseUrl.pauseJobUrl, param, 'json')
}
export function importJobData(param) {
  return http.$http.post(BaseUrl.importJobUrl, param, 'json')
}
export function exportJobData(param) {
  return http.$http.post(BaseUrl.exportJobUrl, param, 'json', 'arraybuffer')
}
export function testRunJobData(param) {
  return http.$http.get(BaseUrl.testRunJobUrl, param, 'json')
}
export function testStopJobData(param) {
  return http.$http.get(BaseUrl.testStopJobUrl, param, 'json')
}
export function supplyJobData(param) {
  return http.$http.post(BaseUrl.supplyJobUrl, param, 'json')
}
export function dispatchHistoryJobData(param) {
  return http.$http.get(BaseUrl.dispatchHistoryJobUrl, param, 'json')
}
export function gatherLog(param) {
  return http.$http.get(BaseUrl.gatherLog, param, 'json')
}
export function getLogList(param) {
  return http.$http.get(BaseUrl.getLogList, param, 'json')
}
export function getjobInfoData(param) {
  return http.$http.get(BaseUrl.getjobInfoUrl, param, 'json')
}
export function getOperatorTemplateCategory(param) {
  return http.$http.get(BaseUrl.operatorTemplateCategoryUrl, param, 'json')
}
export function savejobData(param) {
  return http.$http.post(BaseUrl.savejobUrl, param, 'json')
}
export function saveJobFromTemplateData(param) {
  return http.$http.post(BaseUrl.saveJobFromTemplateUrl, param, 'json')
}
export function templateSaveAsData(param) {
  return http.$http.post(BaseUrl.templateSaveAsUrl, param, 'json')
}
export function templateSaveFromJobData(param) {
  return http.$http.post(BaseUrl.templateSaveFromJobUrl, param, 'json')
}
export function gettemplateInfoData(param) {
  return http.$http.get(BaseUrl.gettemplateInfoUrl, param, 'json')
}
export function templateListData(param) {
  return http.$http.post(BaseUrl.templateListUrl, param, 'json')
}
export function templateImportData(param) {
  return http.$http.post(BaseUrl.templateImportUrl, param, 'json')
}
export function templateExportData(param) {
  return http.$http.post(
    BaseUrl.templateExportUrl,
    param,
    'json',
    'arraybuffer'
  )
}
export function templateDeleteData(param) {
  return http.$http.post(BaseUrl.templateDeleteUrl, param, 'json')
}
export function templateCopyData(param) {
  return http.$http.get(BaseUrl.templateCopyUrl, param, 'json')
}
export function getjobTreeData(param) {
  return http.$http.get(BaseUrl.getjobTreeUrl, param, 'json')
}
export function getTemplateTreeData(param) {
  return http.$http.get(BaseUrl.getTemplateTreeUrl, param, 'json')
}
export function canvasOpenData(param) {
  return http.$http.post(BaseUrl.canvasOpenUrl, param, 'json')
}
export function canvasCloseData(param) {
  return http.$http.get(BaseUrl.canvasCloseUrl, param, 'json')
}
export function canvasListData(param) {
  return http.$http.get(BaseUrl.canvasListUrl, param, 'json')
}
export function getCheckpointMode(param) {
  return http.$http.get(BaseUrl.getCheckpointModeUrl, param, 'json')
}
export function jobCheck(param) {
  return http.$http.get(BaseUrl.jobCheckUrl, param, 'json')
}
export function operatorCheck(param) {
  return http.$http.get(BaseUrl.operatorCheckUrl, param, 'json')
}

/**************************************** S 算子相关 ***********************************/
export function getTableFields(param) {
  return http.$http.get(BaseUrl.tableFieldsUrl, param, 'json')
}
export function getExampleData(param) {
  return http.$http.get(BaseUrl.exampleDataUrl, param, 'json')
}
export function saveOperatorConfig(taskType, param) {
  if (taskType == 0) {
    // 任务
    return http.$http.post(BaseUrl.saveOperatorConfigUrl, param, 'json')
  } else {
    // 模板
    return http.$http.post(BaseUrl.saveTemplateOperatorConfig, param, 'json')
  }
}
export function getOperatorBackFill(taskType, param) {
  if (taskType == 0) {
    // 任务
    return http.$http.get(BaseUrl.getOperatorBackFillUrl, param, 'json')
  } else {
    // 模板
    return http.$http.get(BaseUrl.getTemplateOperatorInfo, param, 'json')
  }
}
export function getPreOperatorFields(param) {
  return http.$http.get(BaseUrl.getPreOperatorFields, param, 'json')
}
export function getOperatorFields(param) {
  return http.$http.get(BaseUrl.getOperatorFields, param, 'json')
}
export function getOutTableFields(param) {
  return http.$http.get(BaseUrl.getOutTableFields, param, 'json')
}
export function operatorTestSql(param) {
  return http.$http.get(BaseUrl.operatorTestSql, param, 'json')
}
export function getTagInfoList(param) {
  return http.$http.get(BaseUrl.getTagInfoList, param, 'json')
}
export function getTagRules(param) {
  return http.$http.get(BaseUrl.getTagRules, param, 'json')
}
export function getRecommendTagRules(param) {
  return http.$http.get(BaseUrl.getRecommendTagRules, param, 'json')
}
export function getObjectsList(param) {
  return http.$http.get(BaseUrl.getObjectsList, param, 'json')
}
export function getObjectFields(param) {
  return http.$http.get(BaseUrl.getObjectFields, param, 'json')
}
export function getDictionaryList(param) {
  return http.$http.get(BaseUrl.getDictionaryList, param, 'json')
}
export function getPageDataByDictionaryCondition(param) {
  return http.$http.post(
    BaseUrl.getPageDataByDictionaryCondition,
    param,
    'json'
  )
}
export function exportDictionary(param) {
  return http.$http.post(BaseUrl.exportDictionary, param, 'json', 'arraybuffer')
}
export function downloadDictionaryMouldFile(param) {
  return http.$http.get(
    BaseUrl.downloadDictionaryMouldFile,
    param,
    'json',
    'arraybuffer'
  )
}
export function getRedisTableKeyInfo(param) {
  return http.$http.get(BaseUrl.getRedisTableKeyInfo, param, 'json')
}
export function getRedisTableValueInfo(param) {
  return http.$http.get(BaseUrl.getRedisTableValueInfo, param, 'json')
}
/*************************************** E 算子相关 **********************************/

export function getDisTypeList(param) {
  return http.$http.get(BaseUrl.getDisTypeListUrl, param, 'json')
}
export function getMonitorList(param) {
  return http.$http.get(BaseUrl.getMonitorListUrl, param, 'json')
}
export function getRunningReportList(param) {
  return http.$http.post(BaseUrl.getRunningReportListUrl, param, 'json')
}
export function getBatchCountList(param) {
  return http.$http.get(BaseUrl.getBatchCountUrl, param, 'json')
}
export function getBatchTimeList(param) {
  return http.$http.get(BaseUrl.getBatchTimeUrl, param, 'json')
}
export function getRunningStateList(param) {
  return http.$http.get(BaseUrl.getRunningStateUrl, param, 'json')
}
export function recycleList(param) {
  return http.$http.post(BaseUrl.recycleList, param, 'json')
}
export function recycleRestore(param) {
  return http.$http.post(BaseUrl.recycleRestore, param, 'json')
}
export function recycleDelete(param) {
  return http.$http.post(BaseUrl.recycleDelete, param, 'json')
}
export function recycleGetClean(param) {
  return http.$http.post(BaseUrl.recycleGetClean, param, 'json')
}
export function recycleSaveClean(param) {
  return http.$http.post(BaseUrl.recycleSaveClean, param, 'json')
}
export function dataBloodRelation(param) {
  return http.$http.get(BaseUrl.dataBloodRelation, param, 'json')
}

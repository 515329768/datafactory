import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/************************** 数据质量规则管理 ******************************/

// 规则信息列表
export function ruleGetList(params) {
  return http.$http.get(BaseUrl.ruleGetList, params, 'json')
}
// 规则分类
export function getLogicalRuleType(params) {
  return http.$http.get(BaseUrl.getLogicalRuleType, params, 'json')
}
// 逻辑条件
export function getLogicalCon(params) {
  return http.$http.get(BaseUrl.getLogicalCon, params, 'json')
}
// 规则保存
export function ruleSaveOrUpdate(params) {
  return http.$http.post(BaseUrl.ruleSaveOrUpdate, params, 'json')
}
// 更新任务
export function ruleUpdateTask(params) {
  return http.$http.post(BaseUrl.ruleUpdateTask, params, 'json')
}
// 规则删除
export function ruleDelete(params) {
  return http.$http.post(BaseUrl.ruleDelete, params, 'json')
}
// 规则删除
export function ruleFixedAlg(params) {
  return http.$http.get(BaseUrl.ruleFixedAlg, params, 'json')
}

// 正则表达式验证
export function validRegex(params) {
  return http.$http.post(BaseUrl.validRegex, params, 'json')
}

// 检测样例验证
export function validRegexWithData(params) {
  return http.$http.post(BaseUrl.validRegexWithData, params, 'json')
}

/******************************* 数据质量指标管理 *****************************/
// 指标列表
export function quotaGetList(params) {
  return http.$http.get(BaseUrl.quotaGetList, params, 'json')
}
export function getListForConfiging(params) {
  return http.$http.get(BaseUrl.getListForConfiging, params, 'json')
}
// 指标保存
export function quotaSaveOrUpdate(params) {
  return http.$http.post(BaseUrl.quotaSaveOrUpdate, params, 'json')
}
// 更新任务
export function quotaUpdateTask(params) {
  return http.$http.post(BaseUrl.quotaUpdateTask, params, 'json')
}
// 指标删除
export function quotaDelete(params) {
  return http.$http.post(BaseUrl.quotaDelete, params, 'json')
}
// 指标分类
export function quotaGetClassification(params) {
  return http.$http.get(BaseUrl.quotaGetClassification, params, 'json')
}
// 指标权重
export function quotaGetWeight(params) {
  return http.$http.get(BaseUrl.quotaGetWeight, params, 'json')
}
// 指标语义
export function quotaGetSameWord(params) {
  return http.$http.get(BaseUrl.quotaGetSameWord, params, 'json')
}

/*********************************** 数据质量知识库 **********************************/
// 获取知识库列表
export function saveOrUpdateTemplate(params) {
  return http.$http.post(BaseUrl.saveOrUpdateTemplate, params, 'json')
}

// 获取知识库列表
export function knowledgeGetList(params) {
  return http.$http.get(BaseUrl.knowledgeGetList, params, 'json')
}
// 新增知识库
export function createKnowledge(params) {
  return http.$http.post(BaseUrl.createKnowledge, params, 'json')
}
// 刷新
export function knowledgeRefresh(params) {
  return http.$http.post(BaseUrl.knowledgeRefresh, params, 'json')
}
// 删除
export function knowledgeDelete(params) {
  return http.$http.post(BaseUrl.knowledgeDelete, params, 'json')
}
// 获取知识库配置
export function knowledgeGetConfig(params) {
  return http.$http.get(BaseUrl.knowledgeGetConfig, params, 'json')
}
// 规则描述下拉
export function getCodeTable(params) {
  return http.$http.get(BaseUrl.getCodeTable, params, 'json')
}
// 编辑知识库配置
export function knowledgeSaveOrUpdate(params) {
  return http.$http.post(BaseUrl.knowledgeSaveOrUpdate, params, 'json')
}

/*********************************** 错误数据 **********************************/
// 获取所有的名称
export function getQuotaByReportId(params) {
  return http.$http.get(BaseUrl.getQuotaByReportId, params, 'json')
}

// 根据Id获取脏数据
export function getDirtyDataById(params) {
  return http.$http.get(BaseUrl.getDirtyDataById, params, 'json')
}

/*********************************** 数据质量核检 **********************************/

// 获取核检列表接口
export function taskGetList(params) {
  return http.$http.get(BaseUrl.taskGetList, params, 'json')
}
// 获取详细配置
export function taskGetConfig(params) {
  return http.$http.get(BaseUrl.taskGetConfig, params, 'json')
}
// 获取告警设置默认配置
export function getDefaultAlarmConfig(params) {
  return http.$http.get(BaseUrl.getDefaultAlarmConfig, params, 'json')
}
// 保存配置
export function taskSaveOrUpdate(params) {
  return http.$http.post(BaseUrl.taskSaveOrUpdate, params, 'json')
}
// 删除
export function taskDelete(params) {
  return http.$http.post(BaseUrl.taskDelete, params, 'json')
}
// 停止
export function taskStopTask(params) {
  return http.$http.post(BaseUrl.taskStopTask, params, 'json')
}
// 启动
export function taskStartTask(params) {
  return http.$http.post(BaseUrl.taskStartTask, params, 'json')
}
// 立即启动
export function taskStartTaskImmediate(params) {
  return http.$http.post(BaseUrl.taskStartTaskImmediate, params, 'json')
}
// 关注
export function taskFocusOn(params) {
  return http.$http.post(BaseUrl.taskFocusOn, params, 'json')
}
// 获取数据中心
export function taskGetDataCenter(params) {
  return http.$http.get(BaseUrl.taskGetDataCenter, params, 'json')
}
// 获取数据源
export function taskGetDataResource(params) {
  return http.$http.get(BaseUrl.taskGetDataResource, params, 'json')
}
// 获取项目名
export function taskGetProject(params) {
  return http.$http.get(BaseUrl.taskGetProject, params, 'json')
}
// 获取表名
export function taskGetTableName(params) {
  return http.$http.get(BaseUrl.taskGetTableName, params, 'json')
}
// 获取字段
export function taskGetTableFields(params) {
  return http.$http.get(BaseUrl.taskGetTableFields, params, 'json')
}
// 获取接入任务信息
export function getETLTaskInfoList(params) {
  return http.$http.get(BaseUrl.getETLTaskInfoUrl, params, 'json')
}

/*********************************** 核检执行记录 **********************************/
export function getExecuteRecord(params) {
  return http.$http.get(BaseUrl.getExecuteRecord, params, 'json')
}

/*********************************** 数据质量报告 **********************************/
export function getReportByExecuteRecordId(params) {
  return http.$http.get(BaseUrl.getReportByExecuteRecordId, params, 'json')
}
export function getReportByTaskId(params) {
  return http.$http.get(BaseUrl.getReportByTaskId, params, 'json')
}
export function getReportByTableNameEn(params) {
  return http.$http.get(BaseUrl.getReportByTableNameEn, params, 'json')
}
export function getRegexHistoryPassRatio(params) {
  return http.$http.get(BaseUrl.getRegexHistoryPassRatio, params, 'json')
}
export function getUpdateRealTimeHistoryPassRatio(params) {
  return http.$http.get(
    BaseUrl.getUpdateRealTimeHistoryPassRatio,
    params,
    'json'
  )
}

export function getUniqueHistoryPassRatio(params) {
  return http.$http.get(BaseUrl.getUniqueHistoryPassRatio, params, 'json')
}

export function getRealTimeHistoryPassRatio(params) {
  return http.$http.get(BaseUrl.getRealTimeHistoryPassRatio, params, 'json')
}
export function getFieldHistoryPassRatio(params) {
  return http.$http.get(BaseUrl.getFieldHistoryPassRatio, params, 'json')
}

/*********************************** 数据质量首页 **********************************/

//指标使用率
export function quotaUseRatio(params) {
  return http.$http.get(BaseUrl.quotaUseRatio, params, 'json')
}
//关注报告
export function focusOnNum(params) {
  return http.$http.get(BaseUrl.focusOnNum, params, 'json')
}
//检测任务执行情况
export function taskStatus(params) {
  return http.$http.get(BaseUrl.taskStatus, params, 'json')
}
//指标使用热度
export function quotaHot(params) {
  return http.$http.get(BaseUrl.quotaHot, params, 'json')
}
//存储数据质量变化趋势
export function dateQualityTrend(params) {
  return http.$http.get(BaseUrl.homeDateQualityTrend, params, 'json')
}

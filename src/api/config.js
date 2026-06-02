import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'
/*数据抽样*/
export function getETLJobList(params) {
  return http.$http.post(BaseUrl.getETLJobList, params, 'json')
}
/*数据抽样*/
export function selectETLJob(params) {
  return http.$http.post(BaseUrl.selectETLJob, params, 'json')
}
/*主键唯一*/
export function fieldNameList(params) {
  return http.$http.post(BaseUrl.fieldNameList, params, 'json')
}
/*关系完整性的删除*/
export function deleteRelationCompletion(params) {
  return http.$http.post(BaseUrl.deleteRelationCompletion, params, 'json')
}
/*新增/修改关系完整性接口*/
export function addOrUpdateRelationCompletion(params) {
  return http.$http.post(BaseUrl.addOrUpdateRelationCompletion, params, 'json')
}
/*新增/修改关系完整性接口*/
export function addOfflineTask(params) {
  return http.$http.post(BaseUrl.addOfflineTask, params, 'json')
}
/*新增/修改关系完整性接口*/
export function addOnlineTask(params) {
  return http.$http.post(BaseUrl.addOnlineTask, params, 'json')
}
/*抽样配置界面-检测节点的下拉框*/
export function getAllNodes(params) {
  return http.$http.post(BaseUrl.getAllNodes, params, 'json')
}
/*抽样配置-数据源下拉框*/
export function getAllDataReSource(params) {
  return http.$http.post(BaseUrl.getAllDataReSource, params, 'json')
}
/*关系完整性-关联字段*/
export function getFields(params) {
  return http.$http.get(BaseUrl.getFields, params, 'json')
}
/*规则名列表接口*/
export function regularNameList(params) {
  return http.$http.post(BaseUrl.regularNameList, params, 'json')
}

/*抽样配置-确定按钮*/
// export function saveETLJob(params) {
//   return http.$http.post(BaseUrl.saveETLJob, params, "json");
// }

/*配置 获取关系完整性list*/
export function getAllRelatedCompletionByIDs(params) {
  return http.$http.post(BaseUrl.getAllRelatedCompletionByIDs, params, 'json')
}

/*配置 回填*/
export function backFill(params) {
  return http.$http.post(BaseUrl.backFill, params, 'json')
}

/*  */
export function getDwCenter(params) {
  return http.$http.get(BaseUrl.getDwCenter, params, 'json')
}

/*  */
export function getDataSourceByCenterId(params) {
  return http.$http.get(BaseUrl.getDataSourceByCenterId, params, 'json')
}

/*  */
export function getTableNameByCondition(params) {
  return http.$http.get(BaseUrl.getTableNameByCondition, params, 'json')
}

export function getSchemaByResourceId(params) {
  return http.$http.get(BaseUrl.getSchemaByResourceId, params, 'json')
}

export function addBusinessConfig(params) {
  return http.$http.post(BaseUrl.addBusinessConfig, params, 'json')
}

export function getBusinessConfig(params) {
  return http.$http.post(BaseUrl.getBusinessConfig, params, 'json')
}

export function deleteBusinessConfig(params) {
  return http.$http.post(BaseUrl.deleteBusinessConfig, params, 'json')
}

export function getDataInfoById(params) {
  return http.$http.get(BaseUrl.getDataInfoByIdUrl, params, 'json')
}

export function getTaskInfoByTableId(params) {
  return http.$http.get(BaseUrl.getTaskInfoByTableId, params, 'json')
}

export function createTask(params) {
  return http.$http.post(BaseUrl.createTask, params, 'json')
}

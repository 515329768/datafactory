import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 获取汇总信息
export function getSummaryTableByClassify(
  mainClassify,
  primaryClassifyCh,
  secondaryClassifyCh,
  threeValue
) {
  return http.$http.get(
    BaseUrl.getSummaryTableByClassifyUrl,
    {
      mainClassify,
      primaryClassifyCh,
      secondaryClassifyCh,
      threeValue,
    },
    'json'
  )
}

// 获取一级分类信息
export function getPrimaryClassifyDataList(mainClassify) {
  return http.$http.get(
    BaseUrl.getPrimaryClassifyDataListUrl,
    {
      mainClassify,
    },
    'json'
  )
}

// 当一级目录改变时 获取二级目录的信息
export function getSecondaryClassifyDataList(
  mainClassify,
  primaryClassifyCode,
  isThreeLevel
) {
  return http.$http.get(
    BaseUrl.getSecondaryClassifyDataListUrl,
    {
      mainClassify,
      primaryClassifyCode,
      isThreeLevel,
    },
    'json'
  )
}

//获取存储位置的项目名
export function getStorageLocationSecondaryClassifyDataList(storageLocation) {
  return http.$http.get(
    BaseUrl.getStorageLocationSecondaryClassifyDataListUrl,
    {
      storageLocation,
    },
    'json'
  )
}

//获取数据资源标签
// export function getDataLabelSecondaryClassifyDataList(label) {
//     return http.$http.get(
//         BaseUrl.getDataLabelSecondaryClassifyDataListUrl,
//         {
//             label
//         },
//         "json"
//     );
// }
//获取存储位置的数量
export function getStorageNum() {
  return http.$http.post(BaseUrl.getStorageNumUrl, {}, 'json')
}

// 获取数据资源标签的数量
export function getLabelNum() {
  return http.$http.post(BaseUrl.getLabelNumUrl, {}, 'json')
}
//获取资源状态的数量
export function getSourceStateNum() {
  return http.$http.post(BaseUrl.getSourceStateNumUrl, {}, 'json')
}

//根据标签查询
export function getDataContent(params) {
  return http.$http.post(BaseUrl.getDataContentUrl, params, 'json')
}

//根据标签查询
export function exportDataContent(
  classifyTags,
  storageTags,
  // labelTags,
  registerTags,
  usingTags,
  input,
  termSetting,
  lastModifiedTime,
  startRecordNum,
  endRecordNum,
  startStorageSize,
  endStorageSize,
  type
) {
  return http.$http.post(
    BaseUrl.exportDataContentUrl,
    {
      classifyTags,
      storageTags,
      // labelTags,
      registerTags,
      usingTags,
      input,
      termSetting,
      lastModifiedTime,
      startRecordNum,
      endRecordNum,
      startStorageSize,
      endStorageSize,
      type,
    },
    'json',
    'arraybuffer'
  )
}

export function exportTableOrganizationList(
  type,
  incrementDays,
  mainClassify,
  primaryClassifyCh,
  secondaryClassifyCh,
  threeValue
) {
  return http.$http.post(
    BaseUrl.exportOrganizationListUrl,
    {
      type,
      incrementDays,
      mainClassify,
      primaryClassifyCh,
      secondaryClassifyCh,
      threeValue,
    },
    'json',
    'arraybuffer'
  )
}

export function register(TABLE, TABLEID, userName, userId, organId) {
  return http.$http.post(
    BaseUrl.registerUrl,
    {
      TABLE,
      TABLEID,
      userName,
      userId,
      organId,
    },
    'json'
  )
}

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

export function refreshSourceData(TABLEID) {
  return http.$http.post(
    BaseUrl.refreshSourceDataUrl,
    {
      TABLEID,
    },
    'json'
  )
}

export function updateObjectState(TABLEID, STATE) {
  return http.$http.post(
    BaseUrl.updateObjectStateUrl,
    {
      TABLEID,
      STATE,
    },
    'json'
  )
}

//获取分级分类的相关信息
export function getTableOrganizationTree(
  type,
  tache,
  startTime,
  endTime,
  nodeName
) {
  return http.$http.post(
    BaseUrl.organizationTreeDataUrl,
    {
      type,
      tache,
      startTime,
      endTime,
      nodeName,
    },
    'json'
  )
}

// 左侧树的刷新按钮
export function refreshTreeData(type, tache, startTime, endTime, nodeName) {
  return http.$http.post(
    BaseUrl.refreshOrganizationTreeDataUrl,
    {
      type,
      tache,
      startTime,
      endTime,
      nodeName,
    },
    'json'
  )
}

//获取tabletype
export function getTableType() {
  return http.$http.get(BaseUrl.getTableTypeUrl, {}, 'json')
}

//获取资产配置
export function getOrganizationAlarmSetting(parentId) {
  return http.$http.get(
    BaseUrl.getOrganizationAlarmSettingUrl,
    { parentId },
    'json'
  )
}

//保存资产配置
export function saveOrUpdateOrganizationAlarmSetting(setting) {
  return http.$http.get(
    BaseUrl.saveOrUpdateOrganizationAlarmSettingUrl,
    { setting },
    'json'
  )
}

//更新表组织数据最大保留天数
export function saveOverTimeAssetsSetting(params) {
  return http.$http.post(BaseUrl.saveOverTimeAssetsSettingUrl, params, 'json')
}

//获取表组织数据最大保留天数
export function getOverTimeAssetsDays() {
  return http.$http.post(BaseUrl.getOverTimeAssetsSettingUrl)
}

//保存资产配置
export function updateApprovalStatus(dataApprovals) {
  return http.$http.post(
    BaseUrl.updateApprovalStatusUrl,
    { dataApprovals },
    'json'
  )
}

//审批状态
export function getApprovalStatus() {
  return http.$http.get(BaseUrl.getApprovalStatusUrl, {}, 'json')
}

//更新表数据显示列
export function saveTableOrganizationShowField(params) {
  return http.$http.post(
    BaseUrl.saveTableOrganizationShowFieldUrl,
    params,
    'json'
  )
}
//获取表数据显示列
export function getTableOrganizationShowField() {
  return http.$http.post(BaseUrl.getTableOrganizationShowFieldUrl)
}

// 获取detectId
export function getDetectId(params) {
  return http.$http.post(BaseUrl.getDetectIdUrl, params, 'json')
}

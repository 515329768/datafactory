import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function getAccessList(
  pageNum,
  pageSize,
  startTime,
  endTime,
  primaryDatasource,
  secondaryDataSource,
  primaryOrganization,
  firstOrganization,
  secondaryOrganization,
  factorOne,
  factorTwo,
  abnormal,
  tache,
  direction,
  sortName,
  sortOrder,
  resourceId,
  dataName
) {
  return http.$http.post(
    BaseUrl.getAccessList,
    {
      pageNum,
      pageSize,
      startTime,
      endTime,
      primaryDatasource,
      secondaryDataSource,
      primaryOrganization,
      firstOrganization,
      secondaryOrganization,
      factorOne,
      factorTwo,
      abnormal,
      resourceId,
      tache,
      direction,
      sortName,
      sortOrder,
      dataName,
    },
    'json'
  )
}

export function getIssuedList(
  pageNum,
  pageSize,
  startTime,
  endTime,
  primaryDatasource,
  secondaryDataSource,
  primaryOrganization,
  firstOrganization,
  secondaryOrganization,
  factorOne,
  factorTwo,
  sortName,
  sortOrder,
  resourceId,
  dataName
) {
  return http.$http.post(
    BaseUrl.getIssuedList,
    {
      pageNum,
      pageSize,
      startTime,
      endTime,
      primaryDatasource,
      secondaryDataSource,
      primaryOrganization,
      firstOrganization,
      secondaryOrganization,
      factorOne,
      factorTwo,
      resourceId,
      sortName,
      sortOrder,
      dataName,
    },
    'json'
  )
}

export function getStorageList(
  pageNum,
  pageSize,
  startTime,
  endTime,
  primaryDatasource,
  secondaryDataSource,
  primaryOrganization,
  firstOrganization,
  secondaryOrganization,
  factorOne,
  factorTwo,
  abnormal,
  tache,
  direction,
  sortName,
  sortOrder,
  resourceId,
  dataName
) {
  return http.$http.post(
    BaseUrl.getStorageList,
    {
      pageNum,
      pageSize,
      startTime,
      endTime,
      primaryDatasource,
      secondaryDataSource,
      primaryOrganization,
      firstOrganization,
      secondaryOrganization,
      factorOne,
      factorTwo,
      abnormal,
      resourceId,
      tache,
      direction,
      sortName,
      sortOrder,
      dataName,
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
  nodeName,
  accessType,
  abnormal,
  direction,
  dataName
) {
  return http.$http.post(
    BaseUrl.getTableOrganizationTree,
    {
      type,
      tache,
      startTime,
      endTime,
      nodeName,
      accessType,
      abnormal,
      direction,
      dataName,
    },
    'json'
  )
}

// 获取标准化数据链路的
export function getstandardizationList(
  pageNum,
  pageSize,
  startTime,
  endTime,
  primaryDatasource,
  secondaryDataSource,
  primaryOrganization,
  firstOrganization,
  secondaryOrganization,
  factorOne,
  factorTwo,
  resourceId,
  abnormal,
  tache,
  direction,
  sortName,
  sortOrder,
  dataName
) {
  return http.$http.post(
    BaseUrl.getstandardizationList,
    {
      pageNum,
      pageSize,
      startTime,
      endTime,
      primaryDatasource,
      secondaryDataSource,
      primaryOrganization,
      firstOrganization,
      secondaryOrganization,
      factorOne,
      factorTwo,
      resourceId,
      abnormal,
      tache,
      direction,
      sortName,
      sortOrder,
      dataName,
    },
    'json'
  )
}

// 获取数据分发列表
export function getDistributionList(
  pageNum,
  pageSize,
  startTime,
  endTime,
  primaryDatasource,
  secondaryDataSource,
  primaryOrganization,
  firstOrganization,
  secondaryOrganization,
  factorOne,
  factorTwo,
  resourceId,
  abnormal,
  tache,
  direction,
  sortName,
  sortOrder,
  dataName
) {
  return http.$http.post(
    BaseUrl.getDistributionList,
    {
      pageNum,
      pageSize,
      startTime,
      endTime,
      primaryDatasource,
      secondaryDataSource,
      primaryOrganization,
      firstOrganization,
      secondaryOrganization,
      factorOne,
      factorTwo,
      resourceId,
      abnormal,
      tache,
      direction,
      sortName,
      sortOrder,
      dataName,
    },
    'json'
  )
}

// 接入系统的更新按钮
export function updateAccess(
  startTime,
  endTime,
  resourceId,
  tache,
  direction,
  isIssued,
  userId
) {
  return http.$http.post(
    BaseUrl.updateAccess,
    {
      startTime,
      endTime,
      resourceId,
      tache,
      direction,
      isIssued,
      userId,
    },
    'json'
  )
}

export function updateStandard(
  startTime,
  endTime,
  resourceId,
  tache,
  direction,
  userId
) {
  return http.$http.post(
    BaseUrl.updateStandard,
    {
      startTime,
      endTime,
      resourceId,
      tache,
      direction,
      userId,
    },
    'json'
  )
}

// 获取最上面数据总量
export function getDataCount(startTime, endTime, dataName) {
  return http.$http.post(
    BaseUrl.getDataCountHttp,
    {
      startTime,
      endTime,
      dataName,
    },
    'json'
  )
}

// 左侧树的刷新按钮
export function refreshTreeData(type, tache, startTime, endTime, nodeName) {
  return http.$http.post(
    BaseUrl.refreshTreeDataHttp,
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

// 获取标准化列表流向
export function getStandardDirection() {
  return http.$http.post(BaseUrl.getStandardDirectionUrl, {}, 'json')
}

// 获取接入列表流向
export function getAccessDirection() {
  return http.$http.post(BaseUrl.getAccessDirectionUrl, {}, 'json')
}

// 获取入库列表流向
export function getStorageDirection() {
  return http.$http.post(BaseUrl.getStorageDirectionUrl, {}, 'json')
}

// 获取数据分发列表流向
export function getDistributionDirection() {
  return http.$http.post(BaseUrl.getDistributionDirectionUrl, {}, 'json')
}

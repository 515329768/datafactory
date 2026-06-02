import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 获取数据库的相关信息
export function getDataBaseStatus(platFormType) {
  return http.$http.get(
    BaseUrl.getDataBaseStatusUrl,
    {
      platFormType,
    },
    'json'
  )
}

//获取数据源信息
export function getTableInfo() {
  return http.$http.get(BaseUrl.getTableInfoUrl, {}, 'json')
}

//数据总览  getDataQualitySummary
export function getDataQualitySummary() {
  return http.$http.get(BaseUrl.getDataQualitySummaryUrl, {}, 'json')
}

// 24小时使用热度
export function getDayUseHeatTop8() {
  return http.$http.get(BaseUrl.getDayUseHeatTop8Url, {}, 'json')
}

// getTreeOrganization
export function getTreeOrganization() {
  return http.$http.get(BaseUrl.getTreeOrganizationUrl, {}, 'json')
}

//数据组织的echarts图
export function getDataOrganizationEcharts() {
  return http.$http.get(BaseUrl.getDataOrganizationEchartsUrl, {}, 'json')
}

//数据资源来源echarts图  getDataOriginEcharts
export function getDataOriginEcharts() {
  return http.$http.get(BaseUrl.getDataOriginEchartsUrl, {}, 'json')
}

// 数据资源分类 echarts图 getdataLabelsEcharts
export function getdataLabelsEcharts() {
  return http.$http.get(BaseUrl.getdataLabelsEchartsUrl, {}, 'json')
}

// 全量数据排行
export function getDataFullRankingEcharts() {
  return http.$http.get(BaseUrl.getDataFullRankingEchartsUrl, {}, 'json')
}
// 实时数据排行 getDataRealTimeEcharts
export function getDataRealTimeEcharts() {
  return http.$http.get(BaseUrl.getDataRealTimeEchartsUrl, {}, 'json')
}

//  获取重点组织展示的信息
export function getDataImportantOrganizationSwiper() {
  return http.$http.get(
    BaseUrl.getDataImportantOrganizationSwiperUrl,
    {},
    'json'
  )
}

// 获取ads实时表信息
export function getDataADSRealTimeSwiper() {
  return http.$http.get(BaseUrl.getDataADSRealTimeSwiperUrl, {}, 'json')
}

// 左侧tree节点点击之后的效果
export function handleNodeClick(mainClassifyCh, primaryClassifyCh) {
  return http.$http.get(
    BaseUrl.handleNodeClickUrl,
    {
      mainClassifyCh,
      primaryClassifyCh,
    },
    'json'
  )
}

// 获取所有已选中的重点组织数据
export function getAllClassifyInformationTable() {
  return http.$http.get(BaseUrl.getAllClassifyInformationTableUrl, {}, 'json')
}

// 添加重点组织的数据 addOrganizationDialog
export function addOrganizationDialog(dataList) {
  return http.$http.post(
    BaseUrl.addOrganizationDialogUrl,
    {
      dataList,
    },
    'json'
  )
}

// 获取ads的项目名  getAdsProjectName
export function getAdsProjectName(dataBaseType, monitorType) {
  return http.$http.get(
    BaseUrl.getAdsProjectNameUrl,
    {
      dataBaseType,
      monitorType,
    },
    'json'
  )
}

// 查询功能  searchRealTable
export function searchRealTable(
  dataBaseType,
  tableName,
  monitorType,
  dataCenterId,
  dataCenterName,
  dataSourceId,
  dataSourceName
) {
  return http.$http.get(
    BaseUrl.searchRealTableUrl,
    {
      dataBaseType,
      tableName,
      monitorType,
      dataCenterId,
      dataCenterName,
      dataSourceId,
      dataSourceName,
    },
    'json'
  )
}

//  删除ads表的信息
export function delRealTableList(delDataList) {
  return http.$http.post(
    BaseUrl.delRealTableListUrl,
    {
      delDataList,
    },
    'json'
  )
}

// 添加ads表信息
export function addRealTable(dataList, monitorType) {
  return http.$http.post(
    BaseUrl.addRealTableUrl,
    {
      dataList,
      monitorType,
    },
    'json'
  )
}

/*
 * @Author: your name
 * @Date: 2024-04-25 13:15:08
 * @LastEditTime: 2026-05-19 09:44:03
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \governance\src\utils\baseUrl.js
 */
// const dev = process.env.NODE_ENV === "development";
const dev = false
// const proxyTypeCwl = dev ? "/cwl/" : `/`;
// 数据接入-数据下发
const proxyFactorygateway = dev
  ? '/reconciliationCurl/'
  : '/factorygateway/checkrelatedtask/'
// 数据质量后台程序
const proxyTypeBasicurl = dev ? '/dataquality/' : `/factorygateway/dataquality/`

// const proxyTypeBasicurl = "/dataquality/";

// // 对账明细后台程序
const proxyTypeReconciliationCurl = dev
  ? '/reconciliationCurl/'
  : `/factorygateway/reconciliation/`

// // 对账明细后台程序
const proxyTypeReconciliationCurlSh = dev
  ? '/reconciliationCurl/'
  : `/factorygateway/shreconciliation/`

// 表组织资产的相关url
const proxyTypetableOrganizationIndexCurl = dev
  ? '/tableOrganizationIndexCurl/'
  : `/factorygateway/property/`
// 数据同步报表的相关信息

const proxyDataRelationCurl = dev
  ? '/dataRelationCurl/'
  : `/factorygateway/datarelation/`
// 导航后台程序
const navBarCurl = dev ? '/navBarCurl/' : `/factorygateway/datagovernance/`

// 大屏资源服务平台后台程序
const classifyServerCurl = dev
  ? '/classifyServerCurl/classifyserver/ /'
  : `/classifyserver/interface/`
// 数据定义管理的后台程序
const dataStandardManagerCurl = dev
  ? '/dataStandardManagerCurl/'
  : `/factorygateway/datastandardmanager/`

// 数据集成
const jobCanvasCurl = dev ? '/jobCanvasCurl/' : `/factorygateway/jobmng/`

// 仓库后台程序
const dataWareHouseCurl = dev
  ? '/dataWareHouseCurl/'
  : `/factorygateway/dataresource/`

// 数据运维---告警中心后台
const dataOperationsCurl = dev
  ? '/dataOperationsCurl/'
  : `/factorygateway/dataoperations/`

// 数据处理 standardizeCfg
const standardizeCfgCurl = dev
  ? '/standardizeCfgCurl/'
  : `/factorygateway/standardizeconfig/`

// const standardizeCfgCurl = "/standardizeCfgCurl/"

// 数据处理 standardizeCfg
const phoneData = dev
  ? '/standardizeCfgCurl/'
  : `/factorygateway/standardizeconfig/standardizeCfg/`

// 数据接入
const dataAccessCfgCurl = dev
  ? '/dataAccessCfg/'
  : `/factorygateway/taskmanager/`

// 问题库管理
const problemDBCfgUrl = dev
  ? '/problemDBCfg/'
  : '/factorygateway/SynProblemDBAnalysisServer/problemDBCfg/'

// 问题库管理
// const problemDBCfgUrl = "/problemDBCfg/";

const multiModalDPCfg = dev
  ? '/multiModalDPCfg/'
  : '/factorygateway/MultiModalProcessCfgServer/multiModalDPCfg/'

const BaseUrl = {
  //网关接口
  loginInfoUrl: `/factorygateway/loginInfo`,
  logoutUrl: `/factorygateway/logout`,

  // 导航栏数据
  getNavBarUrl: `${navBarCurl}datagovernance/navbar/allNavBar`,
  getAllNavBarUrl: `${navBarCurl}datagovernance/navbar/getAllNavBar`,
  downloadUrl: `${navBarCurl}datagovernance/navbar/downloadPDF`,

  // 设置信息
  getSetUrl: `${navBarCurl}datagovernance/getThresholdConfigInitInfo`,

  //总报告页面-规则使用率
  regularUseRatio: `${proxyTypeBasicurl}dataQualityManage/HomePage/regularUseRatio`,
  //总报告页面-待确认报告统计
  unConfirmed: `${proxyTypeBasicurl}dataQualityManage/HomePage/unConfirmed`,
  //总报告页面-重检两次以上未合格数据数
  reReportMiss: `${proxyTypeBasicurl}dataQualityManage/HomePage/reReportMiss`,
  //总报告页面-检测任务状态统计
  detectionHot: `${proxyTypeBasicurl}dataQualityManage/HomePage/detectionHot`,
  //总报告页面-存储数据质量变化趋势
  dateQualityTrend: `${proxyTypeBasicurl}dataQualityManage/HomePage/dateQualityTrend`,
  getBusinessDetectionResults: `${proxyTypeBasicurl}dataQualityManage/reportManage/offline/getBusinessDetectionResults`,

  /*左侧树 */
  findAllDataResource: `${proxyTypeBasicurl}dataQualityManage/taskManage/common/findAllDataResource`,
  /*左侧树 跟新 */
  refreshAllDataResource: `${proxyTypeBasicurl}dataQualityManage/taskManage/common/refreshAllDataResource`,
  getTaskInfoByTableId: `${proxyTypeBasicurl}dataQualityManage/taskManage/getTaskInfoByTableId`,

  /**-------------------------------数据质量知识库页面---------------------------------------*/
  getDataQualityKonwledgeListUrl: `${proxyTypeBasicurl}dataQualityManage/dataConfig/getDataInfoList`,
  deleteDataQualityKonwledgeUrl: `${proxyTypeBasicurl}dataQualityManage/dataConfig/deleteDataInfo`,
  dataNameQualitySuggestionsUrl: `${proxyTypeBasicurl}dataQualityManage/dataConfig/dataInfoSuggestionByZh`,
  getOrganizeFiltersUrl: `${proxyTypeBasicurl}dataQualityManage/dataConfig/getOrganizationFilters`,
  getOriginFiltersUrl: `${proxyTypeBasicurl}dataQualityManage/dataConfig/getOriginFilters`,
  getConfigUserFiltersUrl: `${proxyTypeBasicurl}dataQualityManage/dataConfig/getConfigUserFilters`,
  importTableStandardUrl: `${proxyTypeBasicurl}dataQualityManage/dataConfig/importDataInfoList`,

  exportDataInfoListUrl: `${proxyTypeBasicurl}dataQualityManage/dataConfig/exportDataInfoList`,

  getQualityTableInfoUrl: `${proxyTypeBasicurl}dataQualityManage/dataConfig/getTableInfo`,
  getTableFieldsUrl: `${proxyTypeBasicurl}dataQualityManage/dataConfig/getTableFields`,
  getDateFormatUrl: `${proxyTypeBasicurl}dataQualityManage/dataConfig/getDateFormat`,
  saveOrUpdateConfigUrl: `${proxyTypeBasicurl}dataQualityManage/dataConfig/saveOrUpdateConfig`,
  updateTaskUrl: `${proxyTypeBasicurl}dataQualityManage/dataConfig/updateTask`,
  checkTableId: `${proxyTypeBasicurl}dataQualityManage/dataConfig/checkTableId`,
  createTask: `${proxyTypeBasicurl}dataQualityManage/dataConfig/createTask`,

  saveOrUpdateTemplate: `${proxyTypeBasicurl}dataquality/knowledge/saveOrUpdateTemplate`,
  knowledgeGetList: `${proxyTypeBasicurl}dataquality/knowledge/getList`,
  createKnowledge: `${proxyTypeBasicurl}dataquality/knowledge/createKnowledge`,
  knowledgeRefresh: `${proxyTypeBasicurl}dataquality/knowledge/refresh`,
  knowledgeImportFile: `${proxyTypeBasicurl}dataquality/knowledge/importFile`,
  knowledgeExport: `${proxyTypeBasicurl}dataquality/knowledge/export`,
  knowledgeDelete: `${proxyTypeBasicurl}dataquality/knowledge/delete`,
  knowledgeGetConfig: `${proxyTypeBasicurl}dataquality/knowledge/getConfig`,
  getCodeTable: `${proxyTypeBasicurl}dataquality/rule/getCodeTable`,
  knowledgeSaveOrUpdate: `${proxyTypeBasicurl}dataquality/knowledge/saveOrUpdate`,

  //-------------------------------数据质量核检页面---------------------------------------
  taskGetList: `${proxyTypeBasicurl}dataquality/task/getList`,
  taskGetConfig: `${proxyTypeBasicurl}dataquality/task/getConfig`,
  getDefaultAlarmConfig: `${proxyTypeBasicurl}dataquality/task/getDefaultAlarmConfig`,
  taskSaveOrUpdate: `${proxyTypeBasicurl}dataquality/task/saveOrUpdate`,
  taskDelete: `${proxyTypeBasicurl}dataquality/task/delete`,
  taskStopTask: `${proxyTypeBasicurl}dataquality/task/stopTask`,
  taskStartTask: `${proxyTypeBasicurl}dataquality/task/startTask`,
  taskStartTaskImmediate: `${proxyTypeBasicurl}dataquality/task/startTaskImmediate`,
  taskFocusOn: `${proxyTypeBasicurl}dataquality/task/focusOn`,
  taskExportReport: `${proxyTypeBasicurl}dataquality/report/exportReport`,
  taskExportDirtyData: `${proxyTypeBasicurl}dataquality/report/exportErrorData`,
  taskGetDataCenter: `${proxyTypeBasicurl}dataquality/task/getDataCenter`,
  taskGetDataResource: `${proxyTypeBasicurl}dataquality/task/getDataResource`,
  taskGetProject: `${proxyTypeBasicurl}dataquality/task/getProject`,
  taskGetTableName: `${proxyTypeBasicurl}dataquality/task/getTableName`,
  taskGetTableFields: `${proxyTypeBasicurl}dataquality/task/getTableFields`,
  getETLTaskInfoUrl: `${proxyTypeBasicurl}dataquality/task/getETLTaskInfo`,

  //-------------------------------数据质量核检执行记录---------------------------------------
  getExecuteRecord: `${proxyTypeBasicurl}dataquality/report/getExecuteRecord`,

  //-------------------------------数据质量报告---------------------------------------
  getReportByExecuteRecordId: `${proxyTypeBasicurl}dataquality/report/getReportByExecuteRecordId`,
  getReportByTaskId: `${proxyTypeBasicurl}dataquality/report/getReportByTaskId`,
  getReportByTableNameEn: `${proxyTypeBasicurl}dataquality/report/getReportByTableNameEn`,
  getRegexHistoryPassRatio: `${proxyTypeBasicurl}dataquality/report/getRegexHistoryPassRatio`,
  getUniqueHistoryPassRatio: `${proxyTypeBasicurl}dataquality/report/getUniqueHistoryPassRatio`,

  getUpdateRealTimeHistoryPassRatio: `${proxyTypeBasicurl}dataquality/report/getUpdateRealTimeHistoryPassRatio`,

  getRealTimeHistoryPassRatio: `${proxyTypeBasicurl}dataquality/report/getRealTimeHistoryPassRatio`,
  getFieldHistoryPassRatio: `${proxyTypeBasicurl}dataquality/report/getFieldHistoryPassRatio`,

  //-------------------------------错误数据---------------------------------------
  getQuotaByReportId: `${proxyTypeBasicurl}dataquality/report/getQuotaByReportId`,
  getDirtyDataById: `${proxyTypeBasicurl}dataquality/report/getDirtyDataById`,

  //-------------------------------数据质量指标管理---------------------------------------
  quotaGetList: `${proxyTypeBasicurl}dataquality/quota/getList`,
  getListForConfiging: `${proxyTypeBasicurl}dataquality/quota/getListForConfiging`,
  quotaExportUrl: `${proxyTypeBasicurl}dataquality/quota/export`,
  quotaImportFileUrl: `${proxyTypeBasicurl}dataquality/quota/importFile`,
  quotaSaveOrUpdate: `${proxyTypeBasicurl}dataquality/quota/saveOrUpdate`,
  quotaUpdateTask: `${proxyTypeBasicurl}dataquality/quota/updateTask`,
  quotaDelete: `${proxyTypeBasicurl}dataquality/quota/delete`,
  quotaGetWeight: `${proxyTypeBasicurl}dataquality/quota/getWeight`,
  quotaGetSameWord: `${proxyTypeBasicurl}dataquality/quota/getSameWord`,
  quotaGetClassification: `${proxyTypeBasicurl}dataquality/quota/getClassification`,

  //-------------------------------数据质量规则管理---------------------------------------
  ruleGetList: `${proxyTypeBasicurl}dataquality/rule/getList`,
  ruleExportUrl: `${proxyTypeBasicurl}dataquality/rule/export`,
  ruleImportFileUrl: `${proxyTypeBasicurl}dataquality/rule/importFile`,
  getLogicalRuleType: `${proxyTypeBasicurl}dataquality/rule/getLogicalRuleType`,
  getLogicalCon: `${proxyTypeBasicurl}dataquality/rule/getLogicalCon`,
  ruleSaveOrUpdate: `${proxyTypeBasicurl}dataquality/rule/saveOrUpdate`,
  ruleUpdateTask: `${proxyTypeBasicurl}dataquality/rule/updateTask`,
  ruleDelete: `${proxyTypeBasicurl}dataquality/rule/delete`,
  ruleFixedAlg: `${proxyTypeBasicurl}dataquality/rule/fixedAlg`,
  validRegex: `${proxyTypeBasicurl}dataquality/rule/validRegex`,
  validRegexWithData: `${proxyTypeBasicurl}dataquality/rule/validRegexWithData`,

  //-------------------------------规则页面---------------------------------------
  /*规则库 规则信息列表*/
  regularInfoList: `${proxyTypeBasicurl}dataQualityManage/regularManage/regularInfoList`,
  updateRelateTask: `${proxyTypeBasicurl}dataQualityManage/regularManage/updateRelateTask`,
  /*规则信息添加接口*/
  addOrModifyRegular: `${proxyTypeBasicurl}dataQualityManage/regularManage/addOrModifyRegular`,
  /*删除规则*/
  deleteRegular: `${proxyTypeBasicurl}dataQualityManage/regularManage/deleteRegular`,
  /*规则名列表接口*/
  regularNameList: `${proxyTypeBasicurl}dataQualityManage/regularManage/regularNameList`,
  /*通过输入的值获取语义下拉菜单*/
  getSemantemeName: `${proxyTypeBasicurl}dataQualityManage/regularManage/getSemanteme`,
  regularExportUrl: `${proxyTypeBasicurl}dataQualityManage/regularManage/exportFile`, //导出
  regularImportUrl: `${proxyTypeBasicurl}dataQualityManage/regularManage/importFile`, //导入
  getCodeValueList: `${proxyTypeBasicurl}dataQualityManage/regularManage/getCodeValueList`, //对应码值

  /*任务管理主页面 根据数据名模糊匹配*/
  dataResourceList: `${proxyTypeBasicurl}dataQualityManage/taskManage/dataresourceList`,
  getDwCenter: `${proxyTypeBasicurl}dataQualityManage/taskManage/common/getDwCenter`,
  getDataSourceByCenterId: `${proxyTypeBasicurl}dataQualityManage/taskManage/common/getDataSourceByCenterId`,
  getTableNameByCondition: `${proxyTypeBasicurl}dataQualityManage/taskManage/common/getTableNameByCondition`,
  getSchemaByResourceId: `${proxyTypeBasicurl}dataQualityManage/taskManage/common/getSchemaByResourceId`,
  /*任务管理主页面 模糊查询任务信息接口*/
  taskInfoList: `${proxyTypeBasicurl}dataQualityManage/taskManage/taskInfoList`,
  /*根据规则ID查找任务列表*/
  taskInfoListByReularID: `${proxyTypeBasicurl}dataQualityManage/taskManage/taskInfoListByReularID`,
  getDataInfoByIdUrl: `${proxyTypeBasicurl}dataQualityManage/dataConfig/getDataInfoById`,

  /*离线 报告*/
  /*报告总结保存或更新*/
  saveOrUpdateSummary: `${proxyTypeBasicurl}dataQualityManage/reportManage/common/saveOrUpdateSummary`,
  deleteReportSummaryByID: `${proxyTypeBasicurl}dataQualityManage/reportManage/common/deleteReportSummaryByID`,
  getReportSummaryByID: `${proxyTypeBasicurl}dataQualityManage/reportManage/common/getReportSummaryByID`,
  exportReportSummaryContent: `${proxyTypeBasicurl}dataQualityManage/reportManage/common/exportReportSummaryContent`,
  /*通过日期+数据名（即表中文名）获取报告ID*/
  getReportID: `${proxyTypeBasicurl}dataQualityManage/reportManage/offline/getReportID`,
  getReportNodeTree: `${proxyTypeBasicurl}dataQualityManage/reportManage/common/getReportNodeTree`,
  getNumberOfFieldDetection: `${proxyTypeBasicurl}dataQualityManage/reportManage/offline/getNumberOfFieldDetection`,
  /*通过数据中文名列出历史报告时间*/
  getReportTimeByTableName: `${proxyTypeBasicurl}dataQualityManage/reportManage/offline/getReportTimeByTableName`,
  /*历史唯一性数据量 柱状图*/
  historicalUniquenessCount: `${proxyTypeBasicurl}dataQualityManage/reportManage/offline/historicalUniquenessCount`,
  /*指定日期的唯一性详情*/
  uniquenessCountOfLastDetection: `${proxyTypeBasicurl}dataQualityManage/reportManage/offline/uniquenessCountOfLastDetection`,
  getDirtyData: `${proxyTypeBasicurl}dataQualityManage/reportManage/common/getDirtyData`,
  /*数据项检测*/
  fieldDetection: `${proxyTypeBasicurl}dataQualityManage/reportManage/common/fieldDetection`,
  dirtyDataExportUrl: `${proxyTypeBasicurl}dataQualityManage/reportManage/common/exportDirtyData`, //导出错误数据
  judgeExpireUrl: `${proxyTypeBasicurl}dataQualityManage/reportManage/common/judgeExpire`,

  /*获取报告左边树的节点信息*/
  getNodeInfo: `${proxyTypeBasicurl}dataQualityManage/reportManage/common/getNodeInfo`,
  /*字段检测详情表格*/
  fieldDetectionDetail: `${proxyTypeBasicurl}dataQualityManage/reportManage/common/fieldDetectionDetail`,
  /*历史合格率 zhexian图*/
  historicalPassRatio: `${proxyTypeBasicurl}dataQualityManage/reportManage/common/historicalPassRatio`,
  /* 获取业务合理性错误数据的接口 */
  getErrorData: `${proxyTypeBasicurl}dataQualityManage/reportManage/offline/getErrorData`,

  /*重检*/
  reReport: `${proxyTypeBasicurl}dataQualityManage/reportManage/offline/reReport`,
  /*合格*/
  reportPass: `${proxyTypeBasicurl}dataQualityManage/reportManage/offline/reportPass`,
  /*不合格*/
  reportMiss: `${proxyTypeBasicurl}dataQualityManage/reportManage/offline/reportMiss`,

  // 质检检测异常告警信息
  //查询告警信息
  detectionExceptionInfoList: `${proxyTypeBasicurl}dataQualityManage/detectionException/detectionExceptionInfoList`,
  //导出告警信息
  exportDetectionAlarmContentUrl: `${proxyTypeBasicurl}dataQualityManage/detectionException/exportDetectionAlarmContent`,
  detectionExceptionDataNameSuggest: `${proxyTypeBasicurl}dataQualityManage/detectionException/dataNameSuggest`,
  /*实时 报告*/
  /*接入及时性*/
  inceptRealTimeAndRecordCompletion: `${proxyTypeBasicurl}dataQualityManage/reportManage/offline/inceptRealTimeAndRecordCompletion`,

  initSearchTree: `${proxyTypeBasicurl}dataQualityManage/reportManage/initSearchTree`,
  getReportTimeByTaskID: `${proxyTypeBasicurl}dataQualityManage/reportManage/getReportTimeByTaskID`,
  exportReport: `${proxyTypeBasicurl}dataQualityManage/reportManage/exportReport`,
  deleteTask: `${proxyTypeBasicurl}dataQualityManage/taskManage/deleteTask`,
  /*配置*/
  /*数据抽样*/
  getETLJobList: `${proxyTypeBasicurl}dataQualityManage/taskManage/offlineTask/ETLJobList`,
  /*数据抽样*/
  selectETLJob: `${proxyTypeBasicurl}dataQualityManage/taskManage/offlineTask/selectETLJob`,
  /*主键唯一*/
  fieldNameList: `${proxyTypeBasicurl}dataQualityManage/taskManage/fieldNameList`,
  /*关系完整性的删除*/
  deleteRelationCompletion: `${proxyTypeBasicurl}dataQualityManage/taskManage/offlineTask/deleteRelationCompletion`,
  /*新增/修改关系完整性接口*/
  addOrUpdateRelationCompletion: `${proxyTypeBasicurl}dataQualityManage/taskManage/addOrUpdateRelationCompletion`,
  /*保存离线任务配置接口*/
  addOfflineTask: `${proxyTypeBasicurl}dataQualityManage/taskManage/offlineTask/addOfflineTask`,
  /*保存online任务配置接口*/
  addOnlineTask: `${proxyTypeBasicurl}dataQualityManage/taskManage/online/addOnlineTask`,

  /*抽样配置界面-检测节点的下拉框*/
  getAllNodes: `${proxyTypeBasicurl}dataQualityManage/taskManage/offlineTask/getAllNodes`,
  /*抽样配置-数据源下拉框*/
  getAllDataReSource: `${proxyTypeBasicurl}dataQualityManage/taskManage/offlineTask/getAllDataReSource`,
  /*关系完整性-关联字段*/
  getFields: `${proxyTypeBasicurl}dataQualityManage/taskManage/offline/getFields`,
  /*抽样配置-确定按钮*/
  // saveETLJob: `${proxyTypeBasicurl}dataQualityManage/taskManage/offlineTask/getFields`,

  addBusinessConfig: `${proxyTypeBasicurl}dataQualityManage/taskManage/offlineTask/addBusinessConfig`,

  getBusinessConfig: `${proxyTypeBasicurl}dataQualityManage/taskManage/offlineTask/getBusinessConfig`,
  deleteBusinessConfig: `${proxyTypeBasicurl}dataQualityManage/taskManage/offlineTask/deleteBusinessConfig`,
  getDataAlarmSetting: `${proxyTypeBasicurl}dataQualityManage/detectionException/getDataAlarmSetting`,
  saveOrUpdateDataAlarmSetting: `${proxyTypeBasicurl}dataQualityManage/detectionException/saveOrUpdateDataAlarmSetting`,

  /*配置 获取关系完整性list*/
  getAllRelatedCompletionByIDs: `${proxyTypeBasicurl}dataQualityManage/taskManage/online/getAllRelatedCompletionByIDs`,
  getFieldIDList: `${proxyTypeBasicurl}dataQualityManage/regularManage/getFieldIDList`,
  regularNameByFieldInfo: `${proxyTypeBasicurl}dataQualityManage/regularManage/regularNameByFieldInfo`,
  getRegularInfoByName: `${proxyTypeBasicurl}dataQualityManage/regularManage/getRegularInfoByName`,
  checkRegularName: `${proxyTypeBasicurl}dataQualityManage/regularManage/checkRegularName`,
  /*配置 回填*/
  backFill: `${proxyTypeBasicurl}dataQualityManage/taskManage/common/backFill`,
  startTask: `${proxyTypeBasicurl}dataQualityManage/taskManage/common/startTask`,
  stopTask: `${proxyTypeBasicurl}dataQualityManage/taskManage/common/stopTask`,
  startTaskIgnoreTrigger: `${proxyTypeBasicurl}dataQualityManage/taskManage/common/startTaskIgnoreTrigger`,
  getTaskStatus: `${proxyTypeBasicurl}dataQualityManage/taskManage/common/getTaskStatus`,

  // 获取数据接入列表数据
  getAccessList: `${proxyTypeReconciliationCurl}reconciliation/getAccessList`,
  // 获取数据入库列表数据
  getStorageList: `${proxyTypeReconciliationCurl}reconciliation/getStorageList`,
  // 获取数据下发列表数据
  getIssuedList: `${proxyTypeReconciliationCurl}reconciliation/getIssuedList`,
  // 获取数据分发列表数据
  getDistributionList: `${proxyTypeReconciliationCurl}reconciliation/getDistributionList`,
  // 获取数据分发列表去向过滤项数据
  getDistributionDirectionUrl: `${proxyTypeReconciliationCurl}reconciliation/getDistributionDirection`,
  //获取对账链路左侧组织tree的接口
  getTableOrganizationTree: `${proxyTypeReconciliationCurl}reconciliation/getTableOrganizationTree`,

  // 获取对账查询左侧组织tree的接口
  getTableOrganizationTreeForBill: `${proxyTypeReconciliationCurlSh}shreconciliation/getTableOrganizationTreeForBill`,

  /* 接入系统接入状况列表接口*/
  getAccessAccessStateList: `${proxyTypeReconciliationCurl}reconciliation/getAccessAccessStateList`,
  //标准化接入状况列表接口
  getStandardizationJoinUpSysList: `${proxyTypeReconciliationCurl}reconciliation/getStandardAccessStateList`,
  /*数据链路状况标准化列表接口*/
  getstandardizationList: `${proxyTypeReconciliationCurl}reconciliation/getStandardList`,
  // 数据链路状况接入列表页更新按钮
  updateAccess: `${proxyTypeReconciliationCurl}reconciliation/updateAccess`,
  //数据链路状况标准化列表页更新按钮
  updateStandard: `${proxyTypeReconciliationCurl}reconciliation/updateStandard`,
  //接入系统接入状况列表页更新按钮
  updateStandardState: `${proxyTypeReconciliationCurl}reconciliation/updateStandardState`,
  // 接入系统接入状况列表页更新
  updateAccessState: `${proxyTypeReconciliationCurl}reconciliation/updateAccessState`,

  // 获取接入链路的数据总数
  getDataCountHttp: `${proxyTypeReconciliationCurl}reconciliation/getDataCount`,

  // 数据对账的相关页面
  dataReconization: `${proxyTypeReconciliationCurl}governance/dataBilling`,
  // 对账单查询页面查询条件接入系统下拉选项
  getAccessSystemListHttp: `${proxyTypeReconciliationCurlSh}shreconciliation/getAccessSystemList`,
  // 对账查询页面接口
  getReconciliationListHttp: `${proxyTypeReconciliationCurlSh}shreconciliation/getReconciliationList`,
  // 有数据的日期集合获取
  getDataTimeListHttp: `${proxyTypeReconciliationCurlSh}shreconciliation/getDataTimeList`,
  // 对账详情
  getReconciliationDetailHttp: `${proxyTypeReconciliationCurlSh}shreconciliation/getReconciliationDetail`,
  // 左侧树的刷新按钮

  refreshTreeDataHttp: `${proxyTypeReconciliationCurl}reconciliation/refreshTableOrganizationTree`,
  // 获取标准化列表流向
  getStandardDirectionUrl: `${proxyTypeReconciliationCurl}reconciliation/getStandardDirection`,
  // 获取接入列表流向
  getAccessDirectionUrl: `${proxyTypeReconciliationCurl}reconciliation/getAccessDirection`,
  // 获取入库列表流向
  getStorageDirectionUrl: `${proxyTypeReconciliationCurl}reconciliation/getStorageDirection`,
  // 对账异常告警查询页面接口
  getReconciliationAlarmListUrl: `${proxyTypeReconciliationCurl}reconciliation/getReconciliationAlarmList`,
  // 对账异常告警查询页面接口
  exportReconciliationAlarmListUrl: `${proxyTypeReconciliationCurl}reconciliation/exportReconciliationAlarmList`,
  // 保存对账异常告警设置
  saveOrUpdateBillingAlarmSettingUrl: `${proxyTypeReconciliationCurl}reconciliation/saveOrUpdateReconciliationAlarmSetting`,
  // 获取对账异常告警设置
  getReconciliationAlarmSettingUrl: `${proxyTypeReconciliationCurl}reconciliation/getReconciliationAlarmSetting`,
  // 获取告警手机号码列表
  getAlarmPhoneNumberListUrl: `${proxyTypeReconciliationCurl}reconciliation/getAlarmPhoneNumberList`,
  // 保存告警手机号码
  saveOrUpdateAlarmPhoneNumberUrl: `${proxyTypeReconciliationCurl}reconciliation/saveOrUpdateAlarmPhoneNumber`,
  // 删除告警手机号码
  deleteAlarmPhoneNumberUrl: `${proxyTypeReconciliationCurl}reconciliation/deleteAlarmPhoneNumber`,

  //链路对账
  getLinkAccountListUrl: `${proxyTypeReconciliationCurlSh}shreconciliation/getLinkAccountList`,
  getExistsLinkBillDates: `${proxyTypeReconciliationCurlSh}shreconciliation/getExistsLinkBillDates`,

  //分发对账查询
  getDistributeBillListUrl: `${proxyTypeReconciliationCurlSh}shreconciliation/distribute/getBillList`,
  getDistributeDetaillBilUrl: `${proxyTypeReconciliationCurlSh}shreconciliation/distribute/getBillDetail`,
  getDistributeBillTimeUrl: `${proxyTypeReconciliationCurlSh}shreconciliation/distribute/getBillTime`,

  //接入时对账查询
  getInceptBillListUrl: `${proxyTypeReconciliationCurlSh}shreconciliation/incept/getBillList`,
  getInceptDetailBillUrl: `${proxyTypeReconciliationCurlSh}shreconciliation/incept/getBillDetail`,
  getInceptBillTimeUrl: `${proxyTypeReconciliationCurlSh}shreconciliation/incept/getBillTime`,

  //接入后盘点对账查询
  getInventoryBillListUrl: `${proxyTypeReconciliationCurlSh}shreconciliation/inventory/getBillList`,
  getInventoryDetailBillUrl: `${proxyTypeReconciliationCurlSh}shreconciliation/inventory/getBillDetail`,
  getInventoryBillTimeUrl: `${proxyTypeReconciliationCurlSh}shreconciliation/inventory/getBillTime`,

  // 近8天数据统计
  getRecentDailyStatisticsListUrl: `${proxyTypeReconciliationCurlSh}shreconciliation/getRecentDailyStatisticsList`,
  // 近24小时数据统计
  getRecentHourStatisticsListUrl: `${proxyTypeReconciliationCurlSh}shreconciliation/getRecentHourStatisticsList`,
  // 对账错误数据列表
  getReconciliationErrorDataUrl: `${proxyTypeReconciliationCurlSh}shreconciliation/getReconciliationErrorData`,

  //对账分析接口
  //获取对账分析列表数据接口
  getReconciliationAnalysisInfo: `${proxyTypeReconciliationCurlSh}shreconciliation/getReconciliationAnalysisList`,

  getById: `${proxyTypeReconciliationCurlSh}shreconciliation/task/getById`,
  getReconTaskPage: `${proxyTypeReconciliationCurlSh}shreconciliation/task/getReconTaskPage`, // 获取规则列表
  removeById: `${proxyTypeReconciliationCurlSh}shreconciliation/task/removeById`, //删除规则

  removeByIds: `${proxyTypeReconciliationCurlSh}shreconciliation/task/removeByIds`, // 批量删除规则
  saveOrUpdateReconTask: `${proxyTypeReconciliationCurlSh}shreconciliation/task/saveOrUpdateReconTask`, //保存规则

  updateReconStatus: `${proxyTypeReconciliationCurlSh}shreconciliation/task/updateReconStatus`, // 停用启用

  /************************************ 数据运维---告警中心 **********************************/
  getAlarmData: `${dataOperationsCurl}dataoperations/alarmcenter/getAlarmData`,

  getAlarmList: `${dataOperationsCurl}dataoperations/alarmcenter/getAlarmList`,

  /************************************ 数据运维---告警中心 **********************************/
  getDGFData: `${dataOperationsCurl}dataoperations/alarmcenter/getDGFData`,
  alarmcenterGetSelectList: `${dataOperationsCurl}dataoperations/alarmcenter/getSelectList`,
  deleteDFGData: `${dataOperationsCurl}dataoperations/alarmcenter/deleteDFGData`,
  saveDGFData: `${dataOperationsCurl}dataoperations/alarmcenter/saveDGFData`,
  updateConclusion: `${dataOperationsCurl}dataoperations/alarmcenter/updateConclusion`,
  exportDFGData: `${dataOperationsCurl}dataoperations/alarmcenter/exportDFGData`,

  /************************************ 数据运维---历史数据监控 **********************************/
  getHDMCommon: `${dataOperationsCurl}dataoperations/historyDataMonitor/getHDMCommon`,
  getHDMData: `${dataOperationsCurl}dataoperations/historyDataMonitor/getHDMData`,

  /************************************ 数据运维---数据量监控 **********************************/
  dataSumMonitorUrl: `${dataOperationsCurl}dataoperations/dataSumMonitor/getTreeAndCardData`,
  getChartDataUrl: `${dataOperationsCurl}dataoperations/dataSumMonitor/getChartData`,
  dataJitterMonitorUrl: `${dataOperationsCurl}dataoperations/dataJitterMonitor/getTreeAndCardData`,
  chartDataDJMUrl: `${dataOperationsCurl}dataoperations/dataJitterMonitor/getChartDataDJM`,
  dataPiledMonitorUrl: `${dataOperationsCurl}dataoperations/dataPiledMonitor/getTreeAndCardData`,
  chartDataDPMUrl: `${dataOperationsCurl}dataoperations/dataPiledMonitor/getChartDataDPM`,

  // 获取操作标识接口：
  getOpeType: `${dataOperationsCurl}dataoperations/getOpeType`,
  // 获取操作日志列表接口
  getOperatorLogList: `${dataOperationsCurl}dataoperations/getOperatorLogList`,
  getFilterDataList: `${dataOperationsCurl}dataoperations/getFilterDataList`,
  // --------------------------------------------------------------------------------------
  // 表组织管理的相关url
  getSummaryTableByClassifyUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/getSummaryTableByClassify`,
  getPrimaryClassifyDataListUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/getPrimaryClassifyData`,
  getSecondaryClassifyDataListUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/getSecondaryClassifyData`,
  getStorageLocationSecondaryClassifyDataListUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/getStorageLocationSecondaryClassifyData`,
  getDataLabelSecondaryClassifyDataListUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/getDataLabelSecondaryClassifyData`,
  getStorageNumUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/getStorageNum`,
  getLabelNumUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/getLabelNum`,
  getSourceStateNumUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/getSourceStateNum`,
  getDataContentUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/getDataContent`,
  exportDataContentUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/exportDataContent`,
  registerUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/register`,
  updateLifeCycleUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/updateLifeCycle`,
  updateApprovalStatusUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/updateApprovalStatus`,
  getApprovalStatusUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/getApprovalStatus`,
  refreshSourceDataUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/refreshSourceData`,
  updateObjectStateUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/updateObjectState`,
  saveTableOrganizationShowFieldUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/saveTableOrganizationShowField`,
  getTableOrganizationShowFieldUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/getTableOrganizationShowField`,
  getDetectIdUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/getDetectId`,

  //表组织资产高级检索url
  loadFieldTermsUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/tableAdvancedTerm/loadFieldTerms`,
  loadFilteredDataUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/tableAdvancedTerm/loadFilteredData`,
  //资产详情
  getTableExampleDataUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/organizationDetail/getTableExampleData`,
  getTableStructureUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/organizationDetail/getTableStructure`,
  getDataCountStatisticsUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/organizationDetail/getDataCountStatistics`,

  dateProcessDataNameSuggestUrl: `${proxyTypetableOrganizationIndexCurl}interface/searchValuePrompt`,
  getProcessListUrl: `${proxyTypetableOrganizationIndexCurl}interface/searchDataProcess`,
  getProcessSelectUrl: `${proxyTypetableOrganizationIndexCurl}interface/getAllModuleId`,

  getLifeCycleTableDataUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/lifeCycle/getLifeCycleInfo`,
  getLifeCycleTableDataFiltersUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/lifeCycle/getLifeCycleFilters`,
  updateAllValDensityUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/lifeCycle/updateAllValDensity`,
  updateBatchValDensityUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/lifeCycle/updateValDensity`,
  updateAllValDensityStatusUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/lifeCycle/getUpdateAllValDensityStatus`,
  getValDensityUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/lifeCycle/getValDensity`,
  saveValDensityUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/lifeCycle/saveValDensity`,
  //更新生命周期数据显示列
  saveLifeCycleShowFieldUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/lifeCycle/saveLifeCycleShowField`,
  //获取生命周期数据显示列
  getLifeCycleShowFieldUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/lifeCycle/getLifeCycleShowField`,

  //数据组织相关url
  //获取分类
  getSecondaryClassifyListUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/dataOrganization/getSecondaryClassifyList`,
  getSecondaryClassifyListTreetUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/dataOrganization/getSecondaryClassifyListTree`,
  //获取来源厂商
  getManufacturersUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/dataOrganization/getManufacturers`,
  //获取事权单位
  getAuthoritiesUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/dataOrganization/getAuthorities`,
  //获取数据组织内容
  getDataOrganizationUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/dataOrganization/getDataOrganization`,

  // 首页的相关信息
  getDataBaseStatusUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/getDataBaseStatus`,
  getDataQualitySummaryUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/getDataQualitySummary`,
  getDayUseHeatTop8Url: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/getDayUseHeatTop8`,
  getTreeOrganizationUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/getClassTreeList`,
  getDataOrganizationEchartsUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/getRecordsStorageByDataorganization`,
  getDataOriginEchartsUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/getRecordsStorageByDataSource`,
  getdataLabelsEchartsUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/getRecordsStorageByDataLabels`,
  getDataImportantOrganizationSwiperUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/showFoucsOrganizationFull`,
  getDataFullRankingEchartsUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/getFullDataRankingTop5`,
  getDataRealTimeEchartsUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/getIncrementalDataRankingTop5`,
  getDataADSRealTimeSwiperUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/showRealTableFull`,
  handleNodeClickUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/getClassifyInformationTable`,
  getAllClassifyInformationTableUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/getAllClassifyInformationTable`,
  addOrganizationDialogUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/insertClassifyInformationTable`,
  getAdsProjectNameUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/getProjectName`,
  searchRealTableUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/getNeedAddRealTimeTable`,
  delRealTableListUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/delRealTableMonitor`,
  addRealTableUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/addNeedTables`,
  getTableInfoUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/getTableInfo`,
  // 资产管理统计左侧树
  organizationTreeDataUrl: `${proxyTypetableOrganizationIndexCurl}dataStorageMonitoring/getTableOrganizationTreeForOrgPage`,
  //获取资产的表类型
  getTableTypeUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/getTableType`,
  // 资产管理统计列表导出
  exportOrganizationListUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/exportOrganizationList`,
  // 数据有值率报表汇总
  getDataValueRateReportUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/getDataValueRateReport`,
  // 数据有值率报表导出
  exportDataValueRateReportUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/ClassifyInterface/exportDataValueRateReport`,

  //告警异常设置
  getOrganizationAlarmSettingUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/AlarmSetting/getOrganizationAlarmSetting`,
  //告警异常设置
  saveOrUpdateOrganizationAlarmSettingUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/AlarmSetting/saveOrUpdateOrganizationAlarmSetting`,
  //更新表组织数据最大保留时间设置
  saveOverTimeAssetsSettingUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/AlarmSetting/saveOverTimeAssetsDataSetting`,
  //获取表组织数据最大保留时间设置
  getOverTimeAssetsSettingUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/AlarmSetting/getOverTimeAssetsDays`,
  //仓库信息接口
  getDataResourceUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/organizationDetail/getDataResource`,
  //家产信息接口
  // getRegisterInfoUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/organizationDetail/getRegisterInfo`,
  //数据统计信息接口
  getDataNumUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/organizationDetail/getDataNum`,
  // 获取resourceId
  getResourceIdUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/organizationDetail/getResourceId`,
  //表资产信息接口
  getTableOrganizationInfoUrl: `${proxyTypetableOrganizationIndexCurl}dataOrganizationMonitoring/organizationDetail/getTableOrganizationInfo`,

  //业务流程版本信息
  // getBusinessVersionInfoUrl: `${proxyDataRelationCurl}getDataRelation/businessVersionInfo/getBusinessVersionInfo`,
  // exportBusinessVersionInfoUrl: `${proxyDataRelationCurl}getDataRelation/businessVersionInfo/exportBusinessVersionInfo`,
  // 数据波动告警设置
  // getDataFluctuateAlarmSettingUrl: `${proxyTypetableOrganizationIndexCurl}dataFluctuateMonitoring/getDataFluctuateAlarmSetting`,
  //-----------------------------------------数据血缘模块------------------------------------------------
  //工作流监控接口
  // getBusinessNormalReportUrl: `${proxyDataRelationCurl}datarelation/workflow/monitor/getBusinessNormalReport`,
  getTaskInfoUrl: `${proxyDataRelationCurl}datarelation/workflow/detail/getTaskInfo`,
  getTaskInOutRecordUrl: `${proxyDataRelationCurl}datarelation/workflow/detail/getTaskInOutRecord`,
  getTaskLogUrl: `${proxyDataRelationCurl}datarelation/dataNormalInstance/detailPage/getTaskLog`,
  //新工作流监控接口
  getWorkflowInstanceTableUrl: `${proxyDataRelationCurl}datarelation/workflow/getWorkflowInstanceTable`,
  // 同步工作流
  queryDataSynchronizationTableUrl: `${proxyDataRelationCurl}datarelation/synWorkflow/getDataSynchronizationReport`,
  queryDataSynchronizationLogUrl: `${proxyDataRelationCurl}datarelation/synWorkflow/queryDataSynchronizationLog`,
  queryHistoryTaskLogUrl: `${proxyDataRelationCurl}datarelation/synWorkflow/queryHistoryTaskLog`,
  exportDataTableUrl: `${proxyDataRelationCurl}datarelation/synWorkflow/exportDataTable`,
  exportHistoryTaskTableUrl: `${proxyDataRelationCurl}datarelation/synWorkflow/exportHistoryTaskTable`,
  //旧版表血缘接口
  getAllBloodlineNodeUrl: `${proxyDataRelationCurl}datarelation/table/getAllBloodlineNodeUrl`,
  getOneBloodlineNodeLinkUrl: `${proxyDataRelationCurl}datarelation/table/getOneBloodlineNodeLinkUrl`,
  // getOneBloodlineNodeLinkUrl: `${proxyDataRelationCurl}datarelation/table/getRelationLinks`,
  getNextProcessByClickNodeUrl: `${proxyDataRelationCurl}datarelation/table/getNextProcessByClickNodeUrl`,
  getNextOneBloodlineNodeLinkUrl: `${proxyDataRelationCurl}datarelation/table/getNextOneBloodlineNodeLinkUrl`,
  getLocalDataBaseTypeUrl: `${proxyDataRelationCurl}datarelation/table/getLocalDataBaseType`,
  getPageBloodlineFilterUrl: `${proxyDataRelationCurl}datarelation/table/PageBloodlineFilter`,
  pageHiddenNodeUrl: `${proxyDataRelationCurl}datarelation/table/pageHiddenNode`,
  //chenfei:  新数据血缘 node 查询接口
  getAccessNodeUrl: `${proxyDataRelationCurl}datarelation/node/getAccessNode`,
  getProcessNodeUrl: `${proxyDataRelationCurl}datarelation/node/getProcessNode`,
  getInProcessNodeUrl: `${proxyDataRelationCurl}datarelation/node/getInProcessNode`,
  getAppNodeUrl: `${proxyDataRelationCurl}datarelation/node/getAppNode`,
  getNodeRelationUrl: `${proxyDataRelationCurl}datarelation/relation/getNodeRelation`,
  getSectionNodeRelationUrl: `${proxyDataRelationCurl}datarelation/relation/getSectionNodeRelation`,
  // 字段血缘接口

  //新版字段血缘
  getFieldInfoListUrl: `${proxyDataRelationCurl}datarelation/field/getFieldInfoList`,
  getSectionFieldRelationUrl: `${proxyDataRelationCurl}datarelation/field/getSectionFieldRelation`,
  // 应用血缘管理
  queryConditionSuggestionBloodUrl: `${proxyDataRelationCurl}datarelation/app/queryConditionSuggestion`,
  exportApplicationSystemErrorUrl: `${proxyDataRelationCurl}datarelation/app/exportApplicationSystemError`,
  //新应用血缘接口
  getSummaryInfoUrl: `${proxyDataRelationCurl}datarelation/app/getSummaryInfo`,
  getAppSysInfoUrl: `${proxyDataRelationCurl}datarelation/app/getAppSysInfo`,
  saveAppSysInfoUrl: `${proxyDataRelationCurl}datarelation/app/saveAppSysInfo`,
  deleteAppSysInfoUrl: `${proxyDataRelationCurl}datarelation/app/deleteAppSysInfo`,
  deleteAppSysListUrl: `${proxyDataRelationCurl}datarelation/app/deleteAppSysList`,
  getAppColumnFilterUrl: `${proxyDataRelationCurl}datarelation/app/getAppColumnFilter`,
  exportAppInfoExcelUrl: `${proxyDataRelationCurl}datarelation/app/exportAppInfoExcel`,
  exportAppTemplateExcelUrl: `${proxyDataRelationCurl}datarelation/app/exportAppTemplateExcel`,
  importAppInfoExcelUrl: `${proxyDataRelationCurl}datarelation/app/importAppInfoExcel`,
  getTableNameCnUrl: `${proxyDataRelationCurl}datarelation/app/getTableNameCn`,
  reloadAppRelationUrl: `${proxyDataRelationCurl}datarelation/app/reloadAppRelation`,

  //数据血缘缓存接口
  getPutNodeToCacheUrl: `${proxyDataRelationCurl}datarelation/cache/putNodeToCache`,
  getNodePageCacheByIdUrl: `${proxyDataRelationCurl}datarelation/cache/getNodePageCacheById`,
  delNodeCacheUrl: `${proxyDataRelationCurl}datarelation/cache/delNodeCache`,
  // 影响分析结果
  getImpactAnalysisUrl: `${proxyDataRelationCurl}datarelation/impact/getImpactAnalyseResult`,
  impactAnalysisDownloadUrl: `${proxyDataRelationCurl}datarelation/impactAnalysis/downloadExcel`,
  exportImpactAnalyseExcel: `${proxyDataRelationCurl}datarelation/impact/exportImpactAnalyseExcel`,

  //---------------------------------------问题追踪-------------------------------------
  getTableExceptionTrackListUrl: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/findExceptionTrackList`,
  exportExceptionTrackInfoUrl: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/exportExceptionTrackList`,
  exceptionTrackDataNameSuggest: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/suggestName`,
  saveOrUpdateAuditUrl: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/saveOrUpdateAudit`,
  exceptionTrackProcessDataNameSuggest: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/detailSuggestName`,
  selectTriggerProcessDataName: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/updateAdviceType`,
  getTableExceptionTrackProcessListUrl: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/findExceptionTrackDetailList`,
  exportExceptionTrackProcessInfoUrl: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/exportExceptionTrackDetailList`,
  getprocessMethodsUrl: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/getGovernMethod`,
  getTrackInfoUrl: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/findAuditInfo`,
  getWaitListUrl: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/getHistoryAlarmRecord`,
  getprocessAdviceUrl: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/getHandleAdviceType`,
  clearSelectedUrl: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/clearAlarmItem`,
  saveTrackFormDataUrl: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/saveOrUpdateGovern`,
  getHistoryProcessListUrl: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/getHistoryProcessList`,
  overProcessHandlerUrl: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/cancelProcess`,
  overWorkHandlerUrl: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/cancelWork`,
  clearAllAlarmException: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/clearAllAlarmException`,

  //----------------------------------------业务问题汇总----------------------------------------------
  deleteBusinessQuestion: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/deleteBusinessQuestion`,
  saveOrUpdateBusinessQuestion: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/saveOrUpdateBusinessQuestion`,
  findBusinessQuestionList: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/findBusinessQuestionList`,
  suggestionBusinessQuestionName: `${proxyTypeBasicurl}dataQualityManage/exceptionTrack/suggestionBusinessQuestionName`,

  //---------------------------------------指南页面-------------------------------------
  getInstructionsTreeNodesUrl: `${navBarCurl}datagovernance/createInstructionsTreeNodes`,
  getEditerContentFromNodeUrl: `${navBarCurl}datagovernance/getInstructionsContent`,
  updateInstructionsContentUrl: `${navBarCurl}datagovernance/updateInstructionsContent`,
  addInstructionsNameUrl: `${navBarCurl}datagovernance/addInstructionsName`,
  deleteInstructionsUrl: `${navBarCurl}datagovernance/deleteInstructions`,
  updateInstructionsNameUrl: `${navBarCurl}datagovernance/updateInstructionsName`,
  exportEditerContentUrl: `${navBarCurl}datagovernance/exportToHtml`,
  importEditorUrl: `${navBarCurl}datagovernance/wordToHtml`,

  //---------------------------------------数据大屏页面-------------------------------------
  getRefreshIntervalUrl: `${navBarCurl}datagovernance/largeScreen/getRefreshInterval`,
  getDataAccessSurveyUrl: `${navBarCurl}datagovernance/largeScreen/getDataInceptStatistics`,
  getDataAccessNodeUrl: `${navBarCurl}datagovernance/largeScreen/getInceptNodeStatistics`,
  getDataAccessWeekIncreaseUrl: `${navBarCurl}datagovernance/largeScreen/getInceptRecentStatistics`,
  getConfigInfoStatisticsUrl: `${navBarCurl}datagovernance/largeScreen/getDataHandleStatistics`,
  getHandleNodeStatisticsUrl: `${navBarCurl}datagovernance/largeScreen/getHandleNodeStatistics`,
  getDataChangingTrendUrl: `${navBarCurl}datagovernance/largeScreen/getHandleRecentStatistics`,
  getDataCenterStatisticsUrl: `${navBarCurl}datagovernance/largeScreen/getDataCenterStatistics`,
  getPrimaryClassifyStatisticsUrl: `${navBarCurl}datagovernance/largeScreen/getPrimaryClassifyStatistics`,
  getSecondClassifyStatisticsUrl: `${navBarCurl}datagovernance/largeScreen/getSecondClassifyStatistics`,
  getThirdClassifyStatisticsUrl: `${navBarCurl}datagovernance/largeScreen/getThirdClassifyStatistics`,
  getPropertyLargeScreenDataForXJ: `${navBarCurl}datagovernance/largeScreen/getPropertyLargeScreenDataForXJ`,
  getAllBloodCountUrl: `${proxyDataRelationCurl}getDataRelation/api/externalInterfce/getAllBloodCount`,
  getExceptionAlarmUrl: `${proxyTypeBasicurl}dataQualityManage/internalService/getExceptionAlarm`,
  getReportScoreUrl: `${proxyTypeBasicurl}dataQualityManage/internalService/getReportScore`,
  getStandardStatisticsUrl: `${navBarCurl}datagovernance/largeScreen/getStandardStatistics`,
  getQualityGovernStatisticsUrl: `${navBarCurl}datagovernance/largeScreen/getQualityGovernStatistics`,
  getAssetOverViewUrl: `${classifyServerCurl}assetOverView`,
  geDataSharingUrl: `${classifyServerCurl}dataSharing`,
  getDataServiceUrl: `${classifyServerCurl}dataService`,

  //---------------------------------------审批中心页面-------------------------------------
  getDoingAffairListUrl: `${navBarCurl}datagovernance/process/getDoingAffairList`,
  getOperationTypeDataUrl: `${navBarCurl}datagovernance/process/getOperationTypeData`,
  callbackAffairUrl: `${navBarCurl}datagovernance/process/callbackAffair`,
  endAffairUrl: `${navBarCurl}datagovernance/process/endAffair`,
  getDoneAffairListUrl: `${navBarCurl}datagovernance/process/getDoneAffairList`,
  getToDoAffairListUrl: `${navBarCurl}datagovernance/process/getToDoAffairList`,

  //---------------------------------------数据定义管理页面-------------------------------------
  getStandardPrimaryClassifyDataUrl: `${dataStandardManagerCurl}dataStandardManager/getPrimaryClassifyData`,
  getStandardSecondaryClassifyDataUrl: `${dataStandardManagerCurl}dataStandardManager/getSecondaryClassifyData`,
  getStandardThreeClassifyDataUrl: `${dataStandardManagerCurl}dataStandardManager/getThreeClassifyData`,
  getResourceStatusUrl: `${dataStandardManagerCurl}dataStandardManager/getResourceStatus`,
  getStandardPrimarySummaryTableUrl: `${dataStandardManagerCurl}dataStandardManager/searchSummaryTable`,
  downloadSummaryTableExcelUrl: `${dataStandardManagerCurl}dataStandardManager/downloadSummaryTableExcel`,
  queryConditionSuggestionUrl: `${dataStandardManagerCurl}dataStandardManager/queryConditionSuggestion`,
  checkDataCommonConfigByTableIdUrl: `${dataStandardManagerCurl}dataStandardManager/checkDataCommonConfigByTableId`,
  refreshCreateTableUrl: `${dataStandardManagerCurl}dataStandardManager/refreshCreateTable`,

  refreshCreateTableOneTableUrl: `${dataStandardManagerCurl}dataStandardManager/refreshCreateTableOneTable`,

  sourceRelationShipDataGetUrl: `${dataStandardManagerCurl}dataStandardManager/sourceRelationShipDataGet`,
  objectStatusEditUrl: `${dataStandardManagerCurl}dataStandardManager/batchOperation/objectStatusEdit`,
  objectClassifyEditUrl: `${dataStandardManagerCurl}dataStandardManager/batchOperation/objectClassifyEdit`,
  downloadObjectInfo: `${dataStandardManagerCurl}dataStandardManager/downloadObjectInfo`,
  downloadObjectInfoSql: `${dataStandardManagerCurl}dataStandardManager/downloadObjectInfoSql`,
  importStandardExcel: `${dataStandardManagerCurl}dataStandardManager/importStandardExcel`,

  //---------------------------------------公共数据项管理页面-------------------------------------
  searchGroupName: `${dataStandardManagerCurl}dataStandardManager/publicData/searchGroupName`,
  deleteOnePublicDataGroup: `${dataStandardManagerCurl}dataStandardManager/publicData/deleteOnePublicDataGroup`,
  searchPublicDataByGroupName: `${dataStandardManagerCurl}dataStandardManager/publicData/searchPublicDataByGroupName`,
  searchDeterminerNameList: `${dataStandardManagerCurl}dataStandardManager/fieldDeterminer/searchDeterminerNameList`,
  searchFieldChineseList: `${dataStandardManagerCurl}dataStandardManager/publicData/searchFieldChineseList`,
  addOrUpdateOnePublicData: `${dataStandardManagerCurl}dataStandardManager/publicData/addOrUpdateOnePublicData`,
  importPublicDataFieldExcel: `${dataStandardManagerCurl}dataStandardManager/publicData/importPublicDataFieldExcel`,
  downloadPublicDataExcel: `${dataStandardManagerCurl}dataStandardManager/publicData/downloadPublicDataExcel`,

  //---------------------------------------建表信息管理页面-------------------------------------
  searchTableInfo: `${dataStandardManagerCurl}dataStandardManager/searchTableInfo`,
  getTableBuldingManageFilterInfo: `${dataStandardManagerCurl}dataStandardManager/getFilterInfo`,
  updateImportFlag: `${dataStandardManagerCurl}dataStandardManager/updateImportFlag`,
  getRefreshCreateTableStatus: `${dataStandardManagerCurl}dataStandardManager/getRefreshCreateTableStatus`,
  getStandardDataSet: `${dataStandardManagerCurl}dataStandardManager/getStandardDataSet`,
  getStandardDataItem: `${dataStandardManagerCurl}dataStandardManager/getStandardDataItem`,
  getTableBuldingManageDataResource: `${dataStandardManagerCurl}dataStandardManager/getDataResource`,
  getStoreTypeList: `${dataStandardManagerCurl}dataStandardManager/getStoreTypeList`,
  getProjectNameList: `${dataStandardManagerCurl}dataStandardManager/getProjectNameList`,
  getDetectedTableList: `${dataStandardManagerCurl}dataStandardManager/getDetectedTableList`,
  getDetectedFieldInfo: `${dataStandardManagerCurl}dataStandardManager/getDetectedFieldInfo`,
  saveCreateTableInfo: `${dataStandardManagerCurl}dataStandardManager/saveCreateTableInfo`,
  getCreateTableInfo: `${dataStandardManagerCurl}dataStandardManager/getCreateTableInfo`,
  deleteObjectStoreUrl: `${dataStandardManagerCurl}dataStandardManager/deleteObjectStore`,
  downloadObjectStoreInfoUrl: `${dataStandardManagerCurl}dataStandardManager/downloadObjectStoreInfo`,

  // 数据对账
  getDataReconciliationListUrl: `${proxyTypeReconciliationCurl}reconciliation/getDataReconciliationList`,
  exportDataReconciliationListUrl: `${proxyTypeReconciliationCurl}reconciliation/exportDataReconciliationList`,
  getCurrentBillStatisticsUrl: `${proxyTypeReconciliationCurl}reconciliation/getCurrentBillStatistics`,
  getHistoryBillStatisticsUrl: `${proxyTypeReconciliationCurl}reconciliation/getHistoryBillStatistics`,
  getAccessDataCountUrl: `${proxyTypeReconciliationCurl}reconciliation/getAccessDataCount`,
  getDataReconciliationDetailListUrl: `${proxyTypeReconciliationCurl}reconciliation/getDataReconciliationDetailList`,
  exportDataReconciliationDetailListUrl: `${proxyTypeReconciliationCurl}reconciliation/exportDataReconciliationDetailList`,

  //---------------------------------------资产大屏页面-------------------------------------
  getPropertyRefreshIntervalUrl: `${navBarCurl}datagovernance/largeScreen/getRefreshInterval`,
  getProvinceNameUrl: `${navBarCurl}datagovernance/largeScreen/getProvinceName`,
  getPropertyLargeScreenDataUrl: `${navBarCurl}datagovernance/largeScreen/getPropertyLargeScreenData`,
  getPropertyLargeScreenDataForNB: `${navBarCurl}datagovernance/largeScreen/getPropertyLargeScreenDataForNB`,
  getG6MockData: `${navBarCurl}datagovernance/largeScreen/getG6MockData`,

  //---------------------------------------语义管理页面-------------------------------------
  getSemanticTableManageUrl: `${dataStandardManagerCurl}dataStandardManager/semanticTableManage`,
  addOneSemanticManageUrl: `${dataStandardManagerCurl}dataStandardManager/addOneSemanticManage`,
  delAllSemanticManageUrl: `${dataStandardManagerCurl}dataStandardManager/delAllSemanticManage`,
  delOneSemanticManageUrl: `${dataStandardManagerCurl}dataStandardManager/delOneSemanticManage`,
  semanticTableExportUrl: `${dataStandardManagerCurl}dataStandardManager/semanticTableExport`,
  uploadSemanticFileUrl: `${dataStandardManagerCurl}dataStandardManager/uploadSemanticFile`,
  getMetadataDefineTableBySameidUrl: `${dataStandardManagerCurl}dataStandardManager/getMetadataDefineTableBySameid`,
  downSemanticTableTemplateFileUrl: `${dataStandardManagerCurl}dataStandardManager/downSemanticTableTemplateFile`,

  //---------------------------------------元素集管理页面-------------------------------------
  getMetadataDefineTableUrl: `${dataStandardManagerCurl}dataStandardManager/getMetadataDefineTable`,

  metadataDefineExportUrl: `${dataStandardManagerCurl}dataStandardManager/metadataDefineExport`,

  getCodeValTableOldUrl: `${dataStandardManagerCurl}dataStandardManager/codeValTableOld`,
  metadataExportFieldCodeValUrl: `${dataStandardManagerCurl}dataStandardManager/metadataExportFieldCodeVal`,

  //---------------------------------------元素代码集页面-------------------------------------
  getCodeTableUrl: `${dataStandardManagerCurl}dataStandardManager/codeTable`,
  delAllSelectCodeUrl: `${dataStandardManagerCurl}dataStandardManager/delAllSelectCode`,
  delCodeTableUrl: `${dataStandardManagerCurl}dataStandardManager/delCodeTable`,

  getCodeValTableUrl: `${dataStandardManagerCurl}dataStandardManager/codeValTable`,
  addOneCodeValMessageUrl: `${dataStandardManagerCurl}dataStandardManager/addOneCodeValMessage`,
  getCodeValIdListUrl: `${dataStandardManagerCurl}dataStandardManager/getCodeValIdList`,
  downElementCodeTemplateFileUrl: `${dataStandardManagerCurl}dataStandardManager/downElementCodeTemplateFile`,
  uploadCodeValXlsFileUrl: `${dataStandardManagerCurl}dataStandardManager/uploadCodeValXlsFile`,
  downloadStandardDictionaryFieldExcelUrl: `${dataStandardManagerCurl}dataStandardManager/downloadStandardDictionaryFieldExcel`,

  //---------------------------------------单位机构管理-------------------------------------
  unitOrganizationTree: `${dataStandardManagerCurl}dataStandardManager/unitOrganization/searchLeftTree`,
  searchUnitOrganizationTable: `${dataStandardManagerCurl}dataStandardManager/unitOrganization/searchUnitOrganizationTable`,
  deleteOneUnitOrganization: `${dataStandardManagerCurl}dataStandardManager/unitOrganization/deleteOneUnitOrganization`,
  downloadUnitOrganization: `${dataStandardManagerCurl}dataStandardManager/unitOrganization/downloadUnitOrganization`,
  getAreaInfo: `${dataStandardManagerCurl}dataStandardManager/unitOrganization/getAreaInfo`,
  addOneUnitOrganization: `${dataStandardManagerCurl}dataStandardManager/unitOrganization/addOneUnitOrganization`,
  updateOneUnitOrganization: `${dataStandardManagerCurl}dataStandardManager/unitOrganization/updateOneUnitOrganization`,
  getLevelFilterObjectUrl: `${dataStandardManagerCurl}dataStandardManager/unitOrganization/getFilterObject`,

  //---------------------------------------原始字典管理-------------------------------------
  originalDictionaryTree: `${dataStandardManagerCurl}dataStandardManager/originalDictionary/getLeftTreeInfo`,
  searchDictionaryByIdAndName: `${dataStandardManagerCurl}dataStandardManager/originalDictionary/searchDictionaryByIdAndName`,
  searchValtextInfo: `${dataStandardManagerCurl}dataStandardManager/commonData/searchValtextInfo`,
  searchDictionaryListInfo: `${dataStandardManagerCurl}dataStandardManager/originalDictionary/searchDictionaryListInfo`,
  addOrUpdateOneOriginalDictionary: `${dataStandardManagerCurl}dataStandardManager/originalDictionary/addOrUpdateOneOriginalDictionary`,
  deleteOneOriginalDictionary: `${dataStandardManagerCurl}dataStandardManager/originalDictionary/deleteOneOriginalDictionary`,
  searchDictionaryValueListByCodeId: `${dataStandardManagerCurl}dataStandardManager/originalDictionary/searchDictionaryValueListByCodeId`,
  downloadDictionaryFieldExcel: `${dataStandardManagerCurl}dataStandardManager/originalDictionary/downloadDictionaryFieldExcel`,
  importDictionaryFieldExcel: `${dataStandardManagerCurl}dataStandardManager/originalDictionary/importDictionaryFieldExcel`,
  downloadDictionaryExcelTemplate: `${dataStandardManagerCurl}dataStandardManager/originalDictionary/downloadDictionaryExcelTemplate`,
  getOriginalDictionaryNameListUrl: `${dataStandardManagerCurl}dataStandardManager/originalDictionary/getOriginalDictionaryNameList`,

  //---------------------------------------数据作业--数据定义页面-------------------------------------
  searchDataDefinitionTable: `${dataStandardManagerCurl}dataStandardManager/dataDefinition/searchDataDefinitionTable`,

  //---------------------------------------数据标准定义页面-------------------------------------
  resourceManageObjectDetailUrl: `${dataStandardManagerCurl}dataStandardManager/resourceManageObjectDetail`,
  getDataResourceInformationUrl: `${dataStandardManagerCurl}dataStandardManager/getDataResourceInformation`,
  sourceRelationShipDataGet: `${dataStandardManagerCurl}dataStandardManager/sourceRelationShipDataGet`,
  resourceManageObjectFieldUrl: `${dataStandardManagerCurl}dataStandardManager/resourceManageObjectField`,
  getAllFieldClassListUrl: `${dataStandardManagerCurl}dataStandardManager/getAllFieldClassList`,
  getGadsjFieldByTextUrl: `${dataStandardManagerCurl}dataStandardManager/synlteField/getGadsjFieldByText`,
  searchFieldSecurityLevelUrl: `${dataStandardManagerCurl}dataStandardManager/searchFieldSecurityLevelList`,
  getGadsjFieldByText: `${dataStandardManagerCurl}dataStandardManager/synlteField/getGadsjFieldByText`,
  searchSynlteFieldById: `${dataStandardManagerCurl}dataStandardManager/synlteField/searchSynlteFieldById`,
  addTableColumnByEtlUrl: `${dataStandardManagerCurl}dataStandardManager/addTableColumnByEtl`,
  initSourceFieldTableUrl: `${dataStandardManagerCurl}dataStandardManager/initSourceFieldTable`,
  getDataSetDetectSimilarResultUrl: `${dataStandardManagerCurl}dataStandardManager/dataDefinition/getDataSetDetectSimilarResult`,
  searchAllDataSetStandard: `${dataStandardManagerCurl}dataStandardManager/dataDefinition/searchAllDataSetStandard`,
  searchDictionaryList: `${dataStandardManagerCurl}dataStandardManager/searchDictionaryList`,
  getDataCenterUrl: `${dataStandardManagerCurl}dataStandardManager/getDataCenter`,
  getDataPlatFormTypeVueUrl: `${dataStandardManagerCurl}dataStandardManager/dbManager/getDataPlatFormTypeVue`,
  getDataResourceInfoUrl: `${dataStandardManagerCurl}dataStandardManager/getDataResourceNameByCenterId`,
  getSchemaApprovedUrl: `${dataStandardManagerCurl}dataStandardManager/getSchemaApproved`,
  getPartitionType: `${dataStandardManagerCurl}dataStandardManager/dbManager/getPartitionType`,
  getDataSetMapping: `${dataStandardManagerCurl}dataStandardManager/dataDefinition/getDataSetMapping`,
  getObjectRelation: `${dataStandardManagerCurl}dataStandardManager/dataDefinition/getObjectRelation`,
  dataFieldMapping: `${dataStandardManagerCurl}dataStandardManager/dataDefinition/dataFieldMapping`,
  getColumnNameList: `${dataStandardManagerCurl}dataStandardManager/dataDefinition/getColumnNameList`,
  saveResourceManageTableUrl: `${dataStandardManagerCurl}dataStandardManager/saveResourceManageTable`,
  buildTable: `${dataStandardManagerCurl}dataStandardManager/dbManager/buildTable`,
  createHuaWeiTable: `${dataStandardManagerCurl}dataStandardManager/dbManager/createHuaWeiTable`,

  //---------------------------------------数据格式定义页面-------------------------------------
  requestDataHandleUrl: `${dataStandardManagerCurl}dataStandardManager/requestDataHandle`,
  getOrtherPageUrlUrl: `${dataStandardManagerCurl}dataStandardManager/getOrtherPageUrl`,
  getJumpOrthePageUrl: `${dataStandardManagerCurl}dataStandardManager/getJumpOrthePage`,
  getPageUrlUrl: `${dataStandardManagerCurl}dataStandardManager/getPageUrl`,
  getAllStandardFieldJsonUrl: `${dataStandardManagerCurl}dataStandardManager/getAllStandardFieldJson`,
  checTableNamekIsExitUrl: `${dataStandardManagerCurl}dataStandardManager/checTableNamekIsExit`,
  getNewSourceIdByIdUrl: `${dataStandardManagerCurl}dataStandardManager/getNewSourceIdById`,
  getOrganizationTableIdUrl: `${dataStandardManagerCurl}dataStandardManager/getOrganizationTableId`,
  getEnFlagByChnTypeUrl: `${dataStandardManagerCurl}dataStandardManager/getEnFlagByChnType`,
  getCommonColumnUrl: `${dataStandardManagerCurl}dataStandardManager/dbManager/getCommonColumn`,
  getCreateAddColumnModelUrl: `${dataStandardManagerCurl}dataStandardManager/createAddColumnModel`,
  getSensitivityLevelSelectUrl: `${dataStandardManagerCurl}dataStandardManager/getSensitivityLevelSelect`,
  getDataBaseTypeUrl: `${dataStandardManagerCurl}dataStandardManager/getDataBaseType`,
  getAddColumnByInputUrl: `${dataStandardManagerCurl}dataStandardManager/getAddColumnByInput`,
  getSourceRelationDataUrl: `${dataStandardManagerCurl}dataStandardManager/getSourceRelationData`,
  queryTableIsExistUrl: `${dataStandardManagerCurl}dataStandardManager/queryTableIsExist`,
  getResourceTableDataUrlUrl: `${dataStandardManagerCurl}dataStandardManager/getResourceTableDataUrl`,
  getResourceManageByApprovalIdUrl: `${dataStandardManagerCurl}dataStandardManager/getResourceManageByApprovalId`,
  getCreateTableInfoUrl: `${dataStandardManagerCurl}dataStandardManager/getTableInfo`,
  getTableRegisterUrlUrl: `${dataStandardManagerCurl}dataStandardManager/getTableRegisterUrl`,
  columnCorrespondClickUrl: `${dataStandardManagerCurl}dataStandardManager/dbManager/columnCorrespondClick`,
  showCreateTableSqlUrl: `${dataStandardManagerCurl}dataStandardManager/dbManager/showCreateTableSql`,
  createHuaWeiTableUrl: `${dataStandardManagerCurl}dataStandardManager/dbManager/createHuaWeiTable`,
  getIsExitsFiledMessageUrl: `${dataStandardManagerCurl}dataStandardManager/getIsExitsFiledMessage`,
  saveFieldComparisonUrl: `${dataStandardManagerCurl}dataStandardManager/saveFieldComparison`,
  buildTableUrl: `${dataStandardManagerCurl}dataStandardManager/dbManager/buildTable`,
  getFirstClassModeByMainUrl: `${dataStandardManagerCurl}dataStandardManager/getFirstClassModeByMain`,
  getSecondaryClassLayuiUrl: `${dataStandardManagerCurl}dataStandardManager/getSecondaryClassLayui`,
  createObjectTableSuggestUrl: `${dataStandardManagerCurl}dataStandardManager/createObjectTableSuggest`,
  getSysToSelectUrl: `${dataStandardManagerCurl}dataStandardManager/getSysToSelect`,
  getAllDataBaseByUrlUrl: `${dataStandardManagerCurl}dataStandardManager/getAllDataBaseByUrl`,
  getTableInfoForStandardUrl: `${dataStandardManagerCurl}dataStandardManager/getTableInfoForStandard`,
  getAllClassifyLayuiUrl: `${dataStandardManagerCurl}dataStandardManager/getAllClassifyLayui`,
  getOrganizationRelationByTableNameUrl: `${dataStandardManagerCurl}dataStandardManager/getOrganizationRelationByTableName`,
  getSourceFieldColumnListUrl: `${dataStandardManagerCurl}dataStandardManager/getSourceFieldColumnList`,
  getAllStandardTableCreatedListUrl: `${dataStandardManagerCurl}dataStandardManager/dbManager/getAllStandardTableCreatedList`,
  getOrganizationDetailUrlUrl: `${dataStandardManagerCurl}dataStandardManager/getOrganizationDetailUrl`,
  getColumnTypeUrl: `${dataStandardManagerCurl}dataStandardManager/dbManager/getColumnType`,
  getCreatedFieldComparisionUrl: `${dataStandardManagerCurl}dataStandardManager/getCreatedFieldComparision`,
  editImportFlagSaveUrl: `${dataStandardManagerCurl}dataStandardManager/editImportFlagSave`,
  getTableNameApprovedSearchUrl: `${dataStandardManagerCurl}dataStandardManager/getTableNameApprovedSearch`,
  objectFieldEditUrl: `${dataStandardManagerCurl}dataStandardManager/batchOperation/objectFieldEdit`,
  checkTaskInfoBySourceIdUrl: `${dataStandardManagerCurl}dataStandardManager/checkTaskInfoBySourceId`,
  skipNewTaskUrl: `${dataStandardManagerCurl}dataStandardManager/skipNewTask`,
  getDeterminerNameListUrl: `${dataStandardManagerCurl}dataStandardManager/fieldDeterminer/searchDeterminerNameList`,
  searchSecurityLevelUrl: `${dataStandardManagerCurl}dataStandardManager/searchSecurityLevel`,
  getDefaultXZQHUrl: `${dataStandardManagerCurl}dataStandardManager/getDefaultXZQH`,
  searchObjectBySourceIdUrl: `${dataStandardManagerCurl}dataStandardManager/searchObjectBySourceId`,
  downloadTemplateUrl: `${dataStandardManagerCurl}dataStandardManager/downloadFieldsTempExcel`,
  uploadFileObjectFieldUrl: `${dataStandardManagerCurl}dataStandardManager/aynsisFileInfo`,

  //---------------------------------------地标码管理页面-------------------------------------
  getCreateDMZDZWMTreeUrl: `${dataStandardManagerCurl}dataStandardManager/createDMZDZWMTree`,
  getDmzdzwmQueryUrl: `${dataStandardManagerCurl}dataStandardManager/getDmzdzwm`,
  getCodeTableQueryUrl: `${dataStandardManagerCurl}dataStandardManager/getCodeTableByDmzd`,

  importRegionalCodeDataUrl: `${dataStandardManagerCurl}dataStandardManager/importRegionalCodeData`,
  exportFormworkUrl: `${dataStandardManagerCurl}dataStandardManager/exportFormwork`,

  getCodeValTableListUrl: `${dataStandardManagerCurl}dataStandardManager/getCodeValTable`,
  getDmmcQueryUrl: `${dataStandardManagerCurl}dataStandardManager/getDmmc`,

  codeValTableBtnExportUrl: `${dataStandardManagerCurl}dataStandardManager/CodeValTableBtnExport`,
  codeValTableDeleteUrl: `${dataStandardManagerCurl}dataStandardManager/deleteCodeValTable`,
  updateDMAndDMMCUrl: `${dataStandardManagerCurl}dataStandardManager/updateDMAndDMMC`,
  getDetectedTablesNameInfoUrl: `${dataStandardManagerCurl}dataStandardManager/getDetectedTablesNameInfo`,

  //---------------------------------------国标码管理页面-------------------------------------
  createNationalCodeTableTreeUrl: `${dataStandardManagerCurl}dataStandardManager/createNationalCodeTableTree`,
  getCodeTextsQueryUrl: `${dataStandardManagerCurl}dataStandardManager/getCodeTexts`,
  getFieldCodeTableQueryUrl: `${dataStandardManagerCurl}dataStandardManager/getCodeTableByCodeId`,
  getFieldCodeValTableUrl: `${dataStandardManagerCurl}dataStandardManager/getFieldCodeValTable`,
  getValTextQueryUrl: `${dataStandardManagerCurl}dataStandardManager/getValText`,
  exportFieldCodeValBtnExportUrl: `${dataStandardManagerCurl}dataStandardManager/FieldCodeValBtnExport`,

  //---------------------------------------资源标签管理页面-------------------------------------
  getLabelTreeDataUrl: `${dataStandardManagerCurl}dataStandardManager/labelManage/getLabelTreeData`,
  getLabelManageDataUrl: `${dataStandardManagerCurl}dataStandardManager/labelManage/getLabelManageData`,
  getLabelTypeListUrl: `${dataStandardManagerCurl}dataStandardManager/labelManage/getLabelTypeList`,
  getClassidTypeListUrl: `${dataStandardManagerCurl}dataStandardManager/labelManage/getClassidTypeList`,
  delLabelByIdUrl: `${dataStandardManagerCurl}dataStandardManager/labelManage/delLabelById`,
  downloadLabelsTableExcelUrl: `${dataStandardManagerCurl}dataStandardManager/labelManage/downloadLabelsTableExcel`,
  importLabelsTableExcelUrl: `${dataStandardManagerCurl}dataStandardManager/labelManage/importLabelsTableExcel`,
  exportLabelsErrorMessageUrl: `${dataStandardManagerCurl}dataStandardManager/labelManage/exportLabelsErrorMessage`,
  downloadTemplateTagExcelUrl: `${dataStandardManagerCurl}dataStandardManager/labelManage/downloadTemplateExcel`,
  addUpdateLabelManageDataUrl: `${dataStandardManagerCurl}dataStandardManager/labelManage/addUpdateLabelManageData`,
  getLabelCodeByLevelUrl: `${dataStandardManagerCurl}dataStandardManager/labelManage/getLabelCodeByLevel`,
  getLabelSelectByClassIdUrl: `${dataStandardManagerCurl}dataStandardManager/labelManage/getLabelSelectByClassId`,
  getLabelManageByLabelCodeUrl: `${dataStandardManagerCurl}dataStandardManager/labelManage/getLabelManageByLabelCode`,
  getLabelTotalListUrl: `${dataStandardManagerCurl}dataStandardManager/labelManage/getLabelTotal`,
  checkLabelCodeIsExistUrl: `${dataStandardManagerCurl}dataStandardManager/labelManage/checkLabelCodeIsExist`,

  //---------------------------------------限定词管理页面-------------------------------------
  getfieldDeterminerUrl: `${dataStandardManagerCurl}dataStandardManager/fieldDeterminer/searchTable`,
  getFilterObjectUrl: `${dataStandardManagerCurl}dataStandardManager/fieldDeterminer/getFilterObject`,
  addOneDataUrl: `${dataStandardManagerCurl}dataStandardManager/fieldDeterminer/addOneData`,
  upOneDataUrl: `${dataStandardManagerCurl}dataStandardManager/fieldDeterminer/upOneData`,
  updateDeterminerStateUrl: `${dataStandardManagerCurl}dataStandardManager/fieldDeterminer/updateDeterminerState`,
  getDNameByChineseUrl: `${dataStandardManagerCurl}dataStandardManager/fieldDeterminer/getDNameByChinese`,
  getDeterminerIdUrl: `${dataStandardManagerCurl}dataStandardManager/fieldDeterminer/getDeterminerId`,
  checkIsDeactivateUrl: `${dataStandardManagerCurl}dataStandardManager/fieldDeterminer/checkIsDeactivate`,

  //---------------------------------------数据元管理页面-------------------------------------
  searchAllTableUrl: `${dataStandardManagerCurl}dataStandardManager/synlteField/searchAllTable`,
  getFilterFieldObjectUrl: `${dataStandardManagerCurl}dataStandardManager/synlteField/getFilterObject`,
  getSearchNameSuggestUrl: `${dataStandardManagerCurl}dataStandardManager/synlteField/getSearchNameSuggest`,
  delObjectByFieldIdUrl: `${dataStandardManagerCurl}dataStandardManager/synlteField/delObjectByFieldId`,
  addObjectUrl: `${dataStandardManagerCurl}dataStandardManager/synlteField/addObject`,
  updateObjectUrl: `${dataStandardManagerCurl}dataStandardManager/synlteField/updateObject`,
  publishObjectByFieldIdUrl: `${dataStandardManagerCurl}dataStandardManager/synlteField/publishObjectByFieldId`,
  getSameWordListUrl: `${dataStandardManagerCurl}dataStandardManager/synlteField/getSameWordList`,
  getSimChineseUrl: `${dataStandardManagerCurl}dataStandardManager/synlteField/getSimChinese`,
  getSelectObjectByNameUrl: `${dataStandardManagerCurl}dataStandardManager/synlteField/getSelectObjectByName`,
  getFullChineseByNameUrl: `${dataStandardManagerCurl}dataStandardManager/synlteField/getFullChineseByName`,
  searchValtextInfoUrl: `${dataStandardManagerCurl}dataStandardManager/commonData/searchValtextInfo`,
  searchSecurityListUrl: `${dataStandardManagerCurl}dataStandardManager/synlteField/searchDataSecurityLevelList`,
  getAllTableNameUrl: `${dataStandardManagerCurl}dataStandardManager/synlteField/getAllTableName`,
  updateSynlteFieldStatus: `${dataStandardManagerCurl}dataStandardManager/synlteField/updateSynlteFieldStatus`,
  downloadSynlteFieldSql: `${dataStandardManagerCurl}dataStandardManager/synlteField/downloadSynlteFieldSql`,
  downloadSynlteFieldExcel: `${dataStandardManagerCurl}dataStandardManager/synlteField/downloadSynlteFieldExcel`,
  importSynlteFieldExcel: `${dataStandardManagerCurl}dataStandardManager/synlteField/importSynlteFieldExcel`,
  clearImportSynlteFieldExcel: `${dataStandardManagerCurl}dataStandardManager/synlteField/clearImportSynlteFieldExcel`,
  metadataExportTableNamesUrl: `${dataStandardManagerCurl}dataStandardManager/synlteField/metadataExportTableNames`,

  //---------------------------------------数据要素管理页面-------------------------------------
  getElementTreeDataUrl: `${dataStandardManagerCurl}dataStandardManager/synlteElement/treeInfo`,
  getElementManageDataUrl: `${dataStandardManagerCurl}dataStandardManager/synlteElement/searchTable`,
  searchAllElementObjectInfoUrl: `${dataStandardManagerCurl}dataStandardManager/synlteElement/searchAllElementObjectInfo`,
  getDataElementListUrl: `${dataStandardManagerCurl}dataStandardManager/synlteElement/searchSynlteField`,
  searchSecondSynlteFieldUrl: `${dataStandardManagerCurl}dataStandardManager/synlteElement/searchSecondSynlteField`,
  searchAnotherFieldUrl: `${dataStandardManagerCurl}dataStandardManager/synlteElement/searchAnotherField`,
  deleteElementByCodeUrl: `${dataStandardManagerCurl}dataStandardManager/synlteElement/deleteElementByCode`,
  addElementManageDataUrl: `${dataStandardManagerCurl}dataStandardManager/synlteElement/addOneData`,
  updateElementManageDataUrl: `${dataStandardManagerCurl}dataStandardManager/synlteElement/upOneData`,
  importElementTableExcelUrl: `${dataStandardManagerCurl}dataStandardManager/synlteElement/importElementTableExcel`,
  exportElementErrorMessageUrl: `${dataStandardManagerCurl}dataStandardManager/synlteElement/exportElementErrorMessage`,
  downloadElementTableExcelUrl: `${dataStandardManagerCurl}dataStandardManager/synlteElement/downloadElementTableExcel`,
  downloadElementTemplateExcelUrl: `${dataStandardManagerCurl}dataStandardManager/synlteElement/downloadTemplateExcel`,
  getTableFilterListUrl: `${dataStandardManagerCurl}dataStandardManager/synlteElement/searchIsElement`,
  searchSameWordUrl: `${dataStandardManagerCurl}dataStandardManager/synlteElement/searchWordName`,
  searchElementFilterUrl: `${dataStandardManagerCurl}dataStandardManager/synlteElement/searchElementFilter`,

  //---------------------------------------数据集成管理页面-------------------------------------
  getDisTypeListUrl: `${jobCanvasCurl}/jobmng/statistic/disTypeStatistic`,
  getMonitorListUrl: `${jobCanvasCurl}/jobmng/statistic/monitor`,
  getRunningReportListUrl: `${jobCanvasCurl}/jobmng/statistic/runningReport`,
  getBatchCountUrl: `${jobCanvasCurl}/jobmng/statistic/batchCountRank`,
  getBatchTimeUrl: `${jobCanvasCurl}/jobmng/statistic/batchTimeRank`,
  getRunningStateUrl: `${jobCanvasCurl}/jobmng/statistic/runningStateVO`,
  getjobListUrl: `${jobCanvasCurl}jobmng/jobList/list`,
  deleteJobUrl: `${jobCanvasCurl}jobmng/jobList/delete`,
  copyJobUrl: `${jobCanvasCurl}jobmng/jobList/clone`,
  initJobUrl: `${jobCanvasCurl}jobmng/jobList/init`,
  restoreJobUrl: `${jobCanvasCurl}jobmng/jobList/restore`,
  startJobUrl: `${jobCanvasCurl}jobmng/jobList/start`,
  stopJobUrl: `${jobCanvasCurl}jobmng/jobList/stop`,
  pauseJobUrl: `${jobCanvasCurl}jobmng/jobList/pause`,
  importJobUrl: `${jobCanvasCurl}jobmng/jobList/importJobList`,
  exportJobUrl: `${jobCanvasCurl}jobmng/jobList/exportJobList`,
  testRunJobUrl: `${jobCanvasCurl}jobmng/job/testRun`,
  testStopJobUrl: `${jobCanvasCurl}jobmng/job/testStop`,
  supplyJobUrl: `${jobCanvasCurl}jobmng/job/supply`,
  dispatchHistoryJobUrl: `${jobCanvasCurl}jobmng/job/dispatchHistory`,
  gatherLog: `${jobCanvasCurl}jobmng/job/metricsTemp`,
  getLogList: `${jobCanvasCurl}jobmng/opeLogList`,
  getjobInfoUrl: `${jobCanvasCurl}jobmng/job/jobInfo`,
  operatorTemplateCategoryUrl: `${jobCanvasCurl}jobmng/manager/operatorTemplateCategory`,
  savejobUrl: `${jobCanvasCurl}jobmng/job/saveJob`,
  saveJobFromTemplateUrl: `${jobCanvasCurl}jobmng/job/saveJobFromTemplate`,
  templateSaveAsUrl: `${jobCanvasCurl}jobmng/template/saveAs`,
  templateSaveFromJobUrl: `${jobCanvasCurl}jobmng/template/saveFromJob`,
  gettemplateInfoUrl: `${jobCanvasCurl}jobmng/template/info`,
  templateListUrl: `${jobCanvasCurl}jobmng/template/list`,
  templateImportUrl: `${jobCanvasCurl}jobmng/template/import`,
  templateExportUrl: `${jobCanvasCurl}jobmng/template/export`,
  templateDeleteUrl: `${jobCanvasCurl}jobmng/template/delete`,
  templateCopyUrl: `${jobCanvasCurl}jobmng/template/copy`,
  getjobTreeUrl: `${jobCanvasCurl}jobmng/manager/jobTree`,
  getTemplateTreeUrl: `${jobCanvasCurl}jobmng/manager/templateTree`,
  canvasOpenUrl: `${jobCanvasCurl}jobmng/manager/openCanvases`,
  canvasCloseUrl: `${jobCanvasCurl}jobmng/manager/closeCanvases`,
  canvasListUrl: `${jobCanvasCurl}jobmng/manager/canvasesList`,
  getCheckpointModeUrl: `${jobCanvasCurl}jobmng/job/checkpointMode`,
  jobCheckUrl: `${jobCanvasCurl}jobmng/job/check`,
  operatorCheckUrl: `${jobCanvasCurl}jobmng/operator/check`,
  recycleList: `${jobCanvasCurl}jobmng/recycle/list`,
  recycleRestore: `${jobCanvasCurl}jobmng/recycle/restore`,
  recycleDelete: `${jobCanvasCurl}jobmng/recycle/delete`,
  recycleGetClean: `${jobCanvasCurl}jobmng/recycle/getClean`,
  recycleSaveClean: `${jobCanvasCurl}jobmng/recycle/saveClean`,
  // 任务算子中的保存、回显
  saveOperatorConfigUrl: `${jobCanvasCurl}jobmng/operator/saveOperatorConfig`,
  getOperatorBackFillUrl: `${jobCanvasCurl}jobmng/operator/backFill`,
  // 模板算子中的保存、回显
  saveTemplateOperatorConfig: `${jobCanvasCurl}jobmng/templateOperator/saveOperator`,
  getTemplateOperatorInfo: `${jobCanvasCurl}jobmng/templateOperator/temOpeInfo`,
  tableFieldsUrl: `${jobCanvasCurl}jobmng/operator/getTableFields`,
  exampleDataUrl: `${jobCanvasCurl}jobmng/operator/getExampleData`,
  getPreOperatorFields: `${jobCanvasCurl}jobmng/operator/getPreOperatorFields`,
  getOperatorFields: `${jobCanvasCurl}jobmng/operator/getOperatorFields`,
  getOutTableFields: `${jobCanvasCurl}jobmng/operator/getOutTableFields`,
  operatorTestSql: `${jobCanvasCurl}jobmng/operator/testSql`,
  getTagInfoList: `${jobCanvasCurl}jobmng/operator/getTagInfoList`,
  getTagRules: `${jobCanvasCurl}jobmng/operator/getTagRules`,
  getRecommendTagRules: `${jobCanvasCurl}jobmng/operator/getRecommendTagRules`,
  getObjectsList: `${jobCanvasCurl}jobmng/operator/getObjects`,
  getObjectFields: `${jobCanvasCurl}jobmng/operator/getObjectFields`,
  getDictionaryList: `${jobCanvasCurl}jobmng/operator/getDictionaryList`,
  getPageDataByDictionaryCondition: `${jobCanvasCurl}jobmng/operator/getPageDataByDictionaryCondition`,
  exportDictionary: `${jobCanvasCurl}jobmng/operator/exportDictionary`,
  downloadDictionaryMouldFile: `${jobCanvasCurl}jobmng/operator/downloadDictionaryMouldFile`,
  importDictionaryTxt: `${jobCanvasCurl}jobmng/operator/importDictionary`,
  getRedisTableKeyInfo: `${jobCanvasCurl}jobmng/operator/getRedisTableKeyInfo`,
  getRedisTableValueInfo: `${jobCanvasCurl}jobmng/operator/getRedisTableValueInfo`,
  dataBloodRelation: `${jobCanvasCurl}jobmng/job/dataBloodRelation`,

  //---------------------------------------数据标准-历史版本信息-------------------------------------
  getDeterminerTableDataUrl: `${dataStandardManagerCurl}dataStandardManager/versionManage/searchDeterminerTable`,
  getDataElementTableDataUrl: `${dataStandardManagerCurl}dataStandardManager/versionManage/searchSynlteFieldTable`,
  getDataSetTableDataUrl: `${dataStandardManagerCurl}dataStandardManager/versionManage/searchObjectTable`,
  getHistoryVersionFilterObjectUrl: `${dataStandardManagerCurl}dataStandardManager/versionManage/getFilterInfo`,
  getOldFiledDeterminerUrl: `${dataStandardManagerCurl}dataStandardManager/versionManage/getOldDeterminer`,
  getOldSynlteFieldUrl: `${dataStandardManagerCurl}dataStandardManager/versionManage/getOldSynlteField`,
  getOldObjectUrl: `${dataStandardManagerCurl}dataStandardManager/versionManage/getOldObject`,

  //---------------------------------------数据仓库----------------------------------------------
  getProjectListUrl: `${dataWareHouseCurl}dataresource/detect/getProjectList`,

  isDataExchangeUrl: `${dataWareHouseCurl}dataresource/res/isDataExchange`,
  getDataCentersUrl: `${dataWareHouseCurl}dataresource/dc/getDataCenters`,
  saveOrUpdateDataCenterUrl: `${dataWareHouseCurl}dataresource/dc/saveOrUpdateDataCenter`,
  deleteDataCenterUrl: `${dataWareHouseCurl}dataresource/dc/deleteDataCenter`,
  getDataCenterByIdUrl: `${dataWareHouseCurl}dataresource/dc/getDataCenterById`,
  getResourceTreeUrl: `${dataWareHouseCurl}dataresource/res/getResourceTree`,
  deleteDataResourceUrl: `${dataWareHouseCurl}dataresource/res/deleteResource`,
  getResourcePluginTypesUrl: `${dataWareHouseCurl}dataresource/getResourcePluginTypes`,
  getLocalResourceTypesUrl: `${dataWareHouseCurl}dataresource/getLocalResourceTypes`,
  getConnectInfoByFileUrl: `${dataWareHouseCurl}dataresource/res/getConnectInfoByFile`,
  saveOrUpdateDataResourceUrl: `${dataWareHouseCurl}dataresource/res/saveOrUpdateResource`,
  getResourcePluginConfigJsonUrl: `${dataWareHouseCurl}dataresource/getResourcePluginConfigJson`,
  isConnectedUrl: `${dataWareHouseCurl}dataresource/res/isConnected`,
  isConnectedByIdUrl: `${dataWareHouseCurl}dataresource/res/isConnectedById`,
  getResourceByIdUrl: `${dataWareHouseCurl}dataresource/res/getResourceById`,
  getResourceOverviewUrl: `${dataWareHouseCurl}dataresource/res/getResourceOverview`,
  getTablesByResIdUrl: `${dataWareHouseCurl}dataresource/detect/pageProjectTables`,
  getRefreshInfoUrl: `${dataWareHouseCurl}dataresource/detect/getRefreshInfo`,
  getConnectInfoByResIdUrl: `${dataWareHouseCurl}dataresource/res/getConnectInfoByResId`,
  getFileSystemTreeUrl: `${dataWareHouseCurl}dataresource/detect/getFileSystemTree`,
  getTopicTreeUrl: `${dataWareHouseCurl}dataresource/detect/getTopicTree`,
  getFileExampleDataUrl: `${dataWareHouseCurl}dataresource/detect/getFileExampleData`,
  getDetectedFileSystemUrl: `${dataWareHouseCurl}dataresource/detect/getDetectedFileSystem`,
  getFileListByRuleUrl: `${dataWareHouseCurl}dataresource/detect/getFileListByRule`,
  getFileInfoUrl: `${dataWareHouseCurl}dataresource/detect/getFileInfo`,
  getFileEncodeUrl: `${dataWareHouseCurl}dataresource/detect/getFileEncode`,
  getTopicInfoUrl: `${dataWareHouseCurl}dataresource/detect/getTopicInfo`,
  saveOrUpdateTopicInfoUrl: `${dataWareHouseCurl}dataresource/detect/saveOrUpdateTopicInfo`,
  deleteDetectedTableInfoUrl: `${dataWareHouseCurl}dataresource/detect/deleteDetectedTableInfo`,
  getDetectedTopicDataInfoUrl: `${dataWareHouseCurl}dataresource/detect/getDetectedTopicDataInfo`,
  getDetectedTopicDataDetailUrl: `${dataWareHouseCurl}dataresource/detect/getDetectedTopicDataDetail`,
  getTopicExampleDataUrl: `${dataWareHouseCurl}dataresource/detect/getTopicExampleData`,
  saveDetectedFileSystemUrl: `${dataWareHouseCurl}dataresource/detect/saveDetectedFileSystem`,
  getTablesByProjectUrl: `${dataWareHouseCurl}dataresource/detect/getTablesByProject`,
  refreshProjectUrl: `${dataWareHouseCurl}dataresource/detect/refreshProject`,
  refreshTableInfoUrl: `${dataWareHouseCurl}dataresource/detect/refreshTableInfo`,
  getTableDetectInfoUrl: `${dataWareHouseCurl}dataresource/detect/getTableDetectInfo`,
  saveOrUpdateTableDetectInfoUrl: `${dataWareHouseCurl}dataresource/detect/saveOrUpdateTableDetectInfo`,
  getDetectCodeTableUrl: `${dataWareHouseCurl}dataresource/getCodeTable`,

  getFieldCodeValUrl: `${dataWareHouseCurl}dataresource/getFieldCodeVal`,

  getElementListUrl: `${dataWareHouseCurl}dataresource/getElementList`,
  getTableDetailInfoUrl: `${dataWareHouseCurl}dataresource/detect/getTableMetaInfo`,
  downDataFormExcelUrl: `${dataWareHouseCurl}dataresource/detect/downDataFormExcel`,

  exportTableExampleData: `${dataWareHouseCurl}dataresource/detect/exportTableExampleData`,

  getTableStructureInfoUrl: `${dataWareHouseCurl}dataresource/detect/getTableStructure`,
  getExampleDataUrl: `${dataWareHouseCurl}dataresource/detect/getExampleData`,
  getPartitionInfoUrl: `${dataWareHouseCurl}dataresource/detect/getPartitionInfo`,
  getMetaInfoUrl: `${dataWareHouseCurl}dataresource/detect/getMetaInfo`,
  uploadFileUrl: `${dataWareHouseCurl}dataresource/detect/aynsisFileInfo`,
  downloadFileUrl: `${dataWareHouseCurl}dataresource/detect/downloadFieldsTempExcel`,
  getSynlteFieldsUrl: `${dataWareHouseCurl}dataresource/getSynlteFields`,
  getSynlteFieldDetailsUrl: `${dataWareHouseCurl}dataresource/getSynlteFieldDetails`,
  getFieldDeterminersUrl: `${dataWareHouseCurl}dataresource/getFieldDeterminers`,
  getFieldDeterminerDetailsUrl: `${dataWareHouseCurl}dataresource/getFieldDeterminerDetails`,
  dataresourceImgUrl: `${dataWareHouseCurl}dataresource/img/`,
  saveOrUpdateFieldDetectInfoUrl: `${dataWareHouseCurl}dataresource/detect/saveUpdateFieldDetectInfo`,
  saveTableExampleDataUrl: `${dataWareHouseCurl}dataresource/detect/saveTableExampleData`,
  detectFieldNullsUrl: `${dataWareHouseCurl}dataresource/detect/detectFieldNulls`,
  detectFieldRangeUrl: `${dataWareHouseCurl}dataresource/detect/detectFieldRange`,
  detectFieldMetaInfoUrl: `${dataWareHouseCurl}dataresource/detect/detectFieldMetaInfo`,
  detectFieldAllUrl: `${dataWareHouseCurl}dataresource/detect/detectFieldAll`,
  getFieldDetectInfoUrl: `${dataWareHouseCurl}dataresource/detect/getFieldDetectInfo`,
  refreshTableStructureUrl: `${dataWareHouseCurl}dataresource/detect/refreshTableStructure`,
  handleDatasetDetectUrl: `${dataWareHouseCurl}dataresource/detect/handleDatasetDetect`,
  getDatasetDetectListUrl: `${dataWareHouseCurl}dataresource/detect/getDatasetDetectList`,
  getDatasetDetectMappingUrl: `${dataWareHouseCurl}dataresource/detect/getDatasetDetectMapping`,
  saveDatasetDetectMappingUrl: `${dataWareHouseCurl}dataresource/detect/saveDatasetDetectMapping`,
  saveDatasetDetectMappingDetailUrl: `${dataWareHouseCurl}dataresource/detect/saveDatasetDetectMappingDetail`,
  exportDatasetDetectMappingUrl: `${dataWareHouseCurl}dataresource/detect/exportDatasetDetectMapping`,
  getStandardOutTableIdBySourceIdUrl: `${dataStandardManagerCurl}dataStandardManager/getStandardOutTableIdBySourceId`,
  getTableDetectManageUrl: `${dataWareHouseCurl}dataresource/tableDetectManage/getTableDetectManage`,
  getTableDetectFilterUrl: `${dataWareHouseCurl}dataresource/tableDetectManage/getTableFilter`,
  downloadDetectTableExcelUrl: `${dataWareHouseCurl}dataresource/tableDetectManage/downloadDetectTableExcel`,
  deleteDetectByIdUrl: `${dataWareHouseCurl}dataresource/tableDetectManage/deleteDetectById`,
  deleteDetectByIdsUrl: `${dataWareHouseCurl}dataresource/tableDetectManage/deleteDetectByIds`,
  importBoundaryManageUrl: `${dataWareHouseCurl}dataresource/boundaryManage/importData`,
  exportBoundaryManageUrl: `${dataWareHouseCurl}dataresource/boundaryManage/exportData`,
  getBoundarySearchNameSuggestUrl: `${dataWareHouseCurl}dataresource/boundaryManage/searchNameSuggest`,
  saveOrUpdateBoundaryDataUrl: `${dataWareHouseCurl}dataresource/boundaryManage/saveOrUpdateBoundaryData`,
  getBoundaryDataListUrl: `${dataWareHouseCurl}dataresource/boundaryManage/getBoundaryDataList`,
  getChannelDataListUrl: `${dataWareHouseCurl}dataresource/boundaryManage/getChannelDataList`,
  deleteBoundaryByIdUrl: `${dataWareHouseCurl}dataresource/boundaryManage/deleteBoundaryById`,
  exportTemplateFileUrl: `${dataWareHouseCurl}dataresource/boundaryManage/exportTemplateData`,
  exportBoundarySystemErrorUrl: `${dataWareHouseCurl}dataresource/boundaryManage/exportBoundarySystemError`,
  //rabbitmq
  getQueueTreeUrl: `${dataWareHouseCurl}dataresource/detect/getQueueTree`,
  getQueueInfoUrl: `${dataWareHouseCurl}dataresource/detect/getQueueInfo`,

  // 资源注册信息
  getRegisterBaseInfoUrl: `${dataWareHouseCurl}dataresource/resourceRegister/getRegisterBaseInfo`,
  getRegisterBaseInfoCommonUrl: `${dataWareHouseCurl}dataresource/resourceRegister/getRegisterBaseInfoCommon`,
  resourceRegisterUrl: `${dataWareHouseCurl}dataresource/resourceRegister/resourceRegister`,
  getTableInfoIdUrl: `${dataWareHouseCurl}dataresource/resourceRegister/getTableInfoId`,
  getDataItemUrl: `${dataWareHouseCurl}dataresource/resourceRegister/getDataItem`,
  getRegisteredInfoUrl: `${dataWareHouseCurl}dataresource/resourceRegister/getRegisteredInfo`,
  getTableNameChUrl: `${dataWareHouseCurl}dataresource/resourceRegister/getTableNameCh`,
  saveOrUpdateTemplateUrl: `${dataWareHouseCurl}dataresource/resourceRegister/saveOrUpdateTemplate`,
  getTemplatesUrl: `${dataWareHouseCurl}dataresource/resourceRegister/getTemplates`,
  getRegisteredList: `${dataWareHouseCurl}dataresource/resourceRegister/getRegisteredList`, //存储数据质量变化趋势

  //---------------------------------------通用管理----------------------------------------------
  // 保存数据资产配置
  // 保存数据质量配置
  // 告警推送添加按钮
  saveOrUpdateGeneralSettingUrl: `${navBarCurl}datagovernance/configManage/generalManagement/saveOrUpdateGeneralSetting`,
  // 数据资产、数据质量、告警推送获取数据
  getGeneralSettingUrl: `${navBarCurl}datagovernance/configManage/generalManagement/getGeneralSetting`,
  // 告警推送编辑按钮
  editPushSettingUrl: `${navBarCurl}datagovernance/configManage/generalManagement/editPushSetting`,
  // 告警推送(数据堆积)删除按钮
  delPushSettingUrl: `${navBarCurl}datagovernance/configManage/generalManagement/delPushSetting`,
  // 保存数据对账配置
  saveOrUpdateReconciliationAlarmSetting2Url: `${navBarCurl}datagovernance/configManage/generalManagement/saveOrUpdateReconciliationAlarmSetting`,
  // 获取对账配置数据
  getReconciliationAlarmSetting2Url: `${navBarCurl}datagovernance/configManage/generalManagement/getReconciliationAlarmSetting`,
  // 数据堆积配置相关
  getDataCenterDataPiledUrl: `${navBarCurl}datagovernance/configManage/generalManagement/getDataCenter`,
  getDataResourceByDataCenterIdAndTypeUrl: `${navBarCurl}datagovernance/configManage/generalManagement/getDataResourceByDataCenterIdAndType`,
  getDataResourceByIdUrl: `${navBarCurl}datagovernance/configManage/generalManagement/getDataResourceById`,
  getProjectsUrl: `${navBarCurl}datagovernance/configManage/generalManagement/getProjectList`,

  // 数据节点管理-模块类型枚举
  getModuleTypeEnum: `${standardizeCfgCurl}standardizeCfg/nodeMgr/moduleTypeEnum`,
  //   数据节点管理-删除数据节点
  deleteNodeMgrInfo: `${standardizeCfgCurl}standardizeCfg/nodeMgr/deleteNodeMgrInfo`,
  //   数据节点管理-查询数据节点管理列表复制地址复制文档
  queryNodeInfo: `${standardizeCfgCurl}standardizeCfg/nodeMgr/queryNodeInfo`,
  //   数据节点管理-运行状态枚举
  serviceStatusEnum: `${standardizeCfgCurl}standardizeCfg/nodeMgr/serviceStatusEnum`,
  // 数据节点管理-保存或更新机构信息
  updateOrganInfo: `${standardizeCfgCurl}standardizeCfg/nodeMgr/updateOrganInfo`,

  getOrganTree: '/servicefacsrv/usr/getOrganTree',

  //---------------------------------------电查数据下发 S----------------------------------------------
  saveOrUpdateDifferenceRate: `${phoneData}statInfoMonitor/saveOrUpdateDifferenceRate`, //保存或更新差异率设置
  queryStatInfoMonitor: `${phoneData}statInfoMonitor/queryStatInfoMonitor`, // 根据条件查询数据
  queryHistoryStatInfo: `${phoneData}statInfoMonitor/queryHistoryStatInfo`, // 查询历史统计记录
  exportCurrentPage: `${phoneData}statInfoMonitor/exportCurrentPage`, // 导出目前查询条件的所有记录
  getZJCityInfo: `${phoneData}statInfoMonitor/getZJCityInfo`, //获取当前地市枚举
  getQueryTypeEnum: `${phoneData}statInfoMonitor/getQueryTypeEnum`, // 获取查询类型枚举
  getDifferenceRate: `${phoneData}statInfoMonitor/getDifferenceRate`, //获取差异率设置
  getUpdateResultEnum: `${phoneData}statInfoMonitor/getUpdateResultEnum`, //获取更新结果枚举
  //---------------------------------------电查数据下发 E----------------------------------------------
  //---------------------------------------标准信息----------------------------------------------
  getNotifyStandInfo: `${jobCanvasCurl}jobmng/operator/getNotifyStandInfo`,
  deleteNotifyStandDataInfo: `${jobCanvasCurl}jobmng/operator/deleteNotifyStandDataInfo`,
  getNotifyStandFieldInfo: `${jobCanvasCurl}jobmng/operator/getNotifyStandFieldInfo`,
  saveNotifyStandFieldInfo: `${jobCanvasCurl}jobmng/operator/saveNotifyStandFieldInfo`,
  startAllNotifyStandDataInfo: `${jobCanvasCurl}jobmng/operator/startAllNotifyStandDataInfo`,
  startNotifyStandDataInfo: `${jobCanvasCurl}jobmng/operator/startNotifyStandDataInfo`,
  stopAllNotifyStandDataInfo: `${jobCanvasCurl}jobmng/operator/stopAllNotifyStandDataInfo`,
  stopNotifyStandDataInfo: `${jobCanvasCurl}jobmng/operator/stopNotifyStandDataInfo`,
  queryStandDataInfo: `${jobCanvasCurl}jobmng/operator/queryStandDataInfo`,
  addNotifyStandDataInfo: `${jobCanvasCurl}jobmng/operator/addNotifyStandDataInfo`,
  getNotifyStandOutTableName: `${jobCanvasCurl}jobmng/operator/getNotifyStandOutTableName`,

  //---------------------------------------平台信息----------------------------------------------
  getNotifyPlatInfo: `${jobCanvasCurl}jobmng/operator/getNotifyPlatInfo`,
  saveNotifyPlatInfo: `${jobCanvasCurl}jobmng/operator/saveNotifyPlatInfo`,

  //---------------------------------------数据处理----------------------------------------------
  getInputObjectListUrl: `${standardizeCfgCurl}standardizeCfg/getInputObjectList`,
  getOutputObjectListUrl: `${standardizeCfgCurl}standardizeCfg/getOutputObjectList`,
  getInputObjectRelateListUrl: `${standardizeCfgCurl}standardizeCfg/getInputObjectRelateList`,
  getRulesInfoUrl: `${standardizeCfgCurl}standardizeCfg/getRulesInfo`,
  deleteInputObjectRelateUrl: `${standardizeCfgCurl}standardizeCfg/deleteInputObjectRelate`,
  restartUrl: `${standardizeCfgCurl}standardizeCfg/restart`,
  refurbishUrl: `${standardizeCfgCurl}standardizeCfg/refurbish`,
  getSysEnumUrl: `${standardizeCfgCurl}standardizeCfg/getSysEnum`,
  getInputObjectListBySysUrl: `${standardizeCfgCurl}standardizeCfg/getInputObjectListBySys`,
  createInputObjectRelateUrl: `${standardizeCfgCurl}standardizeCfg/createInputObjectRelate`,
  getOutputObjectListBySysUrl: `${standardizeCfgCurl}standardizeCfg/getOutputObjectListBySys`,
  getInputObjectSourceUrl: `${standardizeCfgCurl}standardizeCfg/getInputObjectSource`,
  getInputObjectRelateNodeListUrl: `${standardizeCfgCurl}standardizeCfg/getInputObjectRelateNodeList`,
  getCommonFieldListUrl: `${standardizeCfgCurl}standardizeCfg/getCommonFieldList`,
  getCommonFieldsInfoUrl: `${standardizeCfgCurl}standardizeCfg/getCommonFieldsInfo`,
  getDefaultFixValueEnumUrl: `${standardizeCfgCurl}standardizeCfg/getDefaultFixValueEnum`,
  deleteFieldRuleUrl: `${standardizeCfgCurl}standardizeCfg/deleteFieldRule`,
  saveFieldRuleUrl: `${standardizeCfgCurl}standardizeCfg/saveFieldRule`,
  importDictionaryAdapterUrl: `${standardizeCfgCurl}standardizeCfg/importDictionaryAdapter`,
  exportDictionaryAdapterUrl: `${standardizeCfgCurl}standardizeCfg/exportDictionaryAdapter`,
  queryObjectRelateList: `${standardizeCfgCurl}standardizeCfg/queryObjectRelateList`,

  // 字段关系-缺省值或固定值下拉框列表枚举
  getDefaultOrFixedValueEnum: `${standardizeCfgCurl}standardizeCfg/getDefaultOrFixedValueEnum`,

  // 启用配置管理-模块类型枚举
  standardizeCfgModuleTypeEnum: `${standardizeCfgCurl}standardizeCfg/configMgr/moduleTypeEnum`,

  // 启用配置管理-查询节点信息复制地址复制文档
  standardizeCfgQueryNodeInfo: `${standardizeCfgCurl}standardizeCfg/configMgr/queryNodeInfo`,
  // 启用配置管理-启用配置
  refreshConfig: `${standardizeCfgCurl}standardizeCfg/configMgr/refreshConfig`,
  // 启用配置管理-运行状态枚举
  standardizeCfgServiceStatusEnum: `${standardizeCfgCurl}standardizeCfg/configMgr/serviceStatusEnum`,

  // 提取规则
  getExtractListUrl: `${standardizeCfgCurl}standardizeCfg/getExtractList`,
  getExtractFieldListUrl: `${standardizeCfgCurl}standardizeCfg/getExtractFieldList`,
  importExtractUrl: `${standardizeCfgCurl}standardizeCfg/importExtract`,
  deleteExtractGroupUrl: `${standardizeCfgCurl}standardizeCfg/deleteExtractGroup`,
  // 提取规则导入
  getRuleListUrl: `${standardizeCfgCurl}standardizeCfg/getRuleList`,
  // 第1组提取规则
  getCreatMapListUrl: `${standardizeCfgCurl}standardizeCfg/getCreatMapList`,
  getGroupCommonFieldMapping: `${standardizeCfgCurl}standardizeCfg/getGroupCommonFieldMapping`,

  createFieldsMappingUrl: `${standardizeCfgCurl}standardizeCfg/createFieldsMapping`,
  autoMappingByFieldCodeUrl: `${standardizeCfgCurl}standardizeCfg/autoMappingByFieldCode`,
  saveOrUpdateFieldMappingUrl: `${standardizeCfgCurl}standardizeCfg/saveOrUpdateFieldMapping`,
  importFieldsMappingUrl: `${standardizeCfgCurl}standardizeCfg/importFieldsMapping`,
  adjustPriorityUrl: `${standardizeCfgCurl}standardizeCfg/adjustPriority`,
  saveFieldValUrl: `${standardizeCfgCurl}standardizeCfg/saveFieldVal`,
  deleteExtractFieldUrl: `${standardizeCfgCurl}standardizeCfg/deleteExtractField`,
  saveFilterRuleUrl: `${standardizeCfgCurl}standardizeCfg/saveFilterRule`,
  getFilterByDataUrl: `${standardizeCfgCurl}standardizeCfg/getFilterByData`,
  getRegListUrl: `${standardizeCfgCurl}standardizeCfg/getRegList`,
  getRegDataUrl: `${standardizeCfgCurl}standardizeCfg/getRegData`,
  saveRegUrl: `${standardizeCfgCurl}standardizeCfg/saveReg`,
  getManufactorListUrl: `${standardizeCfgCurl}standardizeCfg/getManufactorList`,
  saveAdapRulesUrl: `${standardizeCfgCurl}standardizeCfg/saveAdapRules`,
  importAdapRuleUrl: `${standardizeCfgCurl}standardizeCfg/importAdapRule`,
  exportAdapRuleUrl: `${standardizeCfgCurl}standardizeCfg/exportAdapRule`,
  getDictionaryListUrl: `${standardizeCfgCurl}standardizeCfg/getDictionaryList`,
  getDictionaryColumnsUrl: `${standardizeCfgCurl}standardizeCfg/getDictionaryColumns`,
  getPageDataByDictionaryConditionUrl: `${standardizeCfgCurl}standardizeCfg/getPageDataByDictionaryCondition`,
  getAdapterFieldListUrl: `${standardizeCfgCurl}standardizeCfg/getAdapterFieldList`,
  saveAdapterDictionaryRulesUrl: `${standardizeCfgCurl}standardizeCfg/saveAdapterDictionaryRules`,
  deleteAdapterDictionaryRules: `${standardizeCfgCurl}standardizeCfg/deleteAdapterDictionaryRules`,

  getAdapRulesUrl: `${standardizeCfgCurl}standardizeCfg/getAdapRules`,
  queryAdapRules: `${standardizeCfgCurl}standardizeCfg/queryAdapRules`,
  getMidInfoUrl: `${standardizeCfgCurl}standardizeCfg/getMidInfo`,
  deleteMidUrl: `${standardizeCfgCurl}standardizeCfg/deleteMid`,
  saveOrUpdateMidUrl: `${standardizeCfgCurl}standardizeCfg/saveOrUpdateMid`,
  getUnifyRuleListUrl: `${standardizeCfgCurl}standardizeCfg/getUnifyRuleList`,
  getUnifyTypeUrl: `${standardizeCfgCurl}standardizeCfg/getUnifyType`,
  saveOrUpdateUnifyUrl: `${standardizeCfgCurl}standardizeCfg/saveOrUpdateUnify`,
  deleteUnifyRuleUrl: `${standardizeCfgCurl}standardizeCfg/deleteUnifyRule`,

  getAssociateTypeUrl: `${standardizeCfgCurl}standardizeCfg/getAssociateType`,

  getCapImageTypeEnum: `${standardizeCfgCurl}standardizeCfg/getCapImageTypeEnum`, // 图片类型

  deleteAssociateUrl: `${standardizeCfgCurl}standardizeCfg/deleteAssociate`,
  getAssociateListUrl: `${standardizeCfgCurl}standardizeCfg/getAssociateList`,
  getFilterRuleListUrl: `${standardizeCfgCurl}standardizeCfg/getFilterRuleList`,
  getFilterRuleUrl: `${standardizeCfgCurl}standardizeCfg/getFilterRule`,
  getObjectFieldListUrl: `${standardizeCfgCurl}standardizeCfg/getObjectFieldList`,
  getComputeType: `${standardizeCfgCurl}standardizeCfg/getComputeType`, //算法类型接口
  deleteFilterRuleByFieldUrl: `${standardizeCfgCurl}standardizeCfg/deleteFilterRuleByField`,
  saveOrUpdateFilterRuleUrl: `${standardizeCfgCurl}standardizeCfg/saveOrUpdateFilterRule`,
  getAssociateInfoUrl: `${standardizeCfgCurl}standardizeCfg/getAssociateInfo`,
  saveOrUpdateAssociateUrl: `${standardizeCfgCurl}standardizeCfg/saveOrUpdateAssociate`,
  getDataVerificationListUrl: `${standardizeCfgCurl}standardizeCfg/verification/getDataVerificationList`,
  getVerificationTypeEnumUrl: `${standardizeCfgCurl}standardizeCfg/verification/DataVerificationTypeEnum`,
  getOperatorEnumUrl: `${standardizeCfgCurl}standardizeCfg/verification/operatorEnum`,
  saveOrUpdateDataVerificationUrl: `${standardizeCfgCurl}standardizeCfg/verification/SaveOrUpdateDataVerification`,
  deleteDataVerificationUrl: `${standardizeCfgCurl}standardizeCfg/verification/deleteDataVerification`,
  // 协议数据分发  distributeData
  getDistributeDataUrl: `${standardizeCfgCurl}standardizeCfg/getDistributeData`,
  // 协议的语种标注  markRule
  getLanguageMarkListUrl: `${standardizeCfgCurl}standardizeCfg/getLanguageMarkList`,
  saveOrUpdateLanguageMarkRuleUrl: `${standardizeCfgCurl}standardizeCfg/saveOrUpdateLanguageMarkRule`,
  // 协议的比对规则  matchRule
  getMatchRuleListUrl: `${standardizeCfgCurl}standardizeCfg/getMatchRuleList`,
  saveOrUpdateMatchRuleUrl: `${standardizeCfgCurl}standardizeCfg/saveOrUpdateMatchRule`,
  // 协议的其他规则 otherRules
  getTimeFieldRuleUrl: `${standardizeCfgCurl}standardizeCfg/getTimeFieldRule`,
  getStatementFieldRuleUrl: `${standardizeCfgCurl}standardizeCfg/otherRule/getStatementFieldRule`,
  timeFieldTypeEnumUrl: `${standardizeCfgCurl}standardizeCfg/timeFieldTypeEnum`,
  saveTimeFieldRuleUrl: `${standardizeCfgCurl}standardizeCfg/saveTimeFieldRule`,
  saveStatementFieldRuleUrl: `${standardizeCfgCurl}standardizeCfg/otherRule/saveStatementFieldRule`,
  fileUploadInfoListUrl: `${standardizeCfgCurl}standardizeCfg/other/fileUploadInfoList`,
  fileUploadStoreTypeEnumUrl: `${standardizeCfgCurl}standardizeCfg/other/fileUploadStoreTypeEnum`,
  fileSuffixEnumUrl: `${standardizeCfgCurl}standardizeCfg/other/fileSuffixEnum`,
  fileUploadFilterTypeEnumUrl: `${standardizeCfgCurl}standardizeCfg/other/fileUploadFilterTypeEnum`,
  compareTypeEnumUrl: `${standardizeCfgCurl}standardizeCfg/other/compareTypeEnum`,
  saveFileUploadInfoUrl: `${standardizeCfgCurl}standardizeCfg/other/saveFileUploadInfo`,
  deleteFileUploadInfoUrl: `${standardizeCfgCurl}standardizeCfg/other/deleteFileUploadInfo`,
  saveEntityFileInfoUrl: `${standardizeCfgCurl}standardizeCfg/other/saveEntityFileInfo`,
  objectFieldListUrl: `${standardizeCfgCurl}standardizeCfg/other/objectFieldList`,
  entityFileInfoUrl: `${standardizeCfgCurl}standardizeCfg/other/entityFileInfo`,
  fileEncodeInfoListUrl: `${standardizeCfgCurl}standardizeCfg/other/fileEncodeInfoList`,
  fileEncodeTypeEnumUrl: `${standardizeCfgCurl}standardizeCfg/other/fileEncodeTypeEnum`,
  deleteFileEncodeInfoUrl: `${standardizeCfgCurl}standardizeCfg/other/deleteFileEncodeInfo`,
  saveFileEncodeInfoUrl: `${standardizeCfgCurl}standardizeCfg/other/saveFileEncodeInfo`,

  //协议的平台输出信息  dataPlatformInfo
  getEnumListUrl: `${standardizeCfgCurl}standardizeCfg/`,
  platformRelateListUrl: `${standardizeCfgCurl}standardizeCfg/platform/platformRelateList`,
  platformEnumUrl: `${standardizeCfgCurl}standardizeCfg/platform/platformEnum`,
  protocolInfoUrl: `${standardizeCfgCurl}standardizeCfg/platform/protocolInfo`,
  deletePlatformRelateUrl: `${standardizeCfgCurl}standardizeCfg/platform/deletePlatformRelate`,
  addPlatformRelateUrl: `${standardizeCfgCurl}standardizeCfg/platform/addPlatformRelate`,
  validPlatformEnumUrl: `${standardizeCfgCurl}standardizeCfg/platform/validPlatformEnum`,
  platformFieldAdapterListUrl: `${standardizeCfgCurl}standardizeCfg/platform/platformFieldAdapterList`,
  savePlatformFieldAdapterUrl: `${standardizeCfgCurl}standardizeCfg/platform/savePlatformFieldAdapter`,
  platformFieldListUrl: `${standardizeCfgCurl}standardizeCfg/platform/platformFieldList`,
  fieldControlUrl: `${standardizeCfgCurl}standardizeCfg/platform/fieldControl`,
  autoNameUrl: `${standardizeCfgCurl}standardizeCfg/platform/autoName`,
  saveProtocolInfoUrl: `${standardizeCfgCurl}standardizeCfg/platform/saveProtocolInfo`,
  // 入库管理 stockmanagement
  platformListUrl: `${standardizeCfgCurl}standardizeCfg/platform/platformList`,
  platformObj2Url: `${standardizeCfgCurl}standardizeCfg/platform/platformObj2`,
  existsPlatformEnumUrl: `${standardizeCfgCurl}standardizeCfg/platform/existsPlatformEnum`,
  addPlatformoUrl: `${standardizeCfgCurl}standardizeCfg/platform/addPlatformo`,
  // othertableFirst   /other/url
  ftpTypeEnumUrl: `${standardizeCfgCurl}standardizeCfg/other/ftpTypeEnum`,
  memoryConfigListUrl: `${standardizeCfgCurl}standardizeCfg/other/memoryConfigList`,
  storeTypeEnumUrl: `${standardizeCfgCurl}standardizeCfg/other/storeTypeEnum`,
  storeGroupsUrl: `${standardizeCfgCurl}standardizeCfg/other/storeGroups`,
  saveMemoryConfigUrl: `${standardizeCfgCurl}standardizeCfg/other/saveMemoryConfig`,
  deleteMemoryConfigUrl: `${standardizeCfgCurl}standardizeCfg/other/deleteMemoryConfig`,
  fileTypeEnumUrl: `${standardizeCfgCurl}standardizeCfg/other/fileTypeEnum`,
  importMemConfigUrl: `${standardizeCfgCurl}standardizeCfg/other/importMemConfig`,
  fieldSplitEnumUrl: `${standardizeCfgCurl}standardizeCfg/other/fieldSplitEnum`,
  textFlagEnumUrl: `${standardizeCfgCurl}standardizeCfg/other/textFlagEnum`,
  // 入库管理
  platformRelateList: `${standardizeCfgCurl}standardizeCfg/platformMgr/platformRelateList`,
  platformFieldList: `${standardizeCfgCurl}standardizeCfg/platformMgr/platformFieldList`,
  platformImportStrategyList: `${standardizeCfgCurl}standardizeCfg/platformMgr/platformImportStrategyList`,
  platformFieldAdapterList: `${standardizeCfgCurl}standardizeCfg/platformMgr/platformFieldAdapterList`,
  savePlatformFieldAdapter: `${standardizeCfgCurl}standardizeCfg/platformMgr/savePlatformFieldAdapter`,
  savePlatformImportStrategy: `${standardizeCfgCurl}standardizeCfg/platformMgr/savePlatformImportStrategy`,
  savePlatformRelate: `${standardizeCfgCurl}standardizeCfg/platformMgr/savePlatformRelate`,

  // 数据处理功能迁移 S
  getCarrierEnum: `${standardizeCfgCurl}standardizeCfg/getCarrierEnum`,
  // 数据关联-保存或更新关联规则
  saveOrUpdateAssociate: `${standardizeCfgCurl}standardizeCfg/saveOrUpdateAssociate`,
  // 数据关联-获取已配置关联信息列表
  getAssociateList: `${standardizeCfgCurl}standardizeCfg/getAssociateList`,
  // 数据关联-获取关联类型信息
  getAssociateType: `${standardizeCfgCurl}standardizeCfg/getAssociateType`,
  // 数据关联-编辑查看某个具体的关联配置信息
  getAssociateInfo: `${standardizeCfgCurl}standardizeCfg/getAssociateInfo`,
  // 数据关联-删除关联信息
  deleteAssociate: `${standardizeCfgCurl}standardizeCfg/deleteAssociate`,

  // 数据处理功能迁移 E

  //---------------------------------------数据接入----------------------------------------------
  queryExecuteInfoPage: `${dataAccessCfgCurl}taskmanager/taskHandle/queryExecuteInfoPage`,
  getAllOption: `${dataAccessCfgCurl}taskmanager/systemDict/getAllOption`,
  queryWaitSize: `${dataAccessCfgCurl}taskmanager/taskHandle/queryWaitSize`,
  taskHandleStart: `${dataAccessCfgCurl}taskmanager/taskHandle/start`,
  taskHandleStop: `${dataAccessCfgCurl}taskmanager/taskHandle/stop`,
  taskHandleDelete: `${dataAccessCfgCurl}taskmanager/taskHandle/delete`,
  taskHandleCopy: `${dataAccessCfgCurl}taskmanager/taskHandle/copy`,
  taskmanagerGetFilePaths: `${dataAccessCfgCurl}taskmanager/dataSource/getFilePaths`,
  taskHandleDownExecuteInfo: `${dataAccessCfgCurl}taskmanager/taskHandle/downExecuteInfo`,
  taskHandleResetInc: `${dataAccessCfgCurl}taskmanager/taskHandle/resetInc`,
  taskHandleGetIncInfo: `${dataAccessCfgCurl}taskmanager/taskHandle/getIncInfo`,
  queryBatchIncrementRecordPage: `${dataAccessCfgCurl}taskmanager/taskHistory/queryBatchIncrementRecordPage`,
  queryWaitInfoPageByTaskName: `${dataAccessCfgCurl}taskmanager/taskHandle/queryWaitInfoPageByTaskName`,
  getUpdateWaitOrderPower: `${dataAccessCfgCurl}taskmanager/taskHandle/getUpdateWaitOrderPower`,
  updateWaitOrder: `${dataAccessCfgCurl}taskmanager/taskHandle/updateWaitOrder`,
  queryBatchTaskExecutePage: `${dataAccessCfgCurl}taskmanager/taskHistory/queryBatchTaskExecutePage`,
  querySplitTaskExecutePage: `${dataAccessCfgCurl}taskmanager/taskHistory/querySplitTaskExecutePage`,
  taskRunAgain: `${dataAccessCfgCurl}taskmanager/taskHandle/runAgain`,
  getBatchInfo: `${dataAccessCfgCurl}taskmanager/taskHistory/getBatchInfo`,
  getSplitInfo: `${dataAccessCfgCurl}taskmanager/taskHistory/getSplitInfo`,
  // 获取存储脏数据的ftp信息
  getSaveDirtyDataFtp: `${dataAccessCfgCurl}taskmanager/dataSource/getSaveDirtyDataFtp`,

  // 立即执行
  pointToSpan: `${dataAccessCfgCurl}taskmanager/taskHandle/pointToSpan`,
  taskmanagerGetDataCenter: `${dataAccessCfgCurl}taskmanager/dataSource/getDataCenter`,
  getReadDataSourceTypes: `${dataAccessCfgCurl}taskmanager/dataSource/getReadDataSourceTypesByDataCenterId`,

  getWriteDataSourceTypes: `${dataAccessCfgCurl}taskmanager/dataSource/getWriteDataSourceTypesByDataCenterId`,

  taskmanagerGetDataResourceName: `${dataAccessCfgCurl}taskmanager/dataSource/getDataResourceNameByDataCenterIdAndDataResourceType`,
  taskmanagerGetProjects: `${dataAccessCfgCurl}taskmanager/dataSource/getProjectsByDataResourceId`,
  taskmanagerGetTableNames: `${dataAccessCfgCurl}taskmanager/dataSource/getTableNamesByDataResourceIdAndProjectName`,
  getFileSystemTree: `${dataAccessCfgCurl}taskmanager/dataSource/getFileSystemTree`,
  getTopicTree: `${dataAccessCfgCurl}taskmanager/dataSource/getTopicTree`,
  getDataResourceInfo: `${dataAccessCfgCurl}taskmanager/dataSource/getDataResourceInfo`,
  taskHandleGetResource: `${dataAccessCfgCurl}taskmanager/dataSource/getResource`,
  selectNodeInfoList: `${dataAccessCfgCurl}taskmanager/node/selectNodeInfoList`,
  taskHandleQuery: `${dataAccessCfgCurl}taskmanager/taskHandle/queryById`,
  taskHandleSaveTask: `${dataAccessCfgCurl}taskmanager/taskHandle/saveTask`,
  getTaskCreateDefaultConfig: `${dataAccessCfgCurl}taskmanager/taskHandle/getTaskCreateDefaultConfig`,
  queryNodeInfoPage: `${dataAccessCfgCurl}taskmanager/node/queryNodeInfoPage`,
  nodeStart: `${dataAccessCfgCurl}taskmanager/node/start`,
  nodeStop: `${dataAccessCfgCurl}taskmanager/node/stop`,
  nodeDelete: `${dataAccessCfgCurl}taskmanager/node/delete`,
  setNodeInfo: `${dataAccessCfgCurl}taskmanager/node/setNodeInfo`,
  getTaskConfig: `${dataAccessCfgCurl}taskmanager/node/getTaskConfig`,
  setTaskConfig: `${dataAccessCfgCurl}taskmanager/node/setTaskConfig`,
  pushStandardizeMetaInfo: `${dataAccessCfgCurl}taskmanager/taskHandle/pushStandardizeMetaInfo`,
  setRunSet: `${dataAccessCfgCurl}taskmanager/node/setRunSet`,

  //数据接入 原码表翻译
  getFacturerList: `${dataAccessCfgCurl}taskmanager/std/getFacturerList`,
  getDictionaryNameList: `${dataAccessCfgCurl}taskmanager/std/getDictionaryNameList`,
  getDictionaryById: `${dataAccessCfgCurl}taskmanager/std/getDictionaryById`,

  //数据下发-数据下发对账监控原型页面
  getPageIssueBill: `${proxyFactorygateway}checkrelatedtask/getPageIssueBill`, //列表
  getIssueHistoryBill: `${proxyFactorygateway}checkrelatedtask/getIssueHistoryBill`, //历史比对
  getPageBaseTime: `${proxyFactorygateway}checkrelatedtask/getPageBaseTime`, //基线时间
  saveOrUpdateBaseTime: `${proxyFactorygateway}checkrelatedtask/saveOrUpdateBaseTime`, //保存或修改基线时间
  deleteOneBaseTime: `${proxyFactorygateway}checkrelatedtask/deleteOneBaseTime`, //删除一条基线时间
  quickMultiBaseTime: `${proxyFactorygateway}checkrelatedtask/quickMultiBaseTime`, //快速操作基线时间
  getAcceptCity: `${proxyFactorygateway}checkrelatedtask/getAcceptCity`, //获取数据接收方过滤项
  exportIssueStatistics: `${proxyFactorygateway}checkrelatedtask/exportIssueStatistics`, //导出
  deleteTaskInfo: `${proxyFactorygateway}checkrelatedtask/deleteTaskInfo`, //删除下发对账数据

  //数据质量首页
  quotaUseRatio: `${proxyTypeBasicurl}dataquality/home/quotaUseRatio`, //指标使用率
  focusOnNum: `${proxyTypeBasicurl}dataquality/home/focusOnNum`, //关注报告
  taskStatus: `${proxyTypeBasicurl}dataquality/home/taskStatus`, //检测任务执行情况
  quotaHot: `${proxyTypeBasicurl}dataquality/home/quotaHot`, //指标使用热度
  homeDateQualityTrend: `${proxyTypeBasicurl}dataquality/home/dateQualityTrend`, //存储数据质量变化趋势

  //JZ Controller
  jzController: {
    getBillList: `${proxyTypeReconciliationCurl}reconciliation/jz/bill/getBillList`, //账单总页面查询
    cancelBill: `${proxyTypeReconciliationCurl}reconciliation/jz/bill/cancelBill`, //销账
    getAccessBillById: `${proxyTypeReconciliationCurl}reconciliation/jz/bill/getAccessBillById`, //根据账单编号获取接收方账单详情
    getProviderBillById: `${proxyTypeReconciliationCurl}reconciliation/jz/bill/getProviderBillById`, //根据账单编号获取提供方账单详情
    getSingleBillList: `${proxyTypeReconciliationCurl}reconciliation/jz/bill/getSingleBillList`, //提供方账单/接收方账单查询
    getProviderBillList: `${proxyTypeReconciliationCurl}reconciliation/jz/bill/getProviderBillList`, //提供方账单查询
    getAcceptorBillList: `${proxyTypeReconciliationCurl}reconciliation/jz/bill/getAcceptorBillList`, //提供方账单查询
    getDataOrgFromBill: `${proxyTypeReconciliationCurl}reconciliation/jz/bill/getDataOrg`, //获取数据源
    delete: `${proxyTypeReconciliationCurl}reconciliation/jz/config/delete`, //对账配置删除
    enablePolicy: `${proxyTypeReconciliationCurl}reconciliation/jz/config/enablePolicy`, //对账配置是否启用
    getConfigList: `${proxyTypeReconciliationCurl}reconciliation/jz/config/getConfigList`, //对账配置列表查询
    getPolicyById: `${proxyTypeReconciliationCurl}reconciliation/jz/config/getPolicyById`, //根据配置Id查找对账配置
    getRes: `${proxyTypeReconciliationCurl}reconciliation/jz/config/getRes`, //获取数据仓库的数据源
    saveOrUpdatePolicy: `${proxyTypeReconciliationCurl}reconciliation/jz/config/saveOrUpdatePolicy`, //对账配置保存
    saveOrUpdatePolicyList: `${proxyTypeReconciliationCurl}reconciliation/jz/config/saveOrUpdatePolicyList`, //批量对账配置保存
    saveOrUpdateBaseConfig: `${proxyTypeReconciliationCurl}reconciliation/jz/config/saveOrUpdateBaseConfig`, //基础配置保存&更新
    getSchema: `${proxyTypeReconciliationCurl}reconciliation/jz/config/getSchema`, //根据数据源获取topic
    getDataCenter: `${proxyTypeReconciliationCurl}reconciliation/jz/config/getDataCenter`, //获取数据中心列表
    getBaseConfigs: `${proxyTypeReconciliationCurl}reconciliation/jz/config/getBaseConfigs`, //获取基础配置
    getDataOrgFromConfig: `${proxyTypeReconciliationCurl}reconciliation/jz/config/getDataOrg`, //获取数据源
    getSenderTagArea: `${proxyTypeReconciliationCurl}reconciliation/jz/config/getSenderTagArea`, //传空字符串就行
    // 账单分析 S
    // 盘点分析
    exportAnalyseFile: `${proxyTypeReconciliationCurl}reconciliation/jz/analyse/exportFile`, //盘点分析表格内容导出
    getAnalyseList: `${proxyTypeReconciliationCurl}reconciliation/jz/analyse/getAnalyseList`, // 盘点分析表格内容
    reAnalyse: `${proxyTypeReconciliationCurl}reconciliation/jz/analyse/reAnalyse`, // 手动更新盘点对账
    getDataOrgs: `${proxyTypeReconciliationCurl}reconciliation/jz/analyse/getDataOrgs`,
    getColsName: `${proxyTypeReconciliationCurl}reconciliation/jz/analyse/getColsName`, // 列筛选器 - 获取之前配置的列
    saveColsName: `${proxyTypeReconciliationCurl}reconciliation/jz/analyse/saveColsName`, // 列筛选器 - 保存用户配置

    // 看板
    getAccTrend: `${proxyTypeReconciliationCurl}reconciliation/jz/analyse/getAccTrend`, // 数据对账趋势分析
    getBillStatusStatistics: `${proxyTypeReconciliationCurl}reconciliation/jz/analyse/getBillStatusStatistics`, // 对账单状态分布
    getTotalInfo: `${proxyTypeReconciliationCurl}reconciliation/jz/analyse/getTotalInfo`, // 关键指标值块
    getAnalyseMessage: `${proxyTypeReconciliationCurl}reconciliation/jz/analyse/getMessage`, // 近7日通知消息
    getAnalyseRank: `${proxyTypeReconciliationCurl}reconciliation/jz/analyse/getRank`, // 数据资源排名(rankType='dataResource')/数据来源排名(rankType='dataResource')
    getDataResources: `${proxyTypeReconciliationCurl}reconciliation/jz/analyse/getDataResources`,
    // 账单分析 E
  },
  problemDBCfg: {
    // 获取问题数据采集规则
    getErrorDataCapRuleInfo: `${standardizeCfgCurl}standardizeCfg/errorDataCapRuleInfo`,
    // 保存问题数据采集规则
    saveErrorDataCapRuleInfo: `${standardizeCfgCurl}standardizeCfg/saveErrorDataCapRuleInfo`,
    // 采集问题数据类型Options
    errorDataTypeEnum: `${standardizeCfgCurl}standardizeCfg/errorDataTypeEnum`,
    // 采集数据处理节点Options
    errorDataProcessNodeList: `${standardizeCfgCurl}standardizeCfg/errorDataProcessNodeList`,

    // 获取原始数据属性标注 Options
    objectFieldList: `${standardizeCfgCurl}standardizeCfg/other/objectFieldList`,

    // 问题管理系统采集 E

    // 问题库管理系统 S
    getDataSourceList: `${problemDBCfgUrl}other/dataSourceList`, // 问题数据来源列表
    getProblemTypeList: `${problemDBCfgUrl}other/problemTypeList`, // 问题类型列表
    programTypeEnum: `${problemDBCfgUrl}other/programTypeEnum`, // 程序标识列表
    searchTypeEnum: `${problemDBCfgUrl}other/searchTypeEnum`, // 问题数据检索字段名列表
    backDataPushCfg: `${problemDBCfgUrl}manage/backDataPushCfg`, // 问题数据推送配置回显
    backDataStoreCfg: `${problemDBCfgUrl}manage/backDataStoreCfg`, // 问题数据存储配置回显
    exportDataList: `${problemDBCfgUrl}manage/exportDataList`, // 导出当前问题数据列表
    getProblemManageList: `${problemDBCfgUrl}manage/list`, // 问题数据列表
    saveDataPushCfg: `${problemDBCfgUrl}manage/saveDataPushCfg`, // 保存问题数据推送配置
    saveDataStoreCfg: `${problemDBCfgUrl}manage/saveDataStoreCfg`, // 保存问题数据存储配置
  },
  // 多模态数据处理配置服务
  multiModal: {
    dstFieldList: `${multiModalDPCfg}other/dstFieldList`, // 目标协议字段列表
    dstSysList: `${multiModalDPCfg}other/dstSysList`, // 目标协议系统列表
    dstTableList: `${multiModalDPCfg}other/dstTableList`, // 目标协议列表
    ping: `${multiModalDPCfg}other/ping`, // 测试接口
    platList: `${multiModalDPCfg}other/platList`, // 平台类型列表
    processList: `${multiModalDPCfg}other/processList`, // 数据处理类型列表
    srcFieldList: `${multiModalDPCfg}other/srcFieldList`, // 源字段列表
    srcSysList: `${multiModalDPCfg}other/srcSysList`, // 源协议系统列表
    srcTableList: `${multiModalDPCfg}other/srcTableList`, // 源协议列表
    deleteExitRule: `${multiModalDPCfg}import/delete`, // 删除入库规则
    getExitRuleList: `${multiModalDPCfg}import/list`, // 获取入库规则列表
    saveExitRule: `${multiModalDPCfg}import/save`, // 保存入库规则
    delProcessRule: `${multiModalDPCfg}process/delProcessRule`, // 删除数据处理规则配置
    getProcessRuleList: `${multiModalDPCfg}process/list`, // 获取数据处理规则配置列表
    saveProcessRule: `${multiModalDPCfg}process/saveProcessRule`, // 保存处理规则配置
    deleteRelateConfig: `${multiModalDPCfg}relate/delete`, // 删除数据映射配置
    deleteFieldRelate: `${multiModalDPCfg}relate/deleteFieldRelate`, // 删除数据字段映射配置
    getRelateList: `${multiModalDPCfg}relate/list`, // 数据映射配置列表
    getListFieldRelate: `${multiModalDPCfg}relate/listFieldRelate`, // 数据字段映射配置列表
    saveRelate: `${multiModalDPCfg}relate/save`, // 保存数据映射配置
    saveFieldRelate: `${multiModalDPCfg}relate/saveFieldRelate`, // 保存数据字段映射配置
    deleteFilter: `${multiModalDPCfg}filter/delete`, // 删除筛选规则
    exportFilter: `${multiModalDPCfg}filter/export`, // 导出筛选规则文件
    importFilter: `${multiModalDPCfg}filter/import`, // 导入筛选规则文件
    getFilterList: `${multiModalDPCfg}filter/list`, // 数据筛选规则列表
    saveFilter: `${multiModalDPCfg}filter/save`, // 保存筛选规则
    downLoadFilterTemplate: `${multiModalDPCfg}filter/download`, // 导出筛选规则模板
    getConstList: `${multiModalDPCfg}other/constValueList`, // 导出筛选规则模板
  },
  qualityHome: {
    staticsTotal: `${proxyTypeBasicurl}dataquality/home/staticsTotal`, //首页的四张统计卡片
    getAlarmTrend: `${proxyTypeBasicurl}dataquality/home/alarmTrend`, //质量告警趋势
    getAlarmTop: `${proxyTypeBasicurl}dataquality/home/alarmTop`, //质量告警Top10
    getImportantDQCList: `${proxyTypeBasicurl}dataquality/alarm/getImportantDQCList`,

    delImportantDQCResult: `${proxyTypeBasicurl}dataquality/alarm/delImportantDQCResult`, //删除关注按钮
    getGovernStatus: `${proxyTypeBasicurl}dataquality/alarm/getGovernStatus`, //过滤-治理过程

    getResultSrcFilter: `${proxyTypeBasicurl}dataquality/alarm/getResultSrcFilter`, // 过滤-质检类型

    getDQCList: `${proxyTypeBasicurl}dataquality/alarm/getDQCList`, // 添加关注按钮-弹出框中的列表
    addImportantDQCResult: `${proxyTypeBasicurl}dataquality/alarm/addImportantDQCResult`, // 添加关注-弹出框的关注按钮

    getGovernDetail: `${proxyTypeBasicurl}dataquality/alarm/getGovernDetail`, // 详情
  }, //数据质量首页相关接口
}

export default BaseUrl

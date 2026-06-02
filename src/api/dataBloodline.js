import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/*数据血缘的 请求接口 */

/**
 * 新数据血缘接口
 */
export function getAccessNode(params) {
  return http.$http.post(BaseUrl.getAccessNodeUrl, params, 'json')
}

export function getProcessNode(params) {
  return http.$http.post(BaseUrl.getProcessNodeUrl, params, 'json')
}

export function getInProcessNode(params) {
  return http.$http.post(BaseUrl.getInProcessNodeUrl, params, 'json')
}

export function getAppNode(params) {
  return http.$http.post(BaseUrl.getAppNodeUrl, params, 'json')
}

export function getNodeRelation(params) {
  return http.$http.post(BaseUrl.getNodeRelationUrl, params, 'json')
}

export function getSectionNodeRelation(params) {
  return http.$http.post(BaseUrl.getSectionNodeRelationUrl, params, 'json')
}

/**
 * 字段血缘
 */
export function getFieldInfoList(params) {
  return http.$http.post(BaseUrl.getFieldInfoListUrl, params, 'json')
}

export function getSectionFieldRelation(params) {
  return http.$http.post(BaseUrl.getSectionFieldRelationUrl, params, 'json')
}

/**
 * 旧版数据血缘接口
 */

/**
 *  搜索按钮的查询事件 点击查询之后获取左侧列表中的数据
 *  查询出匹配到的 血缘关系节点信息
 * @param params   String queryinfo;		//查询数据 -- 协议名英文名（jz_xx）、协议中文名、表英文名(不包含项目名)
                   String querytype;	//值域：“like”：模糊匹配  “exact”：精确查询
 * @returns {*} 页面上的数据信息  数据接入 ——> 卡口数据
 */
export function getAllBloodlineNode(params) {
  return http.$http.post(BaseUrl.getAllBloodlineNodeUrl, params, 'json')
}

/**
 * 当点击左侧节点信息之后，获取该节点的链路血缘图
 * @param params
 * @returns {*}
 */
export function getOneBloodlineNodeLink(params) {
  return http.$http.post(BaseUrl.getOneBloodlineNodeLinkUrl, params, 'json')
}
/**
 * 锁定节点之后将相关数据插入到缓存中
 * @param params
 * @returns {*}
 */
export function getPutNodeToCache(params) {
  return http.$http.post(BaseUrl.getPutNodeToCacheUrl, params, 'json')
}
/**
 * 获取缓存中的数据
 * @param params
 * @returns {*}
 */
export function getNodePageCacheById(params) {
  return http.$http.get(BaseUrl.getNodePageCacheByIdUrl, params, 'json')
}

export function delNodeCache(params) {
  return http.$http.delete(BaseUrl.delNodeCacheUrl, params, 'json')
}

/**
 * 当点击筛选条件之后，获取该节点的链路血缘图
 * @param params
 * @returns {*}
 */
export function getPageBloodlineFilter(params) {
  return http.$http.post(BaseUrl.getPageBloodlineFilterUrl, params, 'json')
}

/**
 *  点击节点之后 查询上一个流程/下一个流程 的数据  将数据都存储到 child 列表中
 */
export function getNextProcessByClickNode(params) {
  return http.$http.post(BaseUrl.getNextProcessByClickNodeUrl, params, 'json')
}

export function exportApplicationSystemError(params) {
  return http.$http.post(
    BaseUrl.exportApplicationSystemErrorUrl,
    params,
    'json',
    'arraybuffer'
  )
}

/**
 *  根据所有的id列表
 * @param params
 */
export function getAllColumnByIds(params) {
  return http.$http.post(BaseUrl.getAllColumnByIdsUrl, params, 'json')
}

/**
 * 根据查询条件获取表字段血缘关系
 */
export function getFieldRelationNodeLink(params) {
  return http.$http.post(BaseUrl.getFieldRelationNodeUrl, params, 'json')
}

// getNextOneBloodlineNodeLinkUrl
export function getNextOneBloodlineNodeLink(params) {
  return http.$http.post(BaseUrl.getNextOneBloodlineNodeLinkUrl, params, 'json')
}

/**
 * 获取大数据库类型
 */
export function getLocalDataBaseType() {
  return http.$http.get(BaseUrl.getLocalDataBaseTypeUrl, 'json')
}

/**
 *  获取数据加工的字段血缘信息
 * @returns {{post: string, get: string, delete: string, put: string}}
 */
export function getAllProcessColumnById(params) {
  return http.$http.post(BaseUrl.getAllProcessColumnByIdUrl, params, 'json')
}

/**
 * 数据加工字段血缘关系的获取
 * @param params
 * @returns {*}
 */
export function getDataProcessColumnLink(params) {
  return http.$http.post(BaseUrl.getDataProcessColumnLinkUrl, params, 'json')
}

/**
 * 查询数据血缘中指定表的影响因素的数据
 */
export function getImpactAnalysis(params) {
  return http.$http.post(BaseUrl.getImpactAnalysisUrl, params, 'json')
}
/**
 * 导出数据血缘中的详情
 */

export function impactAnalysisDownload(param) {
  return http.$http.post(
    BaseUrl.impactAnalysisDownloadUrl,
    param,
    'json',
    'arraybuffer'
  )
}

export function exportImpactAnalyseExcel(param) {
  const { nodeId } = param
  return http.$http.get(
    `${BaseUrl.exportImpactAnalyseExcel}?nodeId=${nodeId}`,
    {},
    'json',
    'arraybuffer'
  )
}

/**
 * 页面上隐藏应用血缘的节点信息，加工血缘的节点直接连接应用血缘模型的节点
 */

export function pageHiddenNode(params) {
  return http.$http.post(BaseUrl.pageHiddenNodeUrl, params, 'json')
}

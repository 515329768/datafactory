import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/*文件目录查询*/
export function createInstructionsTreeNodes() {
  return http.$http.post(BaseUrl.getInstructionsTreeNodesUrl, '', 'json')
}

/*文件目录点击查询接口*/
export function getEditerContentFromNode(params) {
  return http.$http.get(BaseUrl.getEditerContentFromNodeUrl, params, 'json')
}

/*文件保存*/
export function updateInstructionsContent(params) {
  return http.$http.post(BaseUrl.updateInstructionsContentUrl, params, 'json')
}

/*新增节点*/
export function addInstructionsName(params) {
  return http.$http.get(BaseUrl.addInstructionsNameUrl, params, 'json')
}

/*删除节点*/
export function deleteInstructions(params) {
  return http.$http.get(BaseUrl.deleteInstructionsUrl, params, 'json')
}

/*删除节点*/
export function updateInstructionsName(params) {
  return http.$http.get(BaseUrl.updateInstructionsNameUrl, params, 'json')
}

/*导出接口*/
export function exportEditerContent(param) {
  return http.$http.post(
    BaseUrl.exportEditerContentUrl,
    param,
    'json',
    'arraybuffer'
  )
}

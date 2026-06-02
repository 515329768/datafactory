/*
 * @Author: your name
 * @Date: 2024-04-25 13:14:58
 * @LastEditTime: 2024-06-24 15:41:10
 * @LastEditors: your name
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \governance-v2.3.0\src\store\getters.js
 */
const getters = {
  sidebar: (state) => state.app.sidebar,
  device: (state) => state.app.device,
  token: (state) => state.user.token,
  userInfo: (state) => state.user.userInfo,
  name: (state) => state.user.name,
  roles: (state) => state.user.roles,
  reportIDOff: (state) => state.common.reportIDOff,
  reportIDIn: (state) => state.common.reportIDIn,
  num: (state) => state.common.num,
  ETLJobList: (state) => state.common.ETLJobList,
  reportDate: (state) => state.common.reportDate,
  visitedViews: (state) => state.tagsView.visitedViews,
  cachedViews: (state) => state.tagsView.cachedViews,
  mainTitle: (state) => state.common.mainTitle,
  dialogSetVisible: (state) => state.common.dialogSetVisible,
}
export default getters

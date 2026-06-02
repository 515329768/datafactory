/*
 * @Author: chengqiaoli
 * @Date: 2024-07-05 17:31:11
 * @LastEditors: Do not edit
 * @LastEditTime: 2024-07-12 14:14:16
 * @Description:
 * @FilePath: \governance\src\store\modules\user.js
 */
const user = {
  namespaced: true,
  state: {
    userInfo: {
      userId: '',
      userName: '',
      isAdmin: false,
    },
  },

  mutations: {
    SET_USERINFO: (state, userInfo) => {
      state.userInfo = userInfo
    },
  },
}

export default user

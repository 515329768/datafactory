<template>
  <div>
    <div class="nav-box">
      <h1 @mouseenter="hideSubNav()">
        <img
          src="~@/assets/navicon/logo.png"
          alt
          @click="
            navClick(localUrl, '', defaultUrl, '0', systemName, -1, -1, -1)
          "
        />
      </h1>
      <div class="nav-bar">
        <div
          class="nav-data"
          v-for="(item, index) in navdata"
          :key="index"
          @mouseleave="hideSubNav()"
        >
          <div
            class="nav-item"
            :class="{
              active: current == index,
              'click-active': currentClick == index,
            }"
            v-if="item.navShow == 1"
            @mouseenter="showSubNav(index)"
            @click="
              navClick(
                localUrl,
                item.navIp,
                item.navLink,
                item.navBlank,
                item.navName,
                index,
                -1,
                -1
              )
            "
          >
            <div class="nav-item-icon" :class="item.navClass"></div>
            <span>{{ item.navName }}</span>
            <div
              class="tips"
              v-if="item.diretory && item.diretory.length !== 0"
            ></div>
          </div>
          <div
            class="sub-nav-bar"
            v-if="
              item.diretory && item.diretory.length !== 0 && index == current
            "
          >
            <div class="sub-conten">
              <div
                class="sub-nav-item"
                v-for="(subitem, i) in item.diretory"
                :key="i"
              >
                <div
                  class="sub-item-name-d"
                  v-if="
                    subitem.diretory &&
                    subitem.diretory.length !== 0 &&
                    subitem.diretory != null
                  "
                >
                  {{ subitem.navName }}
                </div>
                <div
                  class="sub-item-name"
                  :class="{
                    'sub-item-name-active':
                      currentClick == index && subCurrentClick == i,
                  }"
                  v-else
                  @click="
                    navClick(
                      localUrl,
                      subitem.navIp,
                      subitem.navLink,
                      subitem.navBlank,
                      subitem.navName,
                      index,
                      i,
                      -1
                    )
                  "
                >
                  <span>{{ subitem.navName }}</span>
                </div>
                <ul>
                  <li v-for="(diritem, j) in subitem.diretory" :key="j">
                    <a
                      v-if="diritem.navShow == 1"
                      :class="{
                        'three-active':
                          currentClick == index &&
                          subCurrentClick == i &&
                          threeCurrentClick == j,
                      }"
                      @click="
                        navClick(
                          localUrl,
                          diritem.navIp,
                          diritem.navLink,
                          diritem.navBlank,
                          diritem.navName,
                          index,
                          i,
                          j
                        )
                      "
                      href="javascript:void(0)"
                      >{{ diritem.navName }}</a
                    >
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="set-avator" @mouseenter="hideSubNav()">
        <el-icon class="question-btn"><el-icon-question /></el-icon>
        <div class="setbtn" title="设置" @click="openDialog()"></div>
        <el-popover placement="bottom" width="160" v-model="popverVisible">
          <p>确定登出吗</p>
          <div style="text-align: right; margin: 0">
            <el-button size="mini" type="text" @click="popverVisible = false"
              >取消</el-button
            >
            <el-button type="primary" size="mini" @click="logoutFn()"
              >确定</el-button
            >
          </div>
          <el-button class="avator" slot="reference"></el-button>
        </el-popover>
        <div class="username">{{ userName }}</div>
      </div>
    </div>
    <div id="pageTitle" class="page-title">
      <div id="pageTitleDiv"></div>
    </div>
    <iframe
      id="myFrameId"
      name="myFrameName"
      src
      frameborder="0"
      class="con-frame"
      scrolling="no"
      :min-height="scrollerHeight"
      width="100%"
    ></iframe>

    <div class="my-diolog" :height="scrollerHeight">
      <el-dialog
        class="tableRegisterDialog"
        :title="dialogTitle"
        :visible.sync="dialogSetVisible"
        @close="closeDialog"
        :close-on-click-modal="true"
      >
        <div class="set-nav">
          <div
            v-for="(item, index) in setnavData"
            :key="index"
            :class="{ dialogactive: dialogcurrent == index }"
            @click="dialogClick(index)"
          >
            <span>{{ item.name }}</span>
          </div>
        </div>
        <div
          class="content-diolog"
          v-for="(item, i) in setnavData"
          :key="i"
          height="100%"
        >
          <iframe
            v-if="dialogcurrent == i"
            :src="item.page_url + '?parentId=' + item.id"
            frameborder="0"
            scrolling="no"
            id="dialogIframeId"
            width="100%"
            :height="dgscrollerHeight"
          ></iframe>
        </div>
      </el-dialog>
    </div>

    <div id="foot" class="footer">
      CopyRight ©2020 杭州三汇数字信息技术有限公司 版权所有
    </div>
  </div>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import { getNavBarData, getSetData } from '@/api/navAllData'
import { ElMessage as Message } from 'element-plus'
import { Decrypt } from '@/plugins/crypopjs'
import { logout } from '@/api/login.js'

export default {
  components: {
    ElIconQuestion,
  },
  name: 'NavBar',
  data() {
    return {
      dialogcurrent: 0,
      popverVisible: false,
      navdata: null,
      current: null,
      currentClick: null,
      subCurrentClick: null,
      threeCurrentClick: null,
      userName: null,
      userId: null,
      isAdmin: null,
      organId: null,
      jsessionId: null,
      src: null,
      title: null,
      localUrl: window.apiHostSetting.VUE_APP_DATAGOVERNACEMAINWEB,
      defaultUrl: window.apiHostSetting.DATA_IFRAMESRC,
      introduction: window.apiHostSetting.DATA_INTRODUCTION,
      dialogTitle: '设置',
      dialogSetVisible: false,
      setnavData: '',
      systemName: window.systemName,
    }
  },
  methods: {
    logoutFn() {
      return new Promise((resolve, reject) => {
        logout()
          .then((res) => {
            const data = res && res.data
            const systemHost = window.location.href.substring(
              0,
              window.location.href.indexOf('/governance')
            )
            const logoutUrl = data + '?service=' + systemHost + '/governance'
            window.location.href = `${logoutUrl}`

            resolve(res)
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    showSubNav(index) {
      this.current = index
    },
    hideSubNav() {
      this.current = null
    },
    navClick(localurl, ip, link, isblank, title, index, subIndex, threeIndex) {
      this.title = title
      sessionStorage.removeItem('ruleConfigID')
      sessionStorage.removeItem('dataCommonConfigId')
      sessionStorage.removeItem('queryBloodParameter')
      if (isblank == 1) {
        if (
          link !== null &&
          link !== 'undefined' &&
          ip != null &&
          ip != 'undefined'
        ) {
          window.open(
            localurl +
              '?src=' +
              encodeURIComponent(ip + link) +
              '&title=' +
              title +
              '&index=' +
              index +
              '&subIndex=' +
              subIndex +
              '&threeIndex=' +
              threeIndex
          )
        }
      } else if (isblank == 0) {
        if (
          link !== null &&
          link !== 'undefined' &&
          ip != null &&
          ip != 'undefined'
        ) {
          window.location.href =
            localurl +
            '?src=' +
            encodeURIComponent(ip + link) +
            '&title=' +
            title +
            '&index=' +
            index +
            '&subIndex=' +
            subIndex +
            '&threeIndex=' +
            threeIndex
        }
      } else if (isblank == 2) {
        if (
          link !== null &&
          link !== 'undefined' &&
          ip != null &&
          ip != 'undefined'
        ) {
          window.open(ip + link)
        }
      }
    },
    getParameter(query, param) {
      var iLen = param.length
      var iStart = query.indexOf(param)
      if (iStart == -1) return ''
      iStart += iLen + 1
      var isEnd = query.indexOf('&', iStart)
      if (isEnd == -1) return query.substring(iStart)
      return query.substring(iStart, isEnd)
    },
    getPramas(url) {
      this.userName = Decrypt(decodeURIComponent(this.$route.query.userName))
      this.userId = Decrypt(decodeURIComponent(this.$route.query.userId))
      this.organId = this.$route.query.organId
      this.jsessionId = this.$route.query.JSESSIONID
      this.isAdmin = Decrypt(decodeURIComponent(this.$route.query.isAdmin))
      this.src = this.$route.query.src
      this.title = this.$route.query.title
      this.currentClick = this.$route.query.index
      this.subCurrentClick = this.$route.query.subIndex
      this.threeCurrentClick = this.$route.query.threeIndex
      if (this.title == null || this.title == 'undefined') {
        this.title = this.systemName
      }
      document.cookie = 'JSESSIONID=' + this.jsessionId + ';path=/'

      if (url && url.indexOf('userId') != -1) {
        if (
          this.getParameter(url, 'userId') != null &&
          this.getParameter(url, 'userId') != 'undefined' &&
          this.getParameter(url, 'userName') != null &&
          this.getParameter(url, 'userName') != 'undefined'
        ) {
          if (url && url.indexOf('src') != -1) {
            if (this.src != null && this.src != 'undefined') {
              document.getElementById('myFrameId').src = decodeURIComponent(
                this.getParameter(url, 'src')
              )
            } else {
              document.getElementById('myFrameId').src = this.defaultUrl
            }
          } else {
            document.getElementById('myFrameId').src = this.defaultUrl
          }
        } else {
          this.gotoLogin()
        }
      } else {
        this.gotoLogin()
      }
      if (
        this.title == '数据工厂' ||
        this.title.indexOf('数据处理') != -1 ||
        this.title.indexOf('系统信息管理首页') != -1 ||
        this.title.indexOf('系统信息管理') != -1 ||
        this.title.indexOf('索引文件字典信息') != -1 ||
        this.title.indexOf('关联字典规则管理') != -1 ||
        this.title.indexOf('归一化字典规则管理') != -1 ||
        this.title.indexOf('其他配置管理') != -1 ||
        this.title.indexOf('分发规则管理') != -1 ||
        this.title.indexOf('入库管理') != -1 ||
        this.title.indexOf('处理规则首页') != -1 ||
        this.title.indexOf('数据提取规则') != -1
      ) {
        document.getElementById('pageTitle').remove()
        document.getElementById('myFrameId').style.marginTop = '50px'
        document.getElementById('myFrameId').height = window.innerHeight - 70
        document.getElementById('myFrameId').minHeight = window.innerHeight - 70
      } else {
        document.getElementById('pageTitleDiv').innerHTML = this.title
      }
    },
    reinitIframe() {
      document.getElementById('myFrameId').height = window.innerHeight - 112
    },
    getNavAllData() {
      console.log('getNavAllData');
      return new Promise((resolve, reject) => {
        getNavBarData()
          .then((response) => {
            resolve(response)
            this.navdata = response.data.diretory;
            console.log('this.navdata' + this.navdata);
          })
          .catch((error) => {
            console.log(error)
            reject(error)
          })
      })
    },
    sendMessage(messageText, type) {
      if (type === 'error') {
        return Message({
          message: messageText,
          type: 'error',
          duration: 3 * 1000,
        })
      } else {
        return Message({
          message: messageText,
          type: 'info',
          duration: 3 * 1000,
        })
      }
    },
    gotoLogin() {
      window.location.href =
        window.apiHostSetting.VUE_APP_DATAGOVERNACEMAINWEB +
        '?src=' +
        this.src +
        '&title=' +
        this.title
    },
    getSetAllData() {
      return new Promise((resolve, reject) => {
        getSetData()
          .then((response) => {
            resolve(response)
            this.setnavData = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    openDialog() {
      this.dialogSetVisible = true
    },
    closeDialog() {
      this.dialogSetVisible = false
      this.dialogcurrent = 0
    },
    dialogClick(index, url) {
      this.dialogcurrent = index
    },
  },
  created() {},
  mounted() {
    this.reinitIframe()
    this.getPramas(window.location.href)
    this.getNavAllData()
    this.getSetAllData()
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 112 + 'px'
    },
    dgscrollerHeight: function () {
      return window.innerHeight - 300 + 'px'
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
body {
  overflow-x: hidden;
  overflow-y: hidden;
}
.nav-box {
  width: 100%;
  height: 50px;
  background: linear-gradient(-90deg, #5c88f7 0%, #0eb0f4 100%),
    linear-gradient(#1698f3, #1698f3);
  box-shadow: 0 3px 8px #ccc;
  position: fixed;
  top: 0;
  z-index: 1;
}
h1 {
  margin: 10px 0 0 20px;
  float: left;
}
h1 img {
  width: 140px;
  height: auto;
}
h1 img:hover {
  cursor: pointer;
}
.set-avator {
  position: absolute;
  top: 0;
  right: 20px;
}
.set-avator div {
  float: left;
  margin-right: 15px;
}
.set-avator .setbtn {
  width: 16px;
  height: 16px;
  background: url(~@/assets/navicon/set.png) no-repeat;
  margin-top: 19px;
}
.set-avator .setbtn:hover {
  cursor: pointer;
  background: url(~@/assets/navicon/set-active.png) no-repeat;
}
.set-avator .question-btn {
  float: left;
  margin: 18px;
  font-size: 18px;
  color: #fff;
}
.set-avator .question-btn:hover {
  cursor: pointer;
  color: #00f0ff;
}

.set-avator .avator {
  width: 49px;
  height: 49px;
  margin-top: 2px;
  background: url(~@/assets/navicon/avator.png) no-repeat;
  border: none;
}
.set-avator .avator:hover {
  cursor: pointer;
  background: url(~@/assets/navicon/avator-active.png) no-repeat;
  border: none;
}
.username {
  font-size: 14px;
  color: #fff;
  line-height: 50px;
}
.nav-bar {
  line-height: 50px;
  color: #fff;
  margin: 0 auto;
}
.nav-bar .nav-data {
  width: 100%;
  position: relative;
  left: 16%;
}
.nav-bar .nav-item {
  width: 146px;
  height: 50px;
  text-align: center;
  cursor: pointer;
  float: left;
  position: relative;
}
.nav-bar .nav-item.active {
  background: #1975cc;
  color: #00f0ff;
}
.nav-bar .nav-item.click-active {
  color: #00f0ff;
}
.nav-bar .nav-item span {
  margin-left: -9px;
}
.nav-item .nav-item-icon {
  width: 22px;
  height: 18px;
  background: url(~@/assets/navicon/icon1.png) no-repeat;
  float: left;
  margin: 15px -8px 0px 13px;
}
.tips {
  width: 8px;
  height: 4px;
  background: url(~@/assets/navicon/tip.png) no-repeat;
  position: absolute;
  right: 9px;
  top: 23px;
}
.nav-item.active .tips {
  background: url(~@/assets/navicon/tip-active.png) no-repeat;
  transform: rotate(180deg);
  transition: all 0.3s ease 0s;
}
.nav-item.click-active .tips {
  background: url(~@/assets/navicon/tip-active.png) no-repeat;
}
.nav-item-icon.import {
  background: url(~@/assets/navicon/icon1.png) no-repeat;
}
.nav-item.active .nav-item-icon.import,
.nav-item.click-active .nav-item-icon.import {
  background: url(~@/assets/navicon/icon1-active.png) no-repeat;
}
.nav-item-icon.handle {
  background: url(~@/assets/navicon/icon2.png) no-repeat;
}
.nav-item.active .nav-item-icon.handle,
.nav-item.click-active .nav-item-icon.handle {
  background: url(~@/assets/navicon/icon2-active.png) no-repeat;
}
.nav-item-icon.govern {
  background: url(~@/assets/navicon/icon3.png) no-repeat;
}
.nav-item.active .nav-item-icon.govern,
.nav-item.click-active .nav-item-icon.govern {
  background: url(~@/assets/navicon/icon3-active.png) no-repeat;
}
.nav-item-icon.manage {
  background: url(~@/assets/navicon/icon4.png) no-repeat;
}
.nav-item.active .nav-item-icon.manage,
.nav-item.click-active .nav-item-icon.manage {
  background: url(~@/assets/navicon/icon4-active.png) no-repeat;
}
.nav-item-icon.approval {
  background: url(~@/assets/navicon/icon5.png) no-repeat;
}
.nav-item.active .nav-item-icon.approval,
.nav-item.click-active .nav-item-icon.approval {
  background: url(~@/assets/navicon/icon5-active.png) no-repeat;
}
.nav-item-icon.organ {
  background: url(~@/assets/navicon/icon6.png) no-repeat;
}
.nav-item.active .nav-item-icon.organ,
.nav-item.click-active .nav-item-icon.organ {
  background: url(~@/assets/navicon/icon6-active.png) no-repeat;
}
.nav-item-icon.screen {
  background: url(~@/assets/navicon/icon7.png) no-repeat;
}
.nav-item.active .nav-item-icon.screen {
  background: url(~@/assets/navicon/icon7-active.png) no-repeat;
}
.sub-nav-bar {
  width: 100%;
  height: auto;
  position: absolute;
  top: 50px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  left: -16%;
  background-color: rgba(255, 255, 255, 0.9);
  padding: 20px 0;
}
.sub-nav-bar .sub-conten {
  width: 53%;
  height: 100%;
  margin: 0 auto;
}
.sub-nav-bar .sub-nav-item {
  float: left;
  width: 13%;
  line-height: 26px;
  font-size: 14px;
}

.sub-nav-bar .sub-item-name {
  color: $mainColor;
  padding-left: 10px;
  width: 100%;
  font-weight: 600;
  height: 26px;
}
.sub-nav-bar .sub-item-name span {
  padding: 0 5px;
  display: inline-block;
}
.sub-nav-bar .sub-item-name:hover span {
  border-bottom: 2px solid $mainColor;
}
.sub-nav-bar .sub-item-name.sub-item-name-active {
  color: #005fb9;
}
.sub-nav-bar .sub-item-name-d {
  color: $mainColor;
  padding-left: 10px;
  width: 100%;
  font-weight: 600;
  height: 26px;
}
.sub-nav-bar .sub-item-name:hover {
  cursor: pointer;
}
.sub-nav-bar ul {
  color: #606266;
  list-style: none;
  margin: 0;
  padding: 0;
  line-height: 32px;
  font-size: 13px;
}
.sub-nav-bar ul a {
  padding-left: 10px;
  display: block;
  width: 100%;
}
.sub-nav-bar ul a.three-active {
  color: #5989f7;
}

.sub-nav-bar ul a:hover {
  color: $mainColor;
  display: block;
  width: 100%;
}
.con-frame {
  margin-top: 92px;
}
.footer {
  width: 100%;
  height: 30px;
  background: linear-gradient(-170deg, #5c88f7 0%, #0eb0f4 100%),
    linear-gradient(#1698f3, #1698f3);
  position: fixed;
  bottom: 0;
  left: 0;
  text-align: center;
  line-height: 30px;
  color: #fff;
  font-size: 12px;
}
.set-nav {
  float: left;
  width: 13%;
}

.set-nav div {
  width: 90px;
  height: 34px;
  text-align: center;
  line-height: 34px;
  border: 1px solid $mainColor;
  border-radius: 4px;
  margin: 20px;
  font-size: 14px;
  color: $mainColor;
}
.set-nav div:hover {
  cursor: pointer;
  color: #fff;
  background: linear-gradient(-90deg, #5c88f7 0%, #0eb0f4 100%),
    linear-gradient(#1698f3, #1698f3);
}
.set-nav div.dialogactive {
  color: #fff;
  background: linear-gradient(-90deg, #5c88f7 0%, #0eb0f4 100%),
    linear-gradient(#1698f3, #1698f3);
}
.content-diolog {
  float: right;
  width: 87%;
  position: relative;
  top: 0;
}

@media screen and (max-width: 1700px) {
  .nav-bar .nav-data {
    left: 12%;
  }
  .sub-nav-bar {
    left: -12%;
  }
  .sub-nav-bar .sub-conten {
    width: 60%;
  }
}
@media screen and (max-width: 1600px) {
  .sub-nav-bar .sub-conten {
    width: 63%;
  }
}
@media screen and (max-width: 1550px) {
  .nav-bar .nav-data {
    left: 8%;
  }
  .sub-nav-bar {
    left: -8%;
  }
  .sub-nav-bar .sub-conten {
    width: 65%;
  }
}
@media screen and (max-width: 1440px) {
  .sub-nav-bar .sub-conten {
    width: 69%;
  }
}
@media screen and (min-width: 1330px) and (max-width: 1439px) {
  .nav-bar .nav-data {
    left: 5%;
  }
  .sub-nav-bar {
    left: -5%;
  }
  .sub-nav-bar .sub-conten {
    width: 74%;
  }
}
@media screen and (min-width: 1200px) and (max-width: 1329px) {
  .nav-bar .nav-data {
    left: 2.5%;
  }
  .sub-nav-bar {
    left: -2.5%;
  }
  .sub-nav-bar .sub-conten {
    width: 83%;
  }
}
@media screen and (min-width: 1000px) and (max-width: 1199px) {
  .nav-bar .nav-data {
    left: 1.5%;
  }
  .sub-nav-bar {
    left: -1.5%;
  }
  .sub-nav-bar .sub-conten {
    width: 83%;
  }
}
.page-title {
  background-color: #fff;
  height: 42px;
  width: 100%;
  padding: 12px 10px 12px 34px;
  border-bottom: 1px solid #dfe1e5;
  position: fixed;
  top: 50px;
  font-size: 16px;
  color: #303133;
}

.page-title div:before {
  content: '';
  display: inline-block;
  position: absolute;
  left: 20px;
  margin-top: 1px;
  width: 4px;
  height: 15px;
  background-color: $mainColor;
}
</style>

<style>
.my-diolog .el-dialog__wrapper .el-dialog {
  width: 80%;
  position: absolute;
  margin: 0 !important;
  top: 50%;
  left: 50%;
  transform: translate(calc(-50% + 0.5px), calc(-50% + 0.5px));
}
.my-diolog .el-dialog__body {
  overflow: hidden;
}
</style>

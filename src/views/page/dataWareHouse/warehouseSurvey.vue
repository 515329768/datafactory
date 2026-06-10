<template>
  <div class="warehouse-survey">
    <div class="tab-div">
      <el-button
        class="customBtn"
        size="small"
        :icon="ElIconEdit"
        @click="editDataResource"
        :disabled="disabledEdit"
        >编辑</el-button
      >
      <el-button
        type="primary"
        size="small"
        :icon="ElIconRefresh"
        @click="refreshDataResource"
        >同步</el-button
      >
    </div>
    <div class="info-wrapper">
      <div class="info-div">
        <div class="info-left">
          <el-row
            ><span class="info-label">托管标识：</span
            ><span class="info-value">{{
              formInfo.isLocal === 0
                ? ''
                : formInfo.isLocal === 1
                ? '未托管'
                : '托管'
            }}</span></el-row
          >
          <el-row
            ><span class="info-label">仓库类型：</span
            ><span class="info-value">{{ formInfo.resType }}</span></el-row
          >
          <el-row
            ><span class="info-label">仓库名称：</span
            ><span class="info-value">{{ formInfo.resName }}</span></el-row
          >
          <el-row
            ><span class="info-label">数据中心：</span
            ><span class="info-value">{{ formInfo.centerName }}</span></el-row
          >
          <el-row
            ><span class="info-label">管理单位：</span
            ><span class="info-value">{{ formInfo.manageUnit }}</span></el-row
          >
          <el-row class="connect-status-row">
            <span class="info-label">连通状态：</span>
            <span class="info-value">
              {{
                formInfo.status === 0
                  ? ''
                  : formInfo.status === 1
                  ? '正常'
                  : '异常'
              }}
              <el-icon class="connect-status"><el-icon-loading /></el-icon>
              <i class="connect-status el-icon-status-normal"></i>
              <i class="connect-status el-icon-status-abnormal"></i>
              <el-button
                class="customBtn"
                size="small"
                :icon="ElIconEdit"
                @click="testConnect"
                >测试</el-button
              >
            </span>
          </el-row>

          <template
            v-for="(item, index) of formCreateRule"
            :key="item?.field ?? index"
          >
            <el-row v-if="item && !item.hidden">
              <el-col class="info-label">{{ item.title }}：</el-col>
              <el-col :span="15" class="info-value">{{
                connectInfo[item.field] &&
                (item.field.toLowerCase().indexOf('password') != -1 ||
                  item.field.toLowerCase().indexOf('accesskey') != -1)
                  ? connectInfo[item.field].replace(new RegExp('\.', 'g'), '•')
                  : connectInfo[item.field]
              }}</el-col>
            </el-row>
          </template>

          <el-row
            ><span class="info-label">仓库描述：</span
            ><span class="info-value">{{ formInfo.remark }}</span></el-row
          >
        </div>
        <div class="info-right">
          <div class="info-chart">
            <div class="statistics-content">
              <el-row
                v-if="
                  classify.indexOf('文本') == -1 &&
                  classify.indexOf('队列') == -1 &&
                  resourceType != 'redis'
                "
              >
                <span class="info-label">当前数据总数</span>
                <span>：</span>
                <span class="info-value">{{ overviewInfo.dataSum }}</span>
              </el-row>
              <el-row>
                <span class="info-label">当前探查数据</span>
                <span>：</span>
                <span class="info-value">{{ overviewInfo.detectNum }}</span>
              </el-row>
              <el-row
                v-if="
                  classify.indexOf('文本') == -1 &&
                  classify.indexOf('队列') == -1 &&
                  resourceType != 'redis'
                "
              >
                <span class="info-label">当前对标资源</span>
                <span>：</span>
                <span class="info-value">{{ overviewInfo.standNum }}</span>
              </el-row>
              <el-row
                v-if="
                  classify.indexOf('文本') == -1 &&
                  classify.indexOf('队列') == -1 &&
                  resourceType != 'redis' &&
                  formInfo.isLocal == 2
                "
              >
                <span class="info-label">当前注册资源</span>
                <span>：</span>
                <span class="info-value">{{ overviewInfo.registerNum }}</span>
              </el-row>
            </div>
            <div class="statistics-chart">
              <div class="chart-item">
                <h5 style="color: #00c2de">{{ overviewInfo.detectRate }}</h5>
                <div class="item-outside">
                  <div
                    class="item-inner item-inner-one"
                    :style="{ height: overviewInfo.detectRate }"
                  ></div>
                </div>
                <span>探查</span>
              </div>
              <div
                class="chart-item"
                v-if="
                  classify.indexOf('文本') == -1 &&
                  classify.indexOf('队列') == -1 &&
                  resourceType != 'redis'
                "
              >
                <h5 style="color: #02df7e">{{ overviewInfo.standRate }}</h5>
                <div class="item-outside">
                  <div
                    class="item-inner item-inner-two"
                    :style="{ height: overviewInfo.standRate }"
                  ></div>
                </div>
                <span>对标</span>
              </div>
              <div
                class="chart-item"
                v-if="
                  classify.indexOf('文本') == -1 &&
                  classify.indexOf('队列') == -1 &&
                  resourceType != 'redis' &&
                  formInfo.isLocal == 2
                "
              >
                <h5 style="color: #f2ab47">{{ overviewInfo.registerRate }}</h5>
                <div class="item-outside">
                  <div
                    class="item-inner item-inner-three"
                    :style="{ height: overviewInfo.registerRate }"
                  ></div>
                </div>
                <span>注册</span>
              </div>
            </div>
          </div>
          <div
            class="info-box"
            v-if="
              classify.indexOf('文本') == -1 &&
              classify.indexOf('队列') == -1 &&
              resourceType != 'redis'
            "
          >
            <div class="storage-box">
              <el-row>
                <span class="info-label">容量</span>
                <span>：</span>
                <span class="info-value">{{ overviewInfo.totalSpace }}TB</span>
              </el-row>
              <el-row>
                <span class="info-label">存储</span>
                <span>：</span>
                <span class="info-value">{{ overviewInfo.usedSpace }}TB</span>
              </el-row>
              <el-row>
                <span class="info-label">占用率</span>
                <span>：</span>
                <span class="info-value">{{ overviewInfo.employRate }}</span>
              </el-row>
            </div>
            <div class="water-ball-box">
              <div class="water-ball" id="water-ball"></div>
            </div>
            <div class="clearfix"></div>
          </div>
        </div>
        <div class="clearfix"></div>
      </div>
    </div>
  </div>
</template>

<script>
import { markRaw } from 'vue'
import {
  Loading as ElIconLoading,
  CircleCheckFilled as ElIconStatusNormal,
  WarningFilled as ElIconStatusAbnormal,
  Edit as ElIconEdit,
  Refresh as ElIconRefresh,
} from '@element-plus/icons'
import SimpleButton from '@/components/commons/simplebutton'
import { NumberMul } from '@/utils/index'
import {
  getResourceById,
  getResourcePluginConfigJson,
  getResourceOverview,
  isConnectedById,
} from '@/api/dataWarehouse/dataWarehouse'
import { desDecode } from '@/plugins/crypopjs'

export default {
  emits: ['getProjects', 'editDataResource', 'refreshResourceTree', 'refreshIsLocal'],
  data() {
    return {
      formInfo: {
        resId: '',
        resName: '',
        resType: '',
        projectNames: [],
        centerName: '',
        manageUnit: '',
        status: 0,
        isLocal: 0,
        remark: '',
        connectInfo: '',
        version: '',
        gmtModified: '',
      },
      overviewInfo: {
        dataSum: '',
        detectNum: '',
        standNum: '',
        registerNum: '',
        detectRate: '',
        standRate: '',
        registerRate: '',
        totalSpace: '',
        usedSpace: '',
        employRate: '',
      },
      connectInfo: {},
      formCreateRule: [],
      ftpTypeList: [],
      testLoading: false,
      linkTypeOptions: [],
      ftpModelOptions: [],
      ElIconEdit: markRaw(ElIconEdit),
      ElIconRefresh: markRaw(ElIconRefresh),
    }
  },
  components: {
    'simple-button': SimpleButton,
    ElIconLoading,
    ElIconStatusNormal,
    ElIconStatusAbnormal,
  },
  name: 'warehouseSurvey',
  props: {
    resourceId: String,
    resourceType: String,
    classify: String,
    version: String,
  },
  computed: {
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据仓库'] || []
    },
    disabledAdd: function () {
      return !this.operateAuth.includes('新增')
    },
    disabledEdit: function () {
      return !this.operateAuth.includes('编辑')
    },
    disabledDel: function () {
      return !this.operateAuth.includes('删除')
    },
    disabledQuery: function () {
      return !this.operateAuth.includes('查询')
    },
  },
  mounted() {
    console.log(this.resourceId)
    console.log(this.resourceType)
    console.log(this.version)
    console.log(this.classify)
    this.getResourcePluginConfigJson(this.resourceType)
  },
  methods: {
    // 获取配置项
    getResourcePluginConfigJson(type) {
      let _this = this,
        params = { type: type }
      return new Promise((resolve, reject) => {
        getResourcePluginConfigJson(params)
          .then((response) => {
            resolve(response)
            let ruleArray = []
            if (response.data && response.data.length > 0) {
              if (_this.version) {
                let webConfigJson = response.data.find(
                  (item) => item.version == _this.version
                )
                if (webConfigJson) {
                  ruleArray = JSON.parse(webConfigJson.webConfigJson)
                }
              }
              if (ruleArray.length == 0) {
                ruleArray = JSON.parse(response.data[0].webConfigJson)
              }
            }
            ruleArray.forEach((v, i) => {
              // 选择框记录
              if (this.resourceType == 'ftp' && v.field == 'ftpType') {
                this.ftpTypeList = v.options
              }
              if (this.resourceType == 'ftp' && v.field == 'model') {
                this.ftpModelOptions = v.options
              }
              if (this.resourceType == 'kafka' && v.field == 'linkType') {
                this.linkTypeOptions = v.options
              }
              if (v.type == 'upload') {
                ruleArray.splice(i, 1)
              }
            })
            _this.formCreateRule = ruleArray

            _this.getResourceById(this.resourceId)
            _this.getResourceOverview(this.resourceId)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取数据源信息
    getResourceById(resourceId) {
      let params = { resourceId: resourceId },
        _this = this
      return new Promise((resolve, reject) => {
        getResourceById(params)
          .then((response) => {
            resolve(response)

            _this.formInfo = response.data
            let info = { centerId: response.data.centerId }
            let connectInfo = JSON.parse(_this.formInfo.connectInfo)
            // jdbcUrl处理
            if (
              null != connectInfo &&
              undefined != connectInfo.jdbcUrl &&
              null != connectInfo.jdbcUrl
            ) {
              connectInfo.jdbcUrl = connectInfo.jdbcUrl.join(',')
            }
            if (
              null != connectInfo &&
              undefined != connectInfo.projects &&
              null != connectInfo.projects
            ) {
              info.projects = connectInfo.projects
              connectInfo.projects = connectInfo.projects.join(',')
            }
            this.$emit('getProjects', info)
            _this.formCreateRule.forEach((v, i) => {
              if (v.fileName && v.field.indexOf('showInput') != -1) {
                // 文件存在不必传
                let f = v.field.replace('Path_showInput', '')
                if (f == 'userKeytab') {
                  f = 'userKeytabVersion'
                }
                connectInfo[v.field] = connectInfo[f] ? v.fileName : ''
              }
            })
            // 选择框类型数据回填
            if (this.resourceType == 'ftp' && this.ftpTypeList.length > 0) {
              let ftpType = this.ftpTypeList.find(
                (item) => item.value == connectInfo['ftpType']
              )
              if (ftpType) {
                connectInfo['ftpType'] = ftpType.label
              }
            }
            if (this.resourceType == 'ftp' && this.ftpModelOptions.length > 0) {
              let model = this.ftpModelOptions.find(
                (item) => item.value == connectInfo['model']
              )
              if (model) {
                connectInfo['model'] = model.label
              }
            }
            if (this.resourceType == 'kafka') {
              // 动态表单展示处理
              _this.formCreateRule = _this.formCreateRule.filter(
                (i) => i.field != 'krb5Conf' && i.field != 'userKeytab'
              )
              if (connectInfo['linkType'] != '0') {
                _this.formCreateRule.find(
                  (i) => i.field == 'userName'
                ).hidden = false
                _this.formCreateRule.find(
                  (i) => i.field == 'saslKerberosServiceName'
                ).hidden = false
                _this.formCreateRule.find(
                  (i) => i.field == 'userKeytabPath_showInput'
                ).hidden = false
                _this.formCreateRule.find(
                  (i) => i.field == 'krb5ConfPath_showInput'
                ).hidden = false
              }
              // 验证方式名称
              let linkType = this.linkTypeOptions.find(
                (item) => item.value == connectInfo['linkType']
              )
              if (linkType) {
                connectInfo['linkType'] = linkType.label
              }
            }
            // 密码处理
            if (null != connectInfo) {
              _this.handleDesdecode(connectInfo)
            }
            _this.connectInfo = connectInfo
            this.$emit('refreshIsLocal', _this.formInfo.isLocal)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 密码处理
    handleDesdecode(connectInfo) {
      if (this.resourceType.indexOf('hive') != -1) {
        let pwd = connectInfo['hivePassword']
        if (pwd) {
          connectInfo['hivePassword'] = desDecode(pwd)
        }
      } else if (
        this.resourceType == 'odps' ||
        this.resourceType == 'datahub'
      ) {
        let pwd = connectInfo['accessKey']
        if (pwd) {
          connectInfo['accessKey'] = desDecode(pwd)
        }
      } else {
        let pwd = connectInfo['password']
        if (pwd) {
          connectInfo['password'] = desDecode(pwd)
        }
      }
    },
    // 获取统计信息
    getResourceOverview(resourceId) {
      let params = { resourceId: resourceId },
        _this = this
      return new Promise((resolve, reject) => {
        getResourceOverview(params)
          .then((response) => {
            resolve(response)

            _this.overviewInfo = response.data
            // 百分比处理
            _this.overviewInfo.detectRate =
              NumberMul(_this.overviewInfo.detectRate, 100) + '%'
            _this.overviewInfo.standRate =
              NumberMul(_this.overviewInfo.standRate, 100) + '%'
            _this.overviewInfo.registerRate =
              NumberMul(_this.overviewInfo.registerRate, 100) + '%'
            // 水波球
            let employRate = _this.overviewInfo.employRate
            this.$nextTick(() => {
              this.getWaterBall(
                [
                  {
                    value: employRate,
                    itemStyle: {},
                  },
                ],
                'water-ball'
              )
            })
            _this.overviewInfo.employRate = NumberMul(employRate, 100) + '%'
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 生成水波球
    getWaterBall(data, id) {
      if (
        this.classify.indexOf('文本') != -1 ||
        this.resourceType == 'kafka' ||
        this.resourceType == 'redis' ||
        this.resourceType == 'rabbitmq'
      ) {
        return
      }
      let myChart = this.$echarts.init(document.getElementById(id))
      let option = {
        // x轴
        xAxis: {
          show: false,
        },
        // y轴
        yAxis: {
          show: false,
        },
        grid: {
          top: '0.5%',
          right: '40',
          bottom: '2.5%',
          left: 0,
        },
        series: [
          {
            name: '',
            type: 'liquidFill',
            radius: '90%',
            center: ['50%', '50%'],
            data: [data[0].value, data[0].value],
            shape: 'circle',
            color: [
              {
                type: 'linear',
                x: 0,
                y: 1,
                x2: 0,
                y2: 0,
                colorStops: [
                  {
                    offset: 1,
                    color: ['#3f68ea'],
                  },
                  {
                    offset: 0.5,
                    color: ['#61b5ff'],
                  },
                  {
                    offset: 0,
                    color: ['#75daff'],
                  },
                ],
                global: false,
              },
              {
                type: 'linear',
                x: 0,
                y: 1,
                x2: 0,
                y2: 0,
                colorStops: [
                  {
                    offset: 1,
                    color: ['#678bfe'],
                  },
                  {
                    offset: 0.5,
                    color: ['#61b5ff'],
                  },
                  {
                    offset: 0,
                    color: ['#78d9ff'],
                  },
                ],
                global: false,
              },
            ],
            itemStyle: {
              normal: {
                shadowBlur: 10,
                opacity: 0.7,
              },
              emphasis: {
                opacity: 0.8,
              },
            },
            label: {
              normal: {
                position: ['50%', '50%'],
                color: '#fff',
                insideColor: '#fff',
                textStyle: {
                  fontSize: 16,
                  fontWeight: 'bold',
                },
              },
            },
            outline: {
              show: false,
            },
            backgroundStyle: {
              color: {
                type: 'radial',
                x: 0.5,
                y: 0.5,
                r: 0.5,
                colorStops: [
                  {
                    offset: 0,
                    color: '#dcf1fc',
                  },
                  {
                    offset: 0.9,
                    color: '#a7e6fd',
                  },
                  {
                    offset: 1,
                    color: '#88ddfe',
                  },
                ],
                globalCoord: false,
              },
            },
          },
        ],
        tooltip: {
          show: false,
        },
      }
      myChart.setOption(option)
      window.addEventListener('resize', function () {
        myChart.resize()
      })
    },
    // 编辑
    editDataResource() {
      let formData = { ...this.formInfo }
      this.$emit('editDataResource', formData)
    },
    // 刷新
    refreshDataResource() {
      this.getResourceById(this.resourceId)
      this.getResourceOverview(this.resourceId)
    },
    // 测试联通
    testConnect() {
      let _this = this,
        params = { resourceId: _this.resourceId }
      _this.formInfo.status = 0
      _this.testLoading = true
      return new Promise((resolve, reject) => {
        isConnectedById(params)
          .then((response) => {
            resolve(response)
            _this.testLoading = false
            _this.formInfo.status = response.data.status
            _this.formInfo.gmtModified = response.data.gmtModified
            if (_this.formInfo.status == 1) {
              _this.sendMessage('数据仓库连接成功', 'success')
            } else {
              let message = response.message
                ? '数据仓库连接失败，失败原因：' + response.message
                : '数据仓库连接失败'
              _this.sendMessage(message, 'error')
            }

            let nodeInfo = {
              label: _this.formInfo.resName,
              id: _this.resourceId,
              type: 3,
              resType: _this.resourceType,
              isLocal: _this.formInfo.isLocal,
              classify: _this.classify,
              version: _this.formInfo.version,
              status: _this.formInfo.status,
            }
            _this.$emit('refreshResourceTree', nodeInfo)
          })
          .catch((error) => {
            _this.testLoading = false
            reject(error)
          })
      })
    },
    // 提示语
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
        showClose: true,
      })
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';

.warehouse-survey {
  width: 100%;
  height: 100%;
  /*padding: 0px 20px;*/
  .tab-div {
    /*margin: 20px 0px;*/
    text-align: right;
    padding: 0px 18px;
  }
  .handle-btn {
    border: 1px solid $mainColor;
    margin-right: 10px;
  }
  .info-wrapper {
    width: 100%;
    height: calc(100% - 28px);
    padding-top: 20px;
    position: relative;
    overflow-y: auto;
  }
  .info-div {
    height: 100%;
    padding: 0px 20px;
    .info-left {
      width: 40%;
      padding: 0px 36px;
      border-right: 1px solid #dcdef3;
      .info-value {
        display: inline-block;
        width: calc(100% - 120px);
      }
      .connect-status-row {
        line-height: 28px;
      }
      .connect-status {
        margin: 0 20px 0 5px;
        vertical-align: middle;
      }
      .el-icon-status-normal {
        background: url(@/assets/image/icon-status-normal.png) center center
          no-repeat;
        width: 18px;
        height: 18px;
      }
      .el-icon-status-abnormal {
        background: url(@/assets/image/icon-status-abnormal.png) center center
          no-repeat;
        width: 18px;
        height: 18px;
      }
    }
    .info-right {
      width: 60%;
      height: 100%;
      padding: 0 30px;
      & > div {
        height: 37%;
      }
      .info-chart {
        width: 100%;
        height: 240px;
        display: flex;
        align-items: center;
        margin-bottom: 30px;
        .statistics-content {
          width: 58%;
          padding: 55px 0 0 50px;
        }
        .statistics-chart {
          width: 205px;
          flex-shrink: 0;
        }
        .statistics-chart > div {
          float: left;
          margin-right: 30px;
        }
        .chart-item .item-outside {
          width: 35px;
          height: 160px;
          position: relative;
          margin: 18px 0px 10px 0px;
          background-color: #e8e5e9;
        }

        .chart-item h5 {
          text-align: center;
        }

        .chart-item .item-inner {
          width: 100%;
          height: 100%;
          left: 0px;
          bottom: 0px;
          position: absolute;
          &.item-inner-one {
            background-image: linear-gradient(0deg, #afebf5 0%, #00c2de 100%);
          }
          &.item-inner-two {
            background-image: linear-gradient(0deg, #aef4e0 0%, #02df7e 100%);
          }
          &.item-inner-three {
            background-image: linear-gradient(0deg, #f5ddae 0%, #f2ab47 100%);
          }
        }
        .chart-item span {
          color: #666666;
        }
      }
      .info-box {
        border-top: 1px solid #dcdef3;
        padding: 0px 55px;
        height: 240px;
        & > div {
          float: left;
        }
        .storage-box {
          width: 58%;
          margin-top: 60px;
        }
        .water-ball-box {
          width: 42%;
          margin-top: 20px;
          position: relative;
          .water-ball {
            width: 170px;
            height: 170px;
            position: absolute;
            top: 0;
            left: 50%;
            margin-left: -85px;
          }
        }
      }
    }
    .el-row {
      margin-bottom: 20px;
    }
    .info-label {
      width: 120px;
      display: inline-block;
      color: #666666;
    }
    .info-value {
      word-break: break-all;
      color: #141736;
    }
    .info-right .info-label {
      display: inline-block;
      text-align-last: justify;
      width: 84px;
    }
    .info-right .info-value {
      margin-left: 15px;
    }
  }
  .info-div > div {
    float: left;
  }
}
</style>

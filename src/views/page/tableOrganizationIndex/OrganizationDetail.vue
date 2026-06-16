<template>
  <div class="organization-detail">
    <el-row :gutter="24">
      <el-col :span="5" class="sideBar">
        <el-row>
          <headerTools :title="leftTopTitle"></headerTools>
          <div class="content-box">
            <el-row>表名：{{ tableNameEn }}</el-row>
            <el-row>中文名：{{ tableNameCh }}</el-row>
            <el-row>组织分类：{{ organizationClassifyCh }}</el-row>
            <el-row>数据中心：{{ dataCenter }}</el-row>
            <el-row>平台类型：{{ tableType }}</el-row>
            <el-row>项目名称：{{ tableProject }}</el-row>
            <!--                        <el-row>表状态：{{isFormal}}</el-row>-->
            <!--                        <el-row>负责人：{{applicatName}}</el-row>-->
          </div>
        </el-row>
        <el-row>
          <headerTools :title="leftBottomTitle"></headerTools>
          <div class="content-box">
            <el-row>数据总记录：{{ tableAllCount }}</el-row>
            <el-row>平均日增记录：{{ averageDailyCount }}</el-row>
            <el-row>数据总存储量：{{ tableAllSize }}</el-row>
            <el-row>平均日存储量：{{ averageDailySize }}</el-row>
            <el-row>生命周期：{{ life }}</el-row>
            <el-row>分区表：{{ isPartition }}</el-row>
            <!--                        <el-row>分区类型：{{partitionType}}</el-row>-->
            <el-row>更新周期：{{ updateDate }}</el-row>
            <!--                        <el-row>更新方式：{{updateType}}</el-row>-->
            <el-row>表创建时间：{{ createTime }}</el-row>
            <el-row>DDL最后变更时间：{{ lastDDLModifiedTime }}</el-row>
            <el-row>数据最后变更时间：{{ lastDataModifiedTime }}</el-row>
          </div>
        </el-row>
      </el-col>
      <el-col :span="19">
        <div class="tab-content">
          <el-tabs v-model="activename" @tab-click="handleClick">
            <el-tab-pane label="字段信息" name="first" :lazy="true">
              <TableStructurePane
                ref="tabStructruePane"
                :tableType="tableType"
                :tableProject="tableProject"
                :tableNameEn="tableNameEn"
                :resourceId="resourceId"
              ></TableStructurePane>
            </el-tab-pane>
            <el-tab-pane label="数据预览" name="second">
              <TableExampleDataPane
                ref="tabExampleDataPane"
                :tableType="tableType"
                :tableProject="tableProject"
                :tableNameEn="tableNameEn"
                :resourceId="resourceId"
              ></TableExampleDataPane>
            </el-tab-pane>
            <el-tab-pane label="数据量" name="third" :lazy="true">
              <DataCountPane
                :tableType="tableType"
                :tableProject="tableProject"
                :tableNameEn="tableNameEn"
                :tableNameCh="tableNameCh"
              ></DataCountPane>
            </el-tab-pane>
            <!-- <el-tab-pane label="数据质量" name="forth" :lazy="true">
                              <DataQualityPane :tableId="tableId" :tableNameEn="tableNameEn"></DataQualityPane>
                          </el-tab-pane> -->
          </el-tabs>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import headerTools from '@/components/df-common-header/header'
import TableStructurePane from './TableStructurePane'
import TableExampleDataPane from './TableExampleDataPane'
import DataCountPane from './DataCountPane'
import {
  getDataResource,
  getDataNum,
  getResourceId,
  getTableOrganizationInfo,
} from '@/api/tableOrganization/organizationDetail'
// import DataQualityPane from "./DataQualityPane";
// import DataProcessPane from "./DataProcessPane";
import isEqual from 'lodash/isEqual'
export default {
  name: 'OrganizationDetail',
  components: {
    headerTools: headerTools,
    TableStructurePane: TableStructurePane,
    TableExampleDataPane: TableExampleDataPane,
    DataCountPane: DataCountPane,
    // DataQualityPane: DataQualityPane,
    // DataProcessPane: DataProcessPane,
  },
  data() {
    return {
      tableId: '',
      fifthUrl: '',
      leftTopTitle: '表基本信息',
      leftBottomTitle: '表存储信息',
      activename: 'first',
      tableNameEn: '', //表名
      tableProject: '', //项目名称
      tableType: '', //平台类型
      tableNameCh: '', //中文名
      organizationClassifyCh: '', //组织分类
      // isFormal:"",//表状态
      // applicatName:"",//负责人
      updateDate: '', //更新周期
      updateType: '', //更新方式
      partitionType: '', //分区类型
      tableAllCount: '', //数据总记录
      averageDailyCount: '', //平均日增记录
      tableAllSize: '', //数据总存储量
      averageDailySize: '', //平均日存储量
      dataCenter: '', //数据中心
      life: '', // 表的生命周期
      isPartition: '', //是否是分区表
      createTime: '', //表创建时间
      lastDDLModifiedTime: '', //DDL最后变更时间
      lastDataModifiedTime: '', //数据最后变更时间
      showDataResourceServer: true, //是否显示数据资源服务名
      resourceId: '', //数据源Id,
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
    }
  },
  created() {
    this.getParam()
  },
  mounted() {
    this.getDataResource()
    this.getDataNum()
    this.getTableOrganizationInfo()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      // 从其他页面跳转进来时，重新加载数据
      this.getParam()
      this.getDataResource()
      this.getDataNum()
      this.getTableOrganizationInfo()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    getParam() {
      let tableNameEn = this.$route.query.tableNameEn
      let tableProject = this.$route.query.tableProject
      let tableType = this.$route.query.tableType
      let tableNameCh = this.$route.query.tableNameCh
      let objectId = this.$route.query.objectId
      let tableId = this.$route.query.tableId
      let resourceId = this.$route.query.resourceId
      let registerState = this.$route.query.registerState
      if (tableNameEn != null) {
        this.tableNameEn = tableNameEn.toUpperCase()
      }
      if (tableProject != null) {
        this.tableProject = tableProject.toUpperCase()
      }
      if (tableType != null) {
        this.tableType = tableType.toUpperCase()
      }
      if (tableNameCh != null) {
        this.tableNameCh = tableNameCh
      }
      if (resourceId != null && resourceId != undefined) {
        this.resourceId = resourceId
      } else {
        // 获取resourceId
        this.getResourceId()
        console.log('resourceId====', this.resourceId)
      }
      if (objectId == null || objectId == '' || registerState == '1') {
        this.showDataResourceServer = false
      } else {
        this.showDataResourceServer = true
        this.fifthUrl =
          window.apiHostSetting.DATA_RESOURCE +
          '?ID=' +
          objectId +
          '&edit=false'
      }
      this.tableId = tableId
    },
    getResourceId() {
      return new Promise((resolve, reject) => {
        getResourceId(this.tableNameEn, this.tableProject, this.tableType)
          .then((response) => {
            resolve(response)
            let result = response.data
            this.resourceId = result.resourceId
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    handleClick(tab) {
      if (this.activename === 'first') {
        this.$nextTick(() => {
          this.$refs.tabStructruePane.$refs.structureTable &&
            this.$refs.tabStructruePane.$refs.structureTable.doLayout()
        })
      }
      if (this.activename === 'second') {
        this.$nextTick(() => {
          this.$refs.tabExampleDataPane.$refs.exampleTable &&
            this.$refs.tabExampleDataPane.$refs.exampleTable.doLayout()
        })
      }
    },
    getDataNum() {
      return new Promise((resolve, reject) => {
        getDataNum(this.tableNameEn, this.tableProject, this.tableType)
          .then((response) => {
            resolve(response)
            let result = response.data
            this.tableAllCount = result.tableAllCount
            this.averageDailyCount = result.averageDailyCount
            this.tableAllSize = result.tableAllSize
            this.averageDailySize = result.averageDailySize
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getDataResource() {
      return new Promise((resolve, reject) => {
        getDataResource(
          this.tableNameEn,
          this.tableProject,
          this.tableType,
          this.resourceId
        )
          .then((response) => {
            resolve(response)
            let result = response.data
            this.dataCenter = result.dataCenter
            this.life = result.life
            this.isPartition = result.isPartition
            this.createTime = result.createTime
            this.lastDDLModifiedTime = result.lastDDLModifiedTime
            this.lastDataModifiedTime = result.lastDataModifiedTime
            this.updateDate = result.updateDate
            if (
              result.tableNameChn.length != 0 ||
              result.tableNameChn != null
            ) {
              this.tableNameCh = result.tableNameChn
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getTableOrganizationInfo() {
      return new Promise((resolve, reject) => {
        getTableOrganizationInfo(
          this.tableNameEn,
          this.tableProject,
          this.tableType
        )
          .then((response) => {
            resolve(response)
            let result = response.data
            this.organizationClassifyCh = result.organizationClassifyCh
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 130 + 'px'
    },
    iframeHeight: function () {
      return window.innerHeight - 150
    },
  },
}
</script>

<style lang="scss" scoped>
.organization-detail {
  height: 100%;
  padding: 0 15px;
  background-color: white;
  border-radius: 3px;
  & > .el-row {
    height: 100%;
  }
  .sideBar {
    height: 100%;
    overflow-y: scroll;
    & > .el-row:first-child {
      padding-top: 10px;
    }
  }
  .tab-content {
    width: 100%;
    height: 100%;
    padding-top: 15px;
  }
}
.organization-detail .el-col-5 {
  background-color: #fafbfc;
  border-right: 1px solid #dfe1e5;
}
.content-box {
  padding: 20px 5px 20px 10px;
  font-size: 14px;
  color: #606266;
}

.el-row + .el-row {
  padding-top: 10px;
}
:deep(.el-tabs__nav-wrap::after){
  background-color: #e0e0e9;
}
</style>

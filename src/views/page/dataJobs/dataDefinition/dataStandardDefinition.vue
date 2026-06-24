<template>
  <div class="dataStandardDefinition" v-if="isActivated">
    <div class="page-actions">
      <el-button plain size="small" @click="closeTab">取 消</el-button>
      <el-button type="primary" size="small" @click="saveResourceManageTable"
        >保 存</el-button
      >
      <el-button
        type="primary"
        size="small"
        @click="goToETL"
        :disabled="disabledAdd"
        >数据接入</el-button
      >
    </div>
    <div class="page-body">
      <el-tabs v-model="activeName" :before-leave="beforeLeaveHandle">
        <el-tab-pane label="数据集定义" name="0">
          <data-set ref="DataSetTab"></data-set>
        </el-tab-pane>
        <el-tab-pane name="1">
          <template #label
            ><span v-loading="dataItemLoading">数据项定义</span></template
          >
          <data-item ref="DataItemTab"></data-item>
        </el-tab-pane>
        <el-tab-pane v-if="showBenchmarking" name="2">
          <template #label
            ><span v-loading="dataItemLoading">数据集对标</span></template
          >
          <data-benchmarking
            v-if="showBenchmarking"
            ref="DataBenchmarkingTab"
          ></data-benchmarking>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import isEqual from 'lodash/isEqual'
import dataSet from './components/dataSet'
import dataItem from './components/dataItem'
import dataBenchmarking from './components/dataBenchmarking'
import { saveResourceManageTable } from '@/api/dataDefinition/dataDefinition'
export default {
  name: 'dataStandardDefinition',
  components: {
    dataSet,
    dataItem,
    dataBenchmarking,
  },
  data() {
    return {
      fullscreenLoading: true,
      activeName: '0',
      showBenchmarking: false,
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
      isActivated: true, // 用于重绘dom
    }
  },
  computed: {
    // 数据项定义加载状态
    ...mapState('dataStandardDefinition', [
      'dataItemLoading',
      'tableId',
      'sourceTableData',
    ]),

    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据定义'] || []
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
  created() {
    /***
     *  数据集对标Tab页显示情况
     *  1、新建
     *  2、编辑时组织是原始汇聚层类型的数据库
     */
    // 1、新建时存在数据集对标项
    if (this.$route.query.jumpType != 'edit') {
      this.showBenchmarking = true
    }

    // 2、编辑时由数据组织分类决定
    this.$bus.on('getResourceManageObjectDetail', (val) => {
      let isShow =
        (val.classIds[0] == 'JZCODEGASJZZFL01' &&
          val.classIds[1] == 'JZCODEGASJZZFL010191') ||
        (val.classIds[0] == 'JZCODEJZSJZZFL01' &&
          val.classIds[1] == 'JZCODEJZSJZZFL010191')
      if (this.$route.query.jumpType == 'edit') {
        this.showBenchmarking = isShow
      }
    })

    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      // 清空上次的存储值
      this.$store.commit('dataStandardDefinition/CLEAR_INIT_DATA')
      this.activeName = '0'
      this.showBenchmarking = false
      this.queryValue = Object.assign({}, this.$route.query)
      // 新建时存在数据集对标项
      if (this.$route.query.jumpType != 'edit') {
        this.showBenchmarking = true
      }

      // 从其他页面跳转进来时，重绘dom
      this.isActivated = false
      this.$nextTick(() => {
        this.isActivated = true
      })
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    // 进入数据集对标tab页之前先完成数据集、数据项的配置
    beforeLeaveHandle(active, oldActive) {
      if (active == '2') {
        // 数据集配置校验
        if (this.checkIsNull(this.tableId)) {
          this.activeName = '0'
          this.$message({
            showClose: true,
            message: '请先完成数据集定义！',
            type: 'warning',
          })
          return false
        }

        // 数据项定义配置校验
        let flag2 = this.dataItemValidate()
        if (!flag2) {
          this.activeName = '1'
          return false
        }

        // 进入数据集对标tab页时根据最新的数据项刷新数据项对标信息
        this.$nextTick(() => {
          this.$refs.DataBenchmarkingTab.refreshOriginalTable()
        })
      }
    },

    // 数据项配置校验
    dataItemValidate(type) {
      let objectFieldList =
        (this.$refs.DataItemTab && this.$refs.DataItemTab.objectFieldList) || []
      /** updateStatus (0 是旧的字段 为 1是新增字段) */
      let notNullList = objectFieldList.filter(
        (item) =>
          item.updateStatus == 0 ||
          (item.fieldChineseName &&
            item.columnName &&
            item.fieldLen != '' &&
            item.gadsjFieldId)
      )
      // 1.列表记录>1
      if (objectFieldList.length < 1) {
        this.activeName = '1'
        this.$message({
          showClose: true,
          message: '数据项信息最少需要一条',
          type: 'warning',
        })
        return false
      }
      // 2.中文名、英文名、字段长度、数据元不为空
      if (notNullList.length != objectFieldList.length) {
        this.activeName = '1'
        if (type == 'save') {
          this.$message({
            showClose: true,
            message: '数据项信息中文名、英文名、字段长度、数据元不能为空',
            type: 'warning',
          })
        } else {
          this.$message({
            showClose: true,
            message:
              '请先完成数据项定义！（数据项信息中文名、英文名、字段长度、数据元不能为空）',
            type: 'warning',
          })
        }
        return false
      }

      // 3.不同行的中文名(fieldChineseName),英文名列(columnName),数据元+限定词不能重复(相同的数据元要设置不同的限定词) 不能重复
      let idValidate = this.$refs.DataItemTab.objectFieldTableValidate()
      return idValidate
    },

    // 保存
    saveResourceManageTable() {
      /** S 保存校验 */
      // Tab1 数据集必填校验
      let flag = true
      this.$refs.DataSetTab.$refs.dataSetForm.validate((valid) => {
        if (valid) {
          flag = true
        } else {
          flag = false
          this.activeName = '0'
          console.log('error submit!!')
          return false
        }
      })
      if (!flag) return

      // Tab2 数据项定义配置验证
      let flag2 = this.dataItemValidate('save')
      if (!flag2) return

      // // Tab3 数据集对标配置验证（2023.06.15：取消数据集对标验证）
      let objectRelationManage =
        (this.$refs.DataBenchmarkingTab &&
          this.$refs.DataBenchmarkingTab.getobjectRelationManage()) ||
        null
      // // console.log('数据集对标====objectRelationManage', objectRelationManage)
      // if(this.showBenchmarking && objectRelationManage && !objectRelationManage.standardObjectId) {
      //   this.activeName = '2'
      //   this.$message({
      //     showClose: true,
      //     message: '原始标准库数据为空，请配置',
      //     type: 'warning'
      //   });
      //   return;
      // }
      // let objectFieldRelationArr = objectRelationManage && objectRelationManage.objectFieldRelation.filter(item => {
      //     return item.objectFieldRelationMapping.some(mappingItem => mappingItem.columnName)
      // })
      // if(this.showBenchmarking && objectFieldRelationArr && objectFieldRelationArr.length == 0) {
      //   this.activeName = '2'
      //   this.$message({
      //     showClose: true,
      //     message: '标准数据项为空，请配置',
      //     type: 'warning'
      //   });
      //   return;
      // }

      /** E 校验完成 */

      let objectPojoTable = this.$refs.DataSetTab.getResourceManageObject()
      // console.log('数据集定义====objectPojoTable', objectPojoTable)

      let objectFieldList =
        (this.$refs.DataItemTab && this.$refs.DataItemTab.objectFieldList) || []
      // 字段分类默认值
      objectFieldList.forEach((item) => {
        if (this.checkIsNull(item.fieldClassId)) {
          item.fieldClassId = '90'
          item.fieldClassCh = '其他未归类信息'
        }
      })
      let params = {
        objectId: objectPojoTable.objectId, // 标准id
        tableId: objectPojoTable.tableId, // 标准协议编码
        approvalId: '',
        flow: false,
        moduleName: '',
        objectPojoTable: Object.assign(objectPojoTable, {
          ownerFactory:
            this.sourceTableData.length > 0
              ? this.sourceTableData[0].sourceFirm
              : '', // 厂商信息
          sourceId:
            this.sourceTableData.length > 0
              ? this.sourceTableData[0].sourceId
              : '', // 来源协议
        }), // 数据集信息
        objectFieldList: objectFieldList, // 数据项信息
        publicDataInfo: {
          SOURCEID: '',
        },
        sourceRelationShipList: this.sourceTableData, // 来源关系
        dataRelationMapping: this.showBenchmarking,
        objectRelationManage: objectRelationManage,
      }
      return new Promise((resolve, reject) => {
        saveResourceManageTable(params)
          .then((response) => {
            resolve(response)
            this.$message({
              showClose: true,
              message: '保存成功',
              type: 'success',
            })
            // 保存之后，重新调接口
            this.$refs.DataSetTab.initSetPage(false)
            if (this.$route.query.jumpType == 'edit') {
              this.$refs.DataItemTab &&
                this.$refs.DataItemTab.resourceManageObjectField()
              this.$refs.DataItemTab &&
                this.$refs.DataItemTab.getDataResourceInformationAndSourceRelationShipDataGet()
              this.$refs.DataBenchmarkingTab &&
                this.$refs.DataBenchmarkingTab.getDataSetMapping()
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 带参数跳转数据集标准定义
    goToETL() {
      if (this.disabledAdd) {
        return
      }
      let etlParams = this.$refs.DataItemTab.getGoToETLParams()
      let params = {
        dataCenter: '',
        dataCenterName: '',
        dataSource: '',
        dataSourceName: '',
        dataSourceType: '',
        dataSourceVersion: '*',
        projectName: '',
        tableNameEN: '',
      }
      if (etlParams.dataCenterId) {
        params.dataCenter = etlParams.dataCenterId
        params.dataCenterName = etlParams.dataCenterName
        params.dataSource = etlParams.dataId
        params.dataSourceName = etlParams.dataIdCh
        params.dataSourceType = etlParams.tableType
        params.dataSourceVersion = '*'
        params.projectName = etlParams.tableProjec
        params.tableNameEN = etlParams.tableNameReal
      }
      console.log('param===', params)
      let routeData = this.$router.resolve({
        name: 'accessTaskConfig',
        query: params,
      })
      window.open(routeData.href, '_blank')
    },
    //判断是否为空
    checkIsNull(value) {
      if (
        value == 'undefine' ||
        value == null ||
        value == 'NaN' ||
        value == '' ||
        value == []
      ) {
        return true
      }
      return false
    },

    // 取消（关闭此tab页）
    closeTab() {
      this.$confirm('取消会放弃已编辑内容, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          setTimeout(() => {
            this.$bus.emit('closeSelectedTag', this.$route)
          }, 100)
        })
        .catch(() => {})
    },
  },
}
</script>

<style lang="scss">
@import 'src/styles/index.scss';
</style>

<style lang="scss" scoped>
.dataStandardDefinition {
  width: 100%;
  height: 100%;
  color: #606266;
  padding: 15px;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
  .page-actions {
    flex-shrink: 0;
    display: flex;
    justify-content: flex-end;
    gap: 10px;
  }
  .page-body {
    flex: 1;
    min-height: 0;
    margin-top: 15px;
    background-color: #ffffff;
    overflow: hidden;
  }
  :deep(.el-tabs__nav-wrap::after){
    background-color: #e0e0e9;
  }

  :deep(.el-tabs.el-tabs--top){
    height: 100%;
    display: flex;
    flex-direction: column;
    min-height: 0;
    .el-tabs__content {
      flex: 1;
      min-height: 0;
      padding: 15px;
      margin-top: 15px;
      background-color: #ffffff;
      overflow: hidden;
    }
  }
}
</style>

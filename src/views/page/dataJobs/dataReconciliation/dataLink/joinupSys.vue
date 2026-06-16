<template>
  <div>
    <div class="modelTitle mb-m">服务器状况</div>
    <div v-show="tableDivName === 'accessTable'">
      <df-common-table
        :columns="joinupCol"
        :data="joinupData"
        :pager="pageDetail"
        @handleSizeChange="handleSizeChange"
        @handleCurrentChange="handleCurrentChange"
        :max-height="maxTableHeight"
        size="small"
      >
        <template #table_oper><el-table-column align="center" label="数据对账">
          <template #default="scope">
            <i
              @click="dateReconcileationClick(scope.row)"
              class="check-bill"
            ></i>
          </template>
        </el-table-column></template>
      </df-common-table>
    </div>
    <div v-show="tableDivName === 'standardizationTable'">
      <df-common-table
        :columns="standardizationJoinupCol"
        :data="standardizationJoinupData"
        :pager="standardizationpageDetail"
        @handleSizeChange="standardizationJoinupSizeChange"
        @handleCurrentChange="standardizationJoinupCurrentChange"
        :max-height="maxTableHeight"
        size="small"
      >
        <template #table_oper><el-table-column align="center" label="数据对账">
          <template #default="scope">
            <i
              @click="dateReconcileationClick(scope.row)"
              class="check-bill"
            ></i>
          </template>
        </el-table-column></template>
      </df-common-table>
    </div>
  </div>
</template>

<script>
import {
  getJoinUpSysDataListHttp,
  getStandardizationJoinUpSysList,
  updateStandardState,
  updateAccessState,
} from '@/api/joinupSys'
import { parseTime } from '@/utils/index'
import { ElMessage as Message } from 'element-plus'
import BaseUrl from '@/utils/baseUrl'
export default {
  name: 'joinupSystem',
  data() {
    return {
      //  accessTable:表示是接入系统的详细信息表  standardizationTable:表示是数据处理详细信息表
      tableDivName: 'accessTable',
      maxTableHeight: 400,
      billTache: 1,
      dataName: '',
      dateOpen: '',
      dateClose: '',
      resourceIdInput: '',
      isLocal: '',
      direction: '',
      joinupCol: [
        { prop: 'accessSystem', label: '服务器地址', align: 'center' },
        { prop: 'dataSourceName', label: '来源', align: 'center' },
        { prop: 'dataName', label: '数据名', align: 'center' },
        { prop: 'thirdpartyProvide', label: '提供(条)', align: 'center' },
        { prop: 'accessProvide', label: '接入(条)', align: 'center' },
        { prop: 'accessAccept', label: '输出(条)', align: 'center' },
        // {prop: 'status', label: '状态', align: 'center',formatter:function (row,column) {
        //     if(row.status === 1){
        //       return '正常'
        //     }else if(row.status === 0){
        //       return '异常'
        //     }else{
        //       return row.status
        //     }
        //   }},
        {
          prop: 'beginNo',
          label: '数据记录起始',
          width: '140px',
          align: 'center',
        },
        {
          prop: 'updateTime',
          label: '统计时间',
          width: '140px',
          align: 'center',
        },
      ],
      pageDetail: {
        pageNo: 1,
        limit: 5,
        total: 0,
        sizes: [5, 10],
      },
      joinupData: [
        {
          dataName: '',
        },
      ],
      // 数据处理表格的相关参数
      standardizationJoinupCol: [
        { prop: 'accessSystem', label: '服务器地址', align: 'center' },
        { prop: 'dataSourceName', label: '来源', align: 'center' },
        // {prop: 'resourceId', label: '来源', align: 'center'},
        { prop: 'dataName', label: '数据名', align: 'center' },
        { prop: 'accessProvide', label: '提供(条)', align: 'center' },
        { prop: 'accessAccept', label: '接入(条)', align: 'center' },
        // {prop: 'status', label: '状态', align: 'center',formatter:function (row,column) {
        //     if(row.status === 1){
        //       return '正常'
        //     }else if(row.status === 0){
        //       return '异常'
        //     }else{
        //       return row.status
        //     }
        //   }},
        { prop: 'beginNo', label: '数据记录起始', align: 'center' },
        { prop: 'updateTime', label: '统计时间', align: 'center' },
      ],
      standardizationJoinupData: [
        {
          accessSystem: '192.168.71.918045',
          dataSourceName: 'zljc-JZ_RESOURCE_MEE',
          dataName: '数据名',
          resourceId: '协议名',
          accessProvide: 12121323,
          accessAccept: 1232131231,
          status: 1,
          beginNo: '2932882832',
          updateTime: '2019-09-11 12:12:12',
        },
      ],
      standardizationpageDetail: {
        pageNo: 1,
        limit: 10,
        total: 0,
        sizes: [10, 20, 30, 50],
      },
    }
  },
  mounted() {
    // this.getJoinUpSysDataList();
  },
  methods: {
    //  数据对账的点击按钮
    dateReconcileationClick(row) {
      // 存储相关参数
      let tache = this.billTache
      let isLocal = this.isLocal
      let billTache = 0,
        billType = 1
      if (this.tableDivName === 'accessTable') {
        billType = 2
        if (isLocal === '1') {
          billTache = 3
        } else {
          billTache = 1
        }
      } else {
        if (tache === 2) {
          billTache = 3
        } else {
          billTache = 2
        }
      }
      this.$router.push({
        name: 'dataBilling',
        query: {
          billTache: billTache,
          dateUpdate: this.dateOpen.split(' ')[0],
          billType: billType,
          resourceId: row.resourceId,
          accessSystem: row.accessSystem,
          billState: 4,
        },
      })
    },
    // 报错之后初始化相关表格信息  accessTable:表示是接入系统的详细信息表  standardizationTable:表示是数据处理详细信息表
    initTable(type) {
      if (type === 'accessTable') {
        this.joinupData = []
        this.pageDetail.total = 0
        this.pageDetail.pageNo = 1
        this.pageDetail.limit = 5
      } else if (type === 'standardizationTable') {
        this.standardizationJoinupData = []
        this.standardizationpageDetail.total = 0
        this.standardizationpageDetail.pageNo = 1
        this.standardizationpageDetail.limit = 5
      }
    },
    // 以下为数据处理的方法
    //  更新按钮的方法
    standardizationClickRefresh(rowData) {
      // let startTime = rowData.beginTime;
      // let endTime = rowData.updateTime;
      let startTime = this.dateOpen
      let endTime = this.dateClose
      let resourceId = rowData.resourceId
      let accessSystem = rowData.accessSystem
      let dataSourceName = rowData.dataSourceName
      let billTache = this.billTache
      return new Promise((resolve, reject) => {
        updateStandardState(
          startTime,
          endTime,
          resourceId,
          accessSystem,
          dataSourceName,
          billTache
        )
          .then((response) => {
            resolve(response)
            rowData = response.data
          })
          .catch((error) => {
            reject(error)
            this.getStandardizationJoinUpSysList()
          })
      })
    },
    getStandardizationJoinUpSys(parameterDict) {
      this.tableDivName = 'standardizationTable'
      this.dataName = parameterDict.dataName
      this.billTache = parameterDict.billTache
      this.resourceIdInput = parameterDict.resourceId
      this.dateOpen = parameterDict.startTime
      this.dateClose = parameterDict.endTime
      this.getStandardizationJoinUpSysList()
    },
    // 获取数据处理服务器状况的相关数据
    getStandardizationJoinUpSysList() {
      let pageNum = this.standardizationpageDetail.pageNo
      let pageSize = this.standardizationpageDetail.limit
      let startTime = this.dateOpen
      let endTime = this.dateClose
      let resourceIdInput = this.resourceIdInput
      let billTache = this.billTache
      let dataName = this.dataName
      return new Promise((resolve, reject) => {
        getStandardizationJoinUpSysList(
          pageNum,
          pageSize,
          startTime,
          endTime,
          resourceIdInput,
          dataName,
          billTache
        )
          .then((response) => {
            resolve(response)
            this.standardizationJoinupData = response.data.rows
            this.standardizationpageDetail.total = response.data.total
          })
          .catch((error) => {
            reject(error)
            console.log('错误原因', error)
            this.initTable('standardizationTable')
          })
      })
    },
    // 获取数据处理 大小变化
    standardizationJoinupSizeChange(val) {
      this.standardizationpageDetail.limit = val
      this.getStandardizationJoinUpSysList()
    },
    // 第几页发生变化
    standardizationJoinupCurrentChange(val) {
      this.standardizationpageDetail.pageNo = val
      this.getStandardizationJoinUpSysList()
    },
    //  以下为接入的方法
    //  接入类的刷新功能
    accessClickRefresh(rowData) {
      // let startTime = rowData.beginTime;  dateOpen
      // let endTime = rowData.updateTime;
      let startTime = this.dateOpen
      let endTime = this.dateClose
      let resourceId = rowData.resourceId
      let accessSystem = rowData.accessSystem
      let dataSourceName = rowData.dataSourceName
      let billTache = this.billTache
      return new Promise((resolve, reject) => {
        updateAccessState(
          startTime,
          endTime,
          resourceId,
          accessSystem,
          dataSourceName,
          billTache
        )
          .then((response) => {
            resolve(response)
            rowData = response.data
          })
          .catch((error) => {
            reject(error)
            this.getJoinUpSysDataList()

            this.getStandardizationJoinUpSysList()
          })
      })
    },
    initDatePicker() {
      let timeToday = parseTime(new Date(), '{y}-{m}-{d}')
      this.dateOpen = timeToday
      this.dateClose = timeToday
    },
    // 第几页发生变化
    handleCurrentChange(val) {
      console.log(val)
      this.pageDetail.pageNo = val
      this.getJoinUpSysDataList()
    },
    // 分页的页数发生变化
    handleSizeChange(val) {
      this.pageDetail.limit = val
      this.getJoinUpSysDataList()
      console.log(this.pageDetail.limit + '  --   ' + this.pageDetail.pageNo)
    },
    handleClick(row) {},
    // 父组件服务器状况调用的方法
    getJoinUpSys(parameterDict) {
      this.tableDivName = 'accessTable'
      this.dataName = parameterDict.dataName
      this.billTache = parameterDict.billTache
      this.resourceIdInput = parameterDict.resourceId
      this.dateOpen = parameterDict.startTime
      this.dateClose = parameterDict.endTime
      this.isLocal = parameterDict.isLocal
      this.direction = parameterDict.direction
      this.getJoinUpSysDataList()
    },
    //查询出表格中的数据 接入
    getJoinUpSysDataList() {
      let pageNum = this.pageDetail.pageNo
      let pageSize = this.pageDetail.limit
      let startTime = this.dateOpen
      let endTime = this.dateClose
      let resourceIdInput = this.resourceIdInput
      let billTache = this.billTache
      let dataName = this.dataName
      let isLocal = this.isLocal
      let direction = this.direction
      return new Promise((resolve, reject) => {
        getJoinUpSysDataListHttp(
          pageNum,
          pageSize,
          startTime,
          endTime,
          resourceIdInput,
          dataName,
          billTache,
          isLocal,
          direction
        )
          .then((response) => {
            resolve(response)
            this.joinupData = response.data.rows
            this.pageDetail.total = response.data.total
          })
          .catch((error) => {
            this.initTable('accessTable')
            reject(error)
            console.log('错误原因', error)
            this.initTable('accessTable')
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
    // 更新单行数据
    clickRefresh(rowData) {
      console.log(rowData)
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.modelTitle {
  float: left;
  margin-top: 5px;
  margin-left: 5px;
}
.refresh-bill {
  display: inline-block;
  width: 18px;
  height: 18px;
  background: url(@/assets/image/sx.png) no-repeat center;
  cursor: pointer;
}
.check-bill {
  display: inline-block;
  width: 18px;
  height: 18px;
  background: url(@/assets/image/sjdz.png) no-repeat center;
  cursor: pointer;
}
.conditionClass {
  float: right;
  margin-top: -5px;
  margin-bottom: 5px;
  .datePicker {
    width: 130px;
    height: 30px;
    margin-right: 10px;
  }
  .dataNameInputClass {
    width: 170px;
    height: 30px;
    margin-right: 10px;
  }
  .el-button {
    width: 60px;
    height: 30px;
    margin-right: 10px;
    padding: 0 0;
  }
}
</style>

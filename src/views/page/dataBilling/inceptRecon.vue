<template>
  <div class="cont-wrap">
    <div class="content">
      <div class="search-wrap">
        <el-form
          ref="form"
          :model="form"
          :rules="rules"
          label-width="110px"
          size="small"
        >
          <el-row :gutter="20">
            <el-col :span="7">
              <el-form-item label="账单日期">
                <el-date-picker
                  :shortcuts="pickerOptions && pickerOptions.shortcuts"
                  :disabled-date="pickerOptions && pickerOptions.disabledDate"
                  :cell-class-name="
                    pickerOptions && pickerOptions.cellClassName
                  "
                  class="datePicker"
                  size="small"
                  v-model="form.dataTime"
                  type="date"
                  style="width: 100%"
                  placeholder="账单日期"
                  value-format="yyyy-MM-dd"
                  :clearable="false"
                  @focus="getInceptBillTime"
                  @change="searchEvent"
                >
                </el-date-picker>
              </el-form-item>
            </el-col>

            <el-col :span="7">
              <el-form-item label="标准数据集编码">
                <el-input v-model="form.resourceId" clearable></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="7">
              <el-form-item label="数据名称">
                <el-input v-model="form.dataName" clearable></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="3">
              <el-button
                plain
                :icon="ElIconSearch"
                @click="searchEvent"
                :disabled="disabledQuery"
                size="small"
                >查询</el-button
              >
            </el-col>
          </el-row>
        </el-form>
      </div>
      <div>
        <el-table
          class="table-lined"
          border
          ref="accessTable"
          :data="billData"
          tooltip-effect="light"
          size="small"
          style="width: 100%; overflow-y: auto"
          :height="scrollerHeight - 230"
          @row-click="rowClick"
          @filter-change="filterChangeTable"
          highlight-current-row
          v-loading="loading"
        >
          <el-table-column
            prop="sjjrfDzdbh"
            align="center"
            min-width="130"
            label="接入方账单编号"
          >
          </el-table-column>
          <el-table-column
            prop="sjzyzwmc"
            align="center"
            label="数据资源中文名称"
          >
          </el-table-column>
          <el-table-column
            prop="bzsjxjbm"
            align="center"
            min-width="130"
            label="标准数据项集编码"
          >
          </el-table-column>
          <el-table-column
            prop="sjts"
            align="center"
            min-width="100"
            label="接入数据量(条)"
          >
          </el-table-column>
          <el-table-column
            prop="scsjRqsj"
            align="center"
            min-width="130"
            label="账单生成时间"
            show-overflow-tooltip
          >
          </el-table-column>
          <el-table-column
            prop="dzdztdm"
            align="center"
            label="对账状态"
            min-width="90"
            column-key="dzdztdm"
            :filters="[
              { text: '未对账', value: 0 },
              { text: '成功', value: 1 },
              { text: '失败', value: 2 },
              { text: '销账', value: 3 },
            ]"
            :filter-method="filterStatus"
            :filter-multiple="false"
            filter-placement="bottom-end"
            :render-header="renderHeader"
          >
            <template scope="scope">
              <span v-if="scope.row.dzdztdm == 0">未对账</span>
              <span
                style="color: rgb(38, 207, 66)"
                v-else-if="scope.row.dzdztdm == 1"
                >成功</span
              >
              <span style="color: red" v-else-if="scope.row.dzdztdm == 2"
                >失败</span
              >
              <span v-else-if="scope.row.dzdztdm == 3">已销账</span>
              <span v-else>{{ scope.row.dzdztdm }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="dzsjRqsj"
            align="center"
            min-width="130"
            label="对账时间"
            show-overflow-tooltip
          >
          </el-table-column>
          <template #empty>
            <el-empty
              :image-size="300"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </template>
        </el-table>
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          style="text-align: right; margin: 10px 0 0 0"
          :current-page="pageDetail.pageNo"
          :page-size="pageDetail.limit"
          :page-sizes="pageDetail.sizes"
          :total="pageDetail.total"
          layout="total, sizes,prev, pager, next, jumper"
        >
        </el-pagination>
      </div>
    </div>
    <!-- 对账的详情页面-->
    <el-dialog
      :title="title"
      v-model="dialogFormVisible"
      width="75%"
      class="billModal"
      v-loading="loadingDialog"
    >
      <billModel
        ref="billModel"
        v-on:billModelPreviousPage="billModelPreviousPage"
        v-on:billModelNextPage="billModelNextPage"
      >
      </billModel>
    </el-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import {
  getInceptBillList,
  getInceptDetailBill,
  getInceptBillTime,
} from '@/api/dataBilling'
import { ElMessage as Message } from 'element-plus'
import billModel from '../components/billModel/index'
import { parseTime } from '@/utils/index'
export default {
  data() {
    return {
      classifyType: 1,
      codeName: '',
      treeLoading: false,
      loadingDialog: false,
      loading: false,
      markDate: [],
      clientFilter: true,
      idArrList: [],
      treeTabData: [{ name: '组织' }],
      // 存储详细页面中上一页点击到了那一行数据 从0开始 -1表示没有点击上一页或下一页
      billModelPageNum: -1,
      //  存储已经点击的那一行数据的 账单编号
      billNoClickRow: '',
      // searchBillTache: "",
      // searchBillType: "",
      title: '数据对账详情',
      dialogFormVisible: false,
      showOtherParamer: false,
      // 服务器地址下拉选项
      accessSystemListData: [],
      // 左侧tree树的相关数据
      inputValSearch: '',
      organizationTreeId: 1,
      treeData: [],
      threeDataDict: {
        组织: 1,
        来源: 2,
        资源: 3,
      },
      //左侧tree点击的一级分类名称和二级分类名称
      organizationTreeDict: {
        primaryDataSource: '',
        secondaryDataSource: '',
        primaryOrganization: '',
        firstOrganization: '',
        secondaryOrganization: '',
        factorOne: '',
        factorTwo: '',
        // 当前节点的values数据
        curNodeValues: null,
      },
      //-------------------
      form: {
        billType: '',
        dataSourceType: '',
        partyNo: '',
        sourceLocation: '',
        dataSourceName: '',
        billNo: '',
        resourceId: '',
        billStatus: null,
        dataSize: '',
        accessSystem: '',
        dataTime: '',
        dataName: '',
      },
      billData: [],
      pageDetail: {
        pageNo: 1,
        limit: 20,
        total: 0,
        sizes: [10, 20, 30, 40, 50],
      },
      rules: {
        billTache: [
          { required: true, message: '请选择账单环节', trigger: 'change' },
        ],
      },
      ElIconSearch,
    }
  },
  name: 'inceptRecon',
  components: {
    billModel,
  },
  mounted() {
    this.initRoute()
  },
  methods: {
    getImageUrl,
    // 表单选项初始值
    renderHeader(h, obj) {
      return [
        obj.column.label,
        h(
          'el-tooltip',
          {
            props: {
              content: (function () {
                let label = obj.column.label
                if (label == '对账状态') {
                  return '销账状态账单根据系统配置定期删除'
                }
                return label
              })(),
              placement: 'top',
            },
          },
          [
            h('span', {
              class: {
                'el-icon-question': true,
              },
            }),
          ]
        ),
      ]
    },
    initRoute() {
      let timeToday = parseTime(new Date(), '{y}-{m}-{d}')
      this.form.dataTime = timeToday
      this.searchEvent()
    },
    searchEvent() {
      let dataTime = this.form.dataTime
      if (!dataTime) {
        this.sendMessage('账单环节和日期不能为空', 'warning')
        return
      }
      this.onSearch(true)
    },
    // 有数据的日期集合获取
    getInceptBillTime() {
      let params = {
        sjjrfDzdbh: this.form.billNo,
        sjzyzwmc: this.form.dataName,
        classifyType: this.classifyType,
        codeName: this.codeName,
      }
      return new Promise((resolve, reject) => {
        getInceptBillTime(params)
          .then((response) => {
            resolve(response)
            this.markDate = response.data
          })
          .catch((error) => {
            reject('有数据的日期集合获取接口报错' + error)
          })
      })
    },
    // -------------------------------------------------
    // 点击查询按钮之后查询相关数据
    onSearch(checked, isTreeClick = false) {
      this.pageDetail.pageNo = 1
      this.pageDetail.total = 0
      this.getList(checked, isTreeClick)
    },
    // 获取账单列表
    getList(checked, isTreeClick) {
      let dataTime = this.form.dataTime

      if (!checked && !dataTime) {
        this.sendMessage('账单环节和日期不能为空', 'warning')
        return
      }
      let params = {
        bzsjxjbm: this.form.resourceId, // 数据资源编号
        sjzyzwmc: this.form.dataName, // 数据名称
        scsjRqsj: this.form.dataTime, // 账单时间
        dzdztdm: this.form.billStatus,
        pageSize: this.pageDetail.limit,
        pageNum: this.pageDetail.pageNo,
        codeName: this.codeName,
      }

      this.loading = true
      return new Promise((resolve, reject) => {
        getInceptBillList(params)
          .then((response) => {
            this.loading = false
            this.billData = response.data.records || []
            this.pageDetail.total = response.data.total
          })
          .catch((error) => {
            reject('对账查询页面接口报错' + error)
            this.initTable()
            this.loading = false
          })
      })
    },
    // 改变页面大小处理
    handleSizeChange(val) {
      this.pageDetail.limit = val
      this.getList(true)
    },
    // 翻页处理
    handleCurrentChange(val) {
      this.pageDetail.pageNo = val
      this.getList(true)
    },
    // 单个行点击之后
    rowClick(row) {
      this.billModelPageNum = -1
      let billNo = row.sjjrfDzdbh // 账单编号
      if (billNo === '') {
        this.sendMessage('账单编号不能为空', 'warning')
      } else {
        this.billNoClickRow = row.sjjrfDzdbh
        this.initSendDeatilMessage(row)

        this.dialogFormVisible = true
      }
    },
    // 弹出框点击上一页的效果
    billModelPreviousPage() {
      console.log('上一页')
      let clickBillNo = this.billNoClickRow
      let oneRowNum = -1
      let num = this.billModelPageNum
      // 为-1表示还没有点击过上一页 先获取这个的位置
      if (num === -1) {
        console.log('this.billData: ', this.billData)

        for (let oneRow of this.billData) {
          oneRowNum = oneRowNum + 1
          if (oneRow.sjjrfDzdbh === clickBillNo) {
            num = oneRowNum
            break
          }
        }
      }
      if (num === -1) {
        this.sendMessage('上一页查看报错', 'error')
      } else {
        let pageNum =
          this.pageDetail.total > this.pageDetail.limit
            ? this.pageDetail.limit
            : this.pageDetail.total
        if (num === 0) {
          this.billModelPageNum = pageNum - 1
        } else {
          this.billModelPageNum = num - 1
        }
        let previousData = this.billData[this.billModelPageNum]
        this.initSendDeatilMessage(previousData)
      }
    },
    //弹出框点击下一页的效果
    billModelNextPage() {
      console.log('下一页')
      let oneRowNum = -1
      let num = this.billModelPageNum
      // 为-1表示还没有点击过上一页 先获取这个的位置
      if (num === -1) {
        let clickBillNo = this.billNoClickRow
        for (let oneRow of this.billData) {
          oneRowNum = oneRowNum + 1
          if (oneRow.sjjrfDzdbh === clickBillNo) {
            num = oneRowNum
            break
          }
        }
      }
      if (num === -1) {
        this.sendMessage('下一页查看报错', 'error')
      } else {
        let pageNum =
          this.pageDetail.total > this.pageDetail.limit
            ? this.pageDetail.limit
            : this.pageDetail.total
        if (num === pageNum - 1) {
          this.billModelPageNum = 0
        } else {
          this.billModelPageNum = num + 1
        }
        let previousData = this.billData[this.billModelPageNum]
        this.initSendDeatilMessage(previousData)
      }
    },
    // 在查看详细的时候把公共数据合并成一个方法
    initSendDeatilMessage(row) {
      this.loadingDialog = true
      return new Promise((resolve, reject) => {
        getInceptDetailBill({
          sjjrfDzdbh: row.sjjrfDzdbh,
        })
          .then((response) => {
            this.loadingDialog = false
            //  获取对账的详细信息 是一个list
            let resultList = response.data
            let providerMap = resultList.providerBill
              ? resultList.providerBill
              : {}
            let acceptorMap = resultList.acceptorBill
              ? resultList.acceptorBill
              : {}

            setTimeout(() => {
              this.$refs.billModel.setDataMessage(acceptorMap, providerMap)
            }, 0)
          })
          .catch((error) => {
            reject('对账详细信息报错' + error)
            this.loadingDialog = false
          })
      })
    },
    initTable() {
      this.billData = []
      this.pageDetail.total = 0
      this.pageDetail.pageNo = 1
      this.pageDetail.limit = 10
    },
    filterStatus() {
      return true
    },
    // 表头的字段筛选
    filterChangeTable(filters) {
      //  字段的 column-index
      let row = null
      //  选择的值  如果值为 undefined 表示查询所有
      let val = null
      for (const i in filters) {
        row = i
        val = filters[i][0]
      }
      if (val === undefined) {
        val = null
      }
      if (row === 'dzdztdm') {
        this.form.billStatus = val
        this.searchEvent()
      } else {
        this.sendMessage('筛选的字段信息为' + row + '没有编写相关事件', 'error')
      }
    },
    sendMessage(messageText, type) {
      if (type === 'error') {
        return Message({
          message: messageText,
          type: 'error',
          duration: 1000,
        })
      } else if (type === 'warning') {
        return Message({
          message: messageText,
          type: 'warning',
          duration: 2 * 1000,
        })
      } else {
        return Message({
          message: messageText,
          type: 'info',
          duration: 2 * 1000,
        })
      }
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight
    },
    pickerOptions: function () {
      let _this = this
      return {
        cellClassName: (time) => {
          if (
            _this.markDate &&
            _this.markDate.indexOf(parseTime(time, '{y}-{m}-{d}')) != -1
          ) {
            return 'marked'
          }
        },
      }
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据对账'] || []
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
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.cont-wrap {
  display: flex;
  flex: 1;
  height: calc(100% - 15px);
  .content {
    overflow-y: auto;
    background: #fff;
    height: 100%;
    width: 100%;
    padding: 15px 15px 0px 0px;
    margin-left: 10px;
  }
}
.downArrow {
  background-color: #fff;
  border-radius: 20px;
  cursor: pointer;
  box-shadow: 0px 0px 6px rgba(0, 0, 0, 0.12);
  z-index: 5;
  transform: rotate(180deg);
  position: absolute;
  width: 25px;
  height: 25px;
  margin-top: 3px;
  transition: 0.3s;
  position: fixed;
  right: 20px;
  top: 100px;
  &.active {
    transform: rotate(0deg);
    transition: 0.3s;
  }
  :hover {
    cursor: pointer;
  }
  i {
    text-align: center;
    color: $mainColor;
    line-height: 20px;
    font-size: 25px;
  }
}
:deep(.el-table__body tr.current-row > td){
  background-color: #edf7ff !important;
}
:deep(tr.el-table__row:hover > td){
  background-color: rgb(238, 238, 238) !important;
}
</style>

<style>
.billModal .el-dialog {
  margin: 60px auto !important;
  max-width: calc(100% - 60px);
}
.marked {
  background: url(@/assets/image/tableOrganizationIndex/多边形3拷贝5.png)
    no-repeat right top;
  background-size: 30%;
}
</style>

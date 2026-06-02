<template>
  <div class="dataCenter-table-container">
    <div class="hand-box mb-m">
      <div class="search-groups">
        <el-input
          v-model="searchForm.name"
          placeholder="数据中心名称"
          size="small"
          clearable
          style="width: 180px"
        >
        </el-input>
        <el-date-picker
          style="width: 356px"
          v-model="searchForm.dataTime"
          type="datetimerange"
          size="small"
          align="right"
          clearable
          unlink-panels
          range-separator="~"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          value-format="yyyy-MM-dd HH:mm:ss"
        >
        </el-date-picker>
        <el-button
          plain
          :icon="ElIconSearch"
          size="small"
          :disabled="disabledQuery"
          @click="getDataCenterList"
          >搜索</el-button
        >
      </div>
      <div class="btn-groups">
        <i
          :class="['el-icon-circle-plus', { 'disabled-class': disabledAdd }]"
          @click="openAddDialog()"
          ><span> 新增数据中心</span></i
        >
      </div>
    </div>
    <div class="table-list">
      <baseTable
        :frontPagination="true"
        :isIndex="true"
        :columns="columns"
        :data="tableList"
        :pager="pager"
        :loading="loading"
        :height="tableHeight"
        @textClickHandle="textClickHandle"
        @filterChange="filterChange"
      >
        <el-table-column slot="special_oper" align="center" label="操作">
          <template slot-scope="scope">
            <i
              :class="[
                'el-icon-edit-outline',
                'my-middle',
                { 'my-icon': !disabledEdit, 'cursor-not-allow': disabledEdit },
              ]"
              title="编辑"
              @click="handleOneRowEdit(scope.row)"
            />
            <i
              :class="[
                'el-icon-delete',
                'my-middle',
                { 'my-icon': !disabledDel, 'cursor-not-allow': disabledDel },
              ]"
              title="删除"
              style="margin-left: 10px"
              @click="handleOneRowDelete(scope.row)"
            />
          </template>
        </el-table-column>
      </baseTable>
    </div>
    <div class="dataCenterDialog">
      <el-dialog
        :title="dialogTitle"
        @close="cancelAddDataCenter('dataCenterForm')"
        :visible.sync="addDialogVisible"
        :close-on-click-modal="false"
      >
        <el-form
          :model="dataCenterForm"
          :rules="dataCenterRules"
          ref="dataCenterForm"
          size="small"
          label-width="125px"
        >
          <el-form-item style="display: none" prop="centerId">
            <el-input
              v-model="dataCenterForm.centerId"
              style="display: none"
            ></el-input>
          </el-form-item>
          <el-form-item style="display: none" prop="gmtModified">
            <el-input
              v-model="dataCenterForm.gmtModified"
              style="display: none"
            ></el-input>
          </el-form-item>
          <el-row>
            <el-col :span="24">
              <el-form-item label="数据中心名称：" prop="centerName">
                <el-input
                  v-model="dataCenterForm.centerName"
                  size="small"
                  :disabled="viewFlag"
                >
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="数据中心位置：" prop="centerLevel">
                <el-select
                  v-model="dataCenterForm.centerLevel"
                  size="small"
                  style="width: 100%"
                  placeholder="请选择数据中心位置"
                  :disabled="viewFlag"
                >
                  <el-option label="部" value="部"></el-option>
                  <el-option label="省" value="省"></el-option>
                  <el-option label="市" value="市"></el-option>
                  <el-option label="网站" value="网站"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="数据中心说明：" prop="remark">
                <el-input
                  v-model="dataCenterForm.remark"
                  type="textarea"
                  rows="3"
                  size="small"
                  :disabled="viewFlag"
                ></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <span slot="footer" class="dialog-footer">
          <el-button
            @click="cancelAddDataCenter('dataCenterForm')"
            v-if="!viewFlag"
            >取 消</el-button
          >
          <el-button
            type="primary"
            @click="addDataCenter('dataCenterForm')"
            v-if="!viewFlag"
            >保 存
          </el-button>
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
import SimpleButton from '@/components/commons/simplebutton'
import baseTable from '@/components/baseTable/index'
import {
  getDataCenterList,
  saveOrUpdateDataCenter,
  deleteDataCenter,
  getDataCenterById,
} from '@/api/dataWarehouse/dataCenter'
export default {
  data() {
    return {
      tableList: [],
      columns: [
        {
          show: true,
          prop: 'centerName',
          label: '数据中心名称',
          minWidth: '140',
          type: 'click',
          templet: function (d) {
            return true
          },
        },
        {
          show: true,
          prop: 'centerLevel',
          label: '数据中心位置',
          filters: [],
          columnKey: 'centerLevel',
          minWidth: '140',
        },
        {
          show: true,
          prop: 'remark',
          label: '数据中心说明',
          minWidth: '140',
        },
        {
          show: true,
          prop: 'resCount',
          label: '数据仓库数目',
          minWidth: '180',
        },
        // {
        //     show: true,
        //     prop: "userName",
        //     label: "创建人",
        //     filters: [],
        //     columnKey: "userName",
        //     minWidth: "140"
        // },
        {
          show: true,
          prop: 'gmtCreate',
          label: '创建时间',
          minWidth: '160',
        },
      ],
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      loading: false,
      addDialogVisible: false,
      dialogTitle: '新增数据中心信息',
      dataCenterRules: {
        centerName: [
          { required: true, message: '请填写数据中心名称', trigger: 'blur' },
        ],
        centerLevel: [
          { required: true, message: '请选择数据中心位置', trigger: 'blur' },
        ],
      },
      dataCenterForm: {
        centerId: '',
        centerName: '',
        centerLevel: '',
        remark: '',
        gmtModified: '',
      },
      searchForm: {
        name: '',
        dataTime: '',
        centerLevel: '',
        userName: '',
      },
      userId: '',
      userName: '',
      viewFlag: false,
      ElIconSearch,
    }
  },
  name: 'dataCenter',
  components: {
    'simple-button': SimpleButton,
    baseTable: baseTable,
  },
  mounted() {
    this.getUserInfo()
    this.$nextTick(() => {
      this.getDataCenterList(true)
    })
  },
  methods: {
    // 登录用户信息获取
    getUserInfo() {
      if (
        sessionStorage.getItem('userName') == undefined ||
        sessionStorage.getItem('userName') == null
      ) {
        this.userName = ''
      } else {
        this.userName = sessionStorage.getItem('userName')
      }
      if (
        sessionStorage.getItem('userId') == undefined ||
        sessionStorage.getItem('userId') == null
      ) {
        this.userId = ''
      } else {
        this.userId = sessionStorage.getItem('userId')
      }
    },
    // 数据中心信息列表
    getDataCenterList(init) {
      if (!init && this.disabledQuery) {
        return
      }
      this.loading = true
      let params = this.searchForm
      params.startTime = this.searchForm.dataTime
        ? this.searchForm.dataTime[0]
        : ''
      params.endTime = this.searchForm.dataTime
        ? this.searchForm.dataTime[1]
        : ''
      return new Promise((resolve, reject) => {
        getDataCenterList(params)
          .then((response) => {
            resolve(response)
            this.loading = false
            this.tableList = response.data
            this.pager.total = this.tableList.length
            // 数据中心位置、创建人 过滤项
            let centerLevelFilters = [],
              userNameFilters = []
            let centerLevelList = [
              ...new Set(this.tableList.map((item) => item.centerLevel)),
            ]
            let userNameList = [
              ...new Set(this.tableList.map((item) => item.userName)),
            ]
            centerLevelList.forEach((v) => {
              let item = {
                text: v,
                value: v,
              }
              centerLevelFilters.push(item)
            })
            this.columns[1].filters = centerLevelFilters
            userNameList.forEach((v) => {
              let item = {
                text: v,
                value: v,
              }
              userNameFilters.push(item)
            })
            this.columns[4].filters = userNameFilters
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 详情跳转
    handleOneRowView(row) {
      this.dialogTitle = '查看数据中心信息'
      this.addDialogVisible = true
    },
    // 查看数据源
    textClickHandle(column, row, prop) {
      this.$router.push({
        name: 'dataWareHouses',
        query: {
          centerId: row.centerId,
          centerName: row.centerName,
        },
      })
    },
    // 数据中心信息编辑
    handleOneRowEdit(row) {
      if (this.disabledEdit) {
        return
      }
      this.dialogTitle = '编辑数据中心信息'
      this.addDialogVisible = true
      return new Promise((resolve, reject) => {
        getDataCenterById({ centerId: row.centerId })
          .then((response) => {
            this.dataCenterForm = response.data
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 数据中心信息删除
    handleOneRowDelete(row) {
      if (this.disabledDel) {
        return
      }
      this.$confirm('是否删除当前记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          let params = {
              centerId: row.centerId,
            },
            _this = this
          _this.loading = true
          return new Promise((resolve, reject) => {
            deleteDataCenter(params)
              .then((response) => {
                _this.loading = false
                _this.addDialogVisible = false
                _this.$message.success('删除成功')
                _this.getDataCenterList()
                resolve(response)
              })
              .catch((error) => {
                _this.loading = false
                reject(error)
              })
          })
        })
        .catch(() => {})
    },
    // 数据中心信息新增弹框
    openAddDialog() {
      if (this.disabledAdd) {
        return
      }

      this.addDialogVisible = true
      this.dialogTitle = '新增数据中心信息'
    },
    // 数据中心信息新增
    addDataCenter(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.saveOrUpdateDataCenter()
        } else {
          return false
        }
      })
    },
    // 数据中心信息保存/更新
    saveOrUpdateDataCenter() {
      let params = { ...this.dataCenterForm }
      params.userId = this.userId
      params.userName = this.userName
      return new Promise((resolve, reject) => {
        saveOrUpdateDataCenter(params)
          .then((response) => {
            resolve(response)
            this.$message.success('保存成功')
            this.addDialogVisible = false
            this.$refs['dataCenterForm'].resetFields()
            this.getDataCenterList()
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 数据中心信息保存取消
    cancelAddDataCenter() {
      this.addDialogVisible = false
      this.viewFlag = false
      this.$refs.dataCenterForm.resetFields()
    },
    // 提示语
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
        showClose: true,
      })
    },
    // 过滤
    filterChange(filters) {
      console.log(filters)
      // 表格筛选条件发生改变
      let row = null
      //  选择的值  如果值为 undefined 表示查询所有
      let val = null
      for (const i in filters) {
        row = i
        val = this.transformArrayToStr(filters[i])
      }
      if (val === undefined) {
        val = ''
      }
      // 项目空间
      if (row === 'centerLevel') {
        this.searchForm.centerLevel = val
      } else if (row === 'userName') {
        // 数据类型
        this.searchForm.userName = val
      }
      this.getDataCenterList()
    },
    //将数据转换成字符串，中间用逗号隔开
    transformArrayToStr(array) {
      let result = ''
      if (array === undefined || array.length === 0) {
        return result
      }
      array.forEach((element) => {
        result += element + ','
      })
      return result.substring(0, result.length - 1)
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 218
    },
    dialogTableHeight: function () {
      return window.innerHeight - 268
    },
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
  watch: {
    tableList() {
      this.pager.pageNo = 1
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';

.dataCenter-table-container {
  padding: 15px;

  .hand-box {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;

    .handle-btn {
      width: 70px;
      height: 30px;
      border: 1px solid $mainColor;

      &:hover {
        @include transitionBg;
      }
    }

    .btn-groups {
      i {
        width: 30px;
        height: 30px;
        display: inline-block;
        line-height: 30px;
        font-size: 14px;
        position: relative;
        text-align: center;
        cursor: pointer;
      }

      i.el-icon-circle-plus {
        color: rgb(170, 170, 170);
        width: 150px;
        font-size: 16px;

        span {
          font-size: 14px;
        }
      }

      i.el-icon-circle-plus:hover,
      i.active {
        color: $mainColor;
      }

      i.el-icon-circle-plus.disabled-class {
        cursor: default;
      }

      i.el-icon-circle-plus.disabled-class:hover,
      i.active {
        color: rgb(170, 170, 170);
      }
    }
  }
  .my-middle {
    vertical-align: middle;
  }

  .el-icon-operate-edit {
    background: url(~@/assets/image/icon-operate-edit.png) center center
      no-repeat;
    width: 12px;
    height: 12px;
  }

  .el-icon-operate-view {
    background: url(~@/assets/image/icon-operate-view.png) center center
      no-repeat;
    width: 16px;
    height: 12px;
  }

  .el-icon-operate-delete {
    background: url(~@/assets/image/icon-operate-delete.png) center center
      no-repeat;
    width: 15px;
    height: 15px;
  }
}
</style>

<style lang="scss">
@import 'src/styles/index.scss';

.dataCenter-table-container {
  .el-table th.gutter {
    display: table-cell !important;
  }

  .el-form-item--small .el-form-item__content {
    height: 32px;
  }

  .search-groups {
    display: flex;

    & > div {
      margin-right: 10px;
    }
  }

  .dataCenterDialog .el-dialog {
    width: 600px;
    height: 320px;
    min-width: 600px;
    display: flex;
    flex-direction: column;
    position: absolute;
    margin: 0 !important;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    max-height: calc(100% - 60px);
    max-width: calc(100% - 60px);
  }

  .dataCenterDialog .el-dialog__body {
    flex: 1;
    overflow-y: auto;
    padding: 20px 40px 20px 20px;
  }
}
</style>

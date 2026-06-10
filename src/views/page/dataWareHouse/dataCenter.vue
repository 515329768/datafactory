<template>
  <div class="content-container">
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
        <el-button
          plain
          size="small"
          :disabled="disabledAdd"
          @click="openAddDialog()"
        ><el-icon><CirclePlus /></el-icon> 新增</el-button>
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
        <template #special_oper><el-table-column align="center" label="操作">
          <template #default="scope">
            <el-icon
              :class="[
                'my-middle',
                { 'my-icon': !disabledEdit, 'cursor-not-allow': disabledEdit },
              ]"
              title="编辑"
              @click="handleOneRowEdit(scope.row)"
            ><el-icon-edit-outline /></el-icon>
            <el-icon
              :class="[
                'my-middle',
                { 'my-icon': !disabledDel, 'cursor-not-allow': disabledDel },
              ]"
              title="删除"
              style="margin-left: 10px"
              @click="handleOneRowDelete(scope.row)"
            ><el-icon-delete /></el-icon>
          </template>
        </el-table-column></template>
      </baseTable>
    </div>
    <el-dialog
      :title="dialogTitle"
      @close="cancelAddDataCenter('dataCenterForm')"
      v-model="addDialogVisible"
      :close-on-click-modal="false"
      class="small-custom-dialog"
      width="500px"
    >
        <el-form
          :model="dataCenterForm"
          :rules="dataCenterRules"
          ref="dataCenterForm"
          size="small"
          label-position="right"
          label-width="auto"
        >
          <el-form-item label="数据中心名称：" prop="centerName">
            <el-input
              v-model="dataCenterForm.centerName"
              placeholder="请输入数据中心名称"
              clearable
              :disabled="viewFlag"
            ></el-input>
          </el-form-item>
          <el-form-item label="数据中心位置：" prop="centerLevel">
            <el-select
              v-model="dataCenterForm.centerLevel"
              style="width: 100%"
              placeholder="请选择数据中心位置"
              clearable
              :disabled="viewFlag"
            >
              <el-option label="部" value="部"></el-option>
              <el-option label="省" value="省"></el-option>
              <el-option label="市" value="市"></el-option>
              <el-option label="网站" value="网站"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="数据中心说明：" prop="remark">
            <el-input
              v-model="dataCenterForm.remark"
              type="textarea"
              :rows="3"
              placeholder="请输入数据中心说明"
              :disabled="viewFlag"
            ></el-input>
          </el-form-item>
        </el-form>
        <template #footer><span class="dialog-footer">
          <el-button
            @click="cancelAddDataCenter('dataCenterForm')"
            v-if="!viewFlag"
            >取 消</el-button
          >
          <el-button
            type="primary"
            @click="addDataCenter('dataCenterForm')"
            v-if="!viewFlag"
            >保 存</el-button
          >
        </span></template>
    </el-dialog>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
import { markRaw } from 'vue'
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
      ElIconSearch: markRaw(ElIconSearch),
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

.content-container {
  padding: 15px;
  width: 100%;
  height: 100%;
  background-color: #fff;
  .hand-box {
    .btn-groups {
      .el-button.is-plain {
        color: rgb(170, 170, 170);
        border-color: rgb(170, 170, 170);
        .el-icon { margin-right: 4px; }
        &:hover {
          color: $mainColor;
          border-color: $mainColor;
        }
      }
    }
  }
  .my-middle {
    vertical-align: middle;
  }

}
</style>

<style lang="scss">
@import 'src/styles/index.scss';

.content-container {
  .el-table th.gutter {
    display: table-cell !important;
  }
}

</style>

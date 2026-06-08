<template>
  <div class="regional-code-wrap">
    <div class="wrap-left">
      <simple-search
        @suggestions="dmzdzwmSuggestions"
        @search="search"
        @handleEnterKey="search"
        placehodlerContent="请输入代码字段中文名"
      ></simple-search>
      <el-menu default-active="" class="el-menu-vertical">
        <el-menu-item
          v-for="(item, index) in treeList"
          :key="index"
          :index="index + ''"
          @click="getRight(item)"
        >
          <template #title><span>{{ item.text }}</span></template>
        </el-menu-item>
      </el-menu>
    </div>
    <div class="wrap-right">
      <div class="right-title mb-m">代码类型</div>
      <div class="btn-groups mb-m">
        <simple-button
          buttonValue="导入"
          buttonType="httpImportBut"
          @httpUpload="httpUpload"
        ></simple-button>
        <simple-button
          buttonValue="模板下载"
          buttonType="defaultBut"
          @handleClick="exportTemp"
        ></simple-button>
      </div>
      <div>
        <el-table
          tooltip-effect="light"
          size="small"
          class="dmzd-detail"
          :data="dmzdTableList"
          height="69"
          border
          stripe
          :header-cell-style="{ height: '34px', padding: '0px 0' }"
          :cell-style="{ height: '34px', padding: '3px 0' }"
        >
          <el-table-column
            prop="dmzd"
            align="center"
            show-overflow-tooltip
            label="代码字段"
          ></el-table-column>
          <el-table-column
            prop="dmzdzwm"
            align="center"
            show-overflow-tooltip
            label="代码字段中文名"
          ></el-table-column>
        </el-table>
      </div>
      <div class="right-title">代码集值</div>
      <div class="btn-and-search">
        <div class="btn-groups mb-m">
          <simple-button
            buttonValue="导出"
            buttonType="defaultBut"
            :disabled="disabledQuery"
            @handleClick="codeValTableBtnExport"
          ></simple-button>
          <simple-button
            buttonValue="删除"
            buttonType="deleteBut"
            :disabled="disabledDel"
            @beforeDelete="beforeDelete"
            @handleDelete="manageDelete"
          ></simple-button>
        </div>
        <simple-search
          ref="simpleSearch"
          @suggestions="dmmcSuggestions"
          @search="dmmcSearch"
          @handleEnterKey="dmmcSearch"
          placehodlerContent="请输入代码名称"
          :disabled="disabledQuery"
        ></simple-search>
      </div>
      <el-table
        tooltip-effect="light"
        size="small"
        :data="codeValueTableList"
        :height="tableHeight"
        :loading="loading"
        border
        stripe
        :header-cell-style="{ height: '34px', padding: '0px 0' }"
        :cell-style="{ height: '34px', padding: '3px 0' }"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" align="center"></el-table-column>
        <el-table-column prop="dm" align="center" label="代码" width="200">
          <template #default="scope">
            <el-popover
              placement="bottom"
              width="250"
              trigger="click"
              :ref="'dm' + scope.$index"
              @show="openPopover(scope.row.dm, 'dm' + scope.$index)"
            >
              <div class="popover-wrap" style="text-align: right; margin: 0">
                <el-input
                  placeholder=""
                  size="mini"
                  style="width: 150px; float: left"
                  v-model="scope.row.dm"
                >
                </el-input>
                <el-button
                  type="primary"
                  :icon="ElIconCheck"
                  size="mini"
                  @click="updateDMAndDMMC(scope.row, 'dm' + scope.$index, 'dm')"
                ></el-button>
                <el-button
                  size="mini"
                  :icon="ElIconClose"
                  @click="closePopover(scope.row, 'dm' + scope.$index, 'dm')"
                ></el-button>
              </div>
              <template #reference><div class="row-handle-btn">
                {{ scope.row.dm }}
              </div></template>
            </el-popover>
          </template>
        </el-table-column>
        <el-table-column prop="dmmc" align="center" label="代码名称">
          <template #default="scope">
            <el-popover
              placement="bottom"
              width="250"
              trigger="click"
              :ref="'dmmc' + scope.$index"
              @show="openDmmcPopover(scope.row.dmmc, 'dmmc' + scope.$index)"
            >
              <div class="popover-wrap" style="text-align: right; margin: 0">
                <el-input
                  placeholder=""
                  size="mini"
                  style="width: 150px; float: left"
                  v-model="scope.row.dmmc"
                >
                </el-input>
                <el-button
                  type="primary"
                  :icon="ElIconCheck"
                  size="mini"
                  @click="
                    updateDMAndDMMC(scope.row, 'dmmc' + scope.$index, 'dmmc')
                  "
                ></el-button>
                <el-button
                  size="mini"
                  :icon="ElIconClose"
                  @click="
                    closePopover(scope.row, 'dmmc' + scope.$index, 'dmmc')
                  "
                ></el-button>
              </div>
              <template #reference><div class="row-handle-btn">
                {{ scope.row.dmmc }}
              </div></template>
            </el-popover>
          </template>
        </el-table-column>
      </el-table>
      <div style="text-align: right; padding: 10px 0 0 0">
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-sizes="[10, 20, 30, 50, 100]"
          :page-size="pageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="totalCount"
        ></el-pagination>
      </div>
    </div>
  </div>
</template>

<script>
import { Check as ElIconCheck, Close as ElIconClose } from '@element-plus/icons'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import BaseUrl from '@/utils/baseUrl'
import {
  getCreateDMZDZWMTree,
  getDmzdzwmQuery,
  getCodeTableQuery,
  getCodeValTableList,
  getDmmcQuery,
  codeValTableDelete,
  updateDMAndDMMC,
  importRegionalCodeData,
} from '@/api/dataStandardManager/regionalCodeTableMonitor'
export default {
  data() {
    return {
      dmzdzwm: '',
      treeList: [],
      dmzd: '',
      dmzdTableList: [
        {
          dm: null,
          dmmc: null,
          dmzd: '',
          dmzdzwm: '',
        },
      ],
      multipleSelection: [],
      codeValueTableList: [],
      currentPage: 1,
      pageSize: 20,
      dmmc: '',
      totalCount: 0,
      loading: false,
      rowDm: '',
      rowDmmc: '',
      ElIconCheck,
      ElIconClose,
    }
  },
  name: 'regionalCodeTableMonitor',
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
  },
  created() {
    this.getCreateDMZDZWMTree()
  },
  methods: {
    closePopover(row, index, type) {
      if (type == 'dm') {
        row.dm = this.rowDm
      } else {
        row.dmmc = this.rowDmmc
      }
      this.$refs[index].doClose()
      this.$message.info('取消修改')
    },
    openPopover(dm, index) {
      this.rowDm = dm
    },
    openDmmcPopover(dmmc, index) {
      this.rowDmmc = dmmc
    },
    updateDMAndDMMC(params, index, type) {
      let data = {}
      if (type == 'dm') {
        data.dm = this.rowDm
        data.dmmc = params.dmmc
      } else {
        data.dm = params.dm
        data.dmmc = this.rowDmmc
      }
      data.dmzd = params.dmzd
      data.dmmcNew = params.dmmc
      data.dmNew = params.dm

      updateDMAndDMMC(data)
        .then(() => {
          this.$message.success('修改成功')

          this.$refs[index].doClose()
        })
        .catch((error) => {})
    },

    codeValTableBtnExport() {
      this.$confirm('确定要导出数据？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          window.location.href =
            BaseUrl.codeValTableBtnExportUrl +
            `?dmzd=` +
            this.dmzd +
            `&dmmc=` +
            this.dmmc
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消导出',
          })
        })
    },
    handleSizeChange(val) {
      this.pageSize = val
      this.getCodeValTableList()
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.getCodeValTableList()
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    beforeDelete(callBack) {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        callBack(false)
        return
      }
      callBack(true)
    },
    codeValTableDelete(params) {
      this.loading = true
      codeValTableDelete(params)
        .then(() => {
          this.$message.success('删除成功')
          this.getCodeValTableList()
          this.loading = false
        })
        .catch((error) => {
          this.loading = false
        })
    },

    manageDelete() {
      this.multipleSelection.forEach((element) => {
        this.codeValTableDelete(element)
      })
    },
    getRight(item) {
      this.dmzdzwm = item.text
      this.dmzd = item.tabs[0]
      this.currentPage = 1
      this.pageSize = 20
      this.dmmc = ''
      this.$refs.simpleSearch.clearInputVal()
      this.getCodeTableQuery()
      this.getCodeValTableList()
    },
    getCreateDMZDZWMTree() {
      let params = {
        dmzdzwm: this.dmzdzwm,
      }
      getCreateDMZDZWMTree(params)
        .then((response) => {
          this.treeList = response.data || []
        })
        .catch((error) => {})
    },
    getCodeTableQuery() {
      let params = {
        dmzd: this.dmzd,
      }
      return new Promise((resolve, reject) => {
        getCodeTableQuery(params)
          .then((response) => {
            resolve(response)
            this.dmzdTableList = response
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getCodeValTableList() {
      let params = {
        pageSize: this.pageSize,
        pageNum: this.currentPage,
        dmzd: this.dmzd,
        dmmc: this.dmmc,
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        getCodeValTableList(params)
          .then((response) => {
            resolve(response)
            this.codeValueTableList = response.data.rows
            this.totalCount = response.data.total
            this.loading = false
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    dmzdzwmSuggestions(queryString, cb) {
      let params = {
        dmzdzwm: queryString,
      }
      getDmzdzwmQuery(params).then((response) => {
        let resultArray = []
        const arr = response.data || []
        arr.forEach((element) => {
          var resultObj = {}
          resultObj.value = element
          resultArray.push(resultObj)
        })
        cb(resultArray)
      })
    },
    dmmcSuggestions(queryString, cb) {
      let params = {
        dmzd: this.dmzd,
        dmmc: queryString,
      }
      getDmmcQuery(params)
        .then((response) => {
          let resultArray = []
          const arr = response.data || []
          arr.forEach((element) => {
            var resultObj = {}
            resultObj.value = element
            resultArray.push(resultObj)
          })
          cb(resultArray)
        })
        .catch(() => {})
    },
    search(val) {
      this.dmzdzwm = val
      this.getCreateDMZDZWMTree()
    },
    dmmcSearch(val) {
      this.dmmc = val
      this.currentPage = 1
      this.pageSize = 20
      this.getCodeValTableList()
    },
    httpUpload(file) {
      this.file = file
      let formData = new FormData()
      formData.append('ruleFile', this.file.file)
      importRegionalCodeData(formData)
        .then(() => {
          this.$message.success('文件上传成功!')
          this.getCodeValTableList()
        })
        .catch(() => {})
    },
    exportTemp() {
      window.location.href = BaseUrl.exportFormworkUrl + `?dmzd=&dmmc=`
    },
    // 提示信息
    sendMessage(messageText, type) {
      return Message({
        message: messageText,
        type: type,
        duration: 2 * 1000,
      })
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 430 + 'px'
    },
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
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.regional-code-wrap {
  padding: 15px;
  display: flex;
  height: 100%;
  .wrap-left {
    width: 280px;
    height: 100%;
    .el-menu-vertical {
      height: calc(100% - 50px);
      width: 270px;
      overflow: auto;
      margin-top: 10px;
      border: 1px solid #f1f1f1;
      .el-menu-item {
        height: 32px;
        line-height: 32px;
        font-size: 13px;
        color: #606266;
        border: 1px solid #f1f1f1;
        margin-top: -1px;
        border-left: 0;
        border-right: 0;
        &.is-active {
          background: $mainColor;
          color: #fff;
        }
      }
    }
  }
  .wrap-right {
    width: calc(100% - 280px);
    .right-title {
      font-size: 15px;
      color: #333;
      border-left: 4px solid $mainColor;
      padding-left: 5px;
    }
    .btn-groups {
      border: 1px solid $mainColor;
      height: 30px;
      display: inline-block;
    }
    .dmzd-detail {
      margin-bottom: 20px;
    }
    .btn-and-search {
      width: 100%;
      display: flex;
      justify-content: space-between;
    }

    .row-handle-btn {
      color: $mainColor;
      cursor: pointer;
    }
  }
}
.popover-wrap {
  .el-button--mini {
    padding: 7px 8px;
  }
  .el-button + .el-button {
    margin-left: 5px;
  }
}
</style>

<template>
  <div>
    <el-dialog
      :title="`【${rowData.tableName}】入库配置策略`"
      v-model="isShow"
      :close-on-click-modal="false"
      width="820px"
      @close="closeDialog"
    >
      <div v-loading="loading" :style="{ height: isMQ ? '260px' : '530px' }">
        <div class="header-title">输出位置</div>
        <el-row>
          <el-col :span="12">
            <span class="form-label">平台类型：</span>
            <span>{{ rowData.platTypeName }}</span>
          </el-col>
          <el-col :span="12">
            <span class="form-label">数据源名称：</span>
            <span>{{ rowData.datasourceName }}</span>
          </el-col>
        </el-row>

        <!-- MQ -->
        <el-row v-if="isMQ">
          <el-col :span="24">
            <span class="form-label">主题名称：</span>
            <span>{{ rowData.tableName }}</span>
          </el-col>
          <el-col :span="24">
            <span class="form-label">对应部标协议：</span>
            <el-input
              v-model="formData.tableID_BB"
              size="small"
              placeholder="请输入"
              style="width: 220px; margin-top: 5px"
            ></el-input>
          </el-col>
        </el-row>

        <!-- ODPS -->
        <div v-if="isODPS">
          <el-row>
            <el-col :span="12">
              <span class="form-label">用户空间：</span>
              <span>{{ rowData.userProjectName }}</span>
            </el-col>
            <el-col :span="12">
              <span class="form-label">表名：</span>
              <span>{{ rowData.tableName }}</span>
            </el-col>
          </el-row>
          <div class="header-title">依赖字段配置</div>
          <simple-search
            ref="simpleSearch"
            placehodlerContent="请输入字段名称关键字"
            @search="searchHandle"
            class="mb-m"
          ></simple-search>
          <el-table
            class="table-lined"
            ref="multipleTable"
            border
            :data="fieldTableData"
            tooltip-effect="light"
            height="300px"
            style="width: 100%"
          >
            <el-table-column
              type="index"
              label="序号"
              align="center"
              width="50"
            ></el-table-column>
            <el-table-column
              prop="fieldChiName"
              show-overflow-tooltip
              label="字段中文名"
              align="left"
              min-width="120px"
            ></el-table-column>
            <el-table-column
              prop="fieldEngName"
              show-overflow-tooltip
              label="字段英文名"
              align="left"
              min-width="120px"
            ></el-table-column>
            <el-table-column
              prop="code"
              show-overflow-tooltip
              label="数据元"
              align="left"
              min-width="120px"
            ></el-table-column>
            <el-table-column
              prop="relyField"
              label="依赖字段"
              align="center"
              show-overflow-tooltip
              width="100px"
            >
              <template #default="scope">
                <el-checkbox v-model="scope.row.relyField"></el-checkbox>
              </template>
            </el-table-column>
            <el-table-column
              prop="checked"
              label="协议适配"
              align="center"
              show-overflow-tooltip
              width="100px"
            >
              <template #default="scope">
                <el-link
                  :type="scope.row.relyField ? 'primary' : 'info'"
                  :underline="false"
                  :disabled="!scope.row.relyField"
                  @click="handleAdapte(scope.row)"
                  >适配</el-link
                >
              </template>
            </el-table-column>
            <el-table-column label="字段顺序" width="160" align="center">
              <template #default="scope">
                <el-link
                  :type="
                    !scope.row.relyField || scope.$index == 0
                      ? 'info'
                      : 'primary'
                  "
                  :underline="false"
                  :disabled="!scope.row.relyField || scope.$index == 0"
                  @click="upGo(scope.row, scope.$index)"
                  >上移</el-link
                >
                <el-link
                  :type="scope.row.relyField ? 'primary' : 'info'"
                  :underline="false"
                  :disabled="!scope.row.relyField"
                  style="margin: 0 10px"
                  >|</el-link
                >
                <el-link
                  :type="
                    !scope.row.relyField ||
                    scope.$index == fieldTableData.length - 1
                      ? 'info'
                      : 'primary'
                  "
                  :underline="false"
                  :disabled="
                    !scope.row.relyField ||
                    scope.$index == fieldTableData.length - 1
                  "
                  @click="downGo(scope.row, scope.$index)"
                  >下移</el-link
                >
                <el-link
                  :type="scope.row.relyField ? 'primary' : 'info'"
                  :underline="false"
                  :disabled="!scope.row.relyField"
                  style="margin: 0 10px"
                  >|</el-link
                >
                <el-link
                  :type="
                    !scope.row.relyField || scope.$index == 0
                      ? 'info'
                      : 'primary'
                  "
                  :underline="false"
                  :disabled="!scope.row.relyField || scope.$index == 0"
                  @click="toFirst(scope.row, scope.$index)"
                  >置顶</el-link
                >
              </template>
            </el-table-column>
            <template #empty>
              <el-empty
                :image-size="200"
                :image="getImageUrl('@/assets/image/nodata.png')"
              ></el-empty>
            </template>
          </el-table>
        </div>

        <!-- REDIS -->
        <div v-if="isRedis">
          <div class="header-title">key值</div>
          <simple-search
            ref="simpleSearch"
            placehodlerContent="请输入字段名称关键字"
            @search="searchHandle"
            class="mb-m"
          ></simple-search>
          <el-table
            class="table-lined mb-m"
            ref="multipleTable"
            border
            :data="fieldTableData"
            tooltip-effect="light"
            height="230px"
            style="width: 100%"
          >
            <el-table-column
              type="index"
              label="序号"
              align="center"
              width="50"
            ></el-table-column>
            <el-table-column
              prop="fieldChiName"
              show-overflow-tooltip
              label="字段中文名"
              align="center"
              min-width="120px"
            ></el-table-column>
            <el-table-column
              prop="fieldEngName"
              show-overflow-tooltip
              label="字段英文名"
              align="center"
              min-width="120px"
            ></el-table-column>
            <el-table-column
              prop="code"
              show-overflow-tooltip
              label="数据元"
              align="center"
              min-width="120px"
            ></el-table-column>
            <el-table-column
              prop="relyField"
              label="输出key值"
              align="center"
              show-overflow-tooltip
              width="100px"
            >
              <template #default="scope">
                <el-checkbox v-model="scope.row.relyField"></el-checkbox>
              </template>
            </el-table-column>
            <el-table-column label="字段顺序" width="160" align="center">
              <template #default="scope">
                <el-link
                  :type="
                    !scope.row.relyField || scope.$index == 0
                      ? 'info'
                      : 'primary'
                  "
                  :underline="false"
                  :disabled="!scope.row.relyField || scope.$index == 0"
                  @click="upGo(scope.row, scope.$index)"
                  >上移</el-link
                >
                <el-link
                  :type="scope.row.relyField ? 'primary' : 'info'"
                  :underline="false"
                  :disabled="!scope.row.relyField"
                  style="margin: 0 10px"
                  >|</el-link
                >
                <el-link
                  :type="
                    !scope.row.relyField ||
                    scope.$index == fieldTableData.length - 1
                      ? 'info'
                      : 'primary'
                  "
                  :underline="false"
                  :disabled="
                    !scope.row.relyField ||
                    scope.$index == fieldTableData.length - 1
                  "
                  @click="downGo(scope.row, scope.$index)"
                  >下移</el-link
                >
                <el-link
                  :type="scope.row.relyField ? 'primary' : 'info'"
                  :underline="false"
                  :disabled="!scope.row.relyField"
                  style="margin: 0 10px"
                  >|</el-link
                >
                <el-link
                  :type="
                    !scope.row.relyField || scope.$index == 0
                      ? 'info'
                      : 'primary'
                  "
                  :underline="false"
                  :disabled="!scope.row.relyField"
                  @click="toFirst(scope.row, scope.$index)"
                  >置顶</el-link
                >
              </template>
            </el-table-column>
            <template #empty>
              <el-empty
                :image-size="200"
                :image="getImageUrl('@/assets/image/nodata.png')"
              ></el-empty>
            </template>
          </el-table>
          <div class="header-title">value值</div>
          <el-row>
            <el-col>
              <span class="form-label">数据类型：</span>
              <el-radio-group v-model="formData.valueType">
                <el-radio :label="0">
                  string
                  <el-popover placement="right" width="220" trigger="hover">
                    <div>说明<br />字段之间使用tab符分隔</div>
                    <el-icon style="color: #999999; margin-left: 5px"
                      ><el-icon-question
                    /></el-icon>
                  </el-popover>
                </el-radio>
                <el-radio :label="1">hash</el-radio>
              </el-radio-group>
            </el-col>
          </el-row>
          <div class="header-title">数据过滤</div>
          <el-col>
            <span style="margin-left: 50px">数据时间距当前时间超过</span>
            <el-input
              v-model="formData.timeoutSecend"
              oninput="value=value.replace(/[^\d.]/g, '')"
              size="small"
              placeholder="请输入"
              style="width: 100px; margin: 0 5px"
            ></el-input>
            <span>秒时，不予入库</span>
            <el-popover placement="right" width="220" trigger="hover">
              <div>参数为空时，系统不进行过滤处理，入库全部数据记录</div>
              <el-icon style="color: #999999; margin-left: 5px"
                ><el-icon-question
              /></el-icon>
            </el-popover>
          </el-col>
        </div>
      </div>
      <template #footer><span class="dialog-footer">
        <el-button @click="closeDialog">取消</el-button>
        <el-button type="primary" @click="savePlatformImportStrategy"
          >确定</el-button
        >
      </span></template>
    </el-dialog>

    <protocol-adapte
      :dialogVisible.sync="adapteVisible"
      :rowData="rowData"
      :fieldRowData="fieldRowData"
    ></protocol-adapte>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import SimpleSearch from '@/components/commons/simplesearch'
import protocolAdapte from './protocolAdapte'
import {
  platformImportStrategyList,
  platformFieldAdapterList,
  savePlatformImportStrategy,
} from '@/api/dataProcessing/warehouseManage'
export default {
  components: {
    'simple-search': SimpleSearch,
    protocolAdapte,
    ElIconQuestion,
  },
  name: 'warehouseTactics',
  props: {
    dialogVisible: Boolean,
    rowData: Object,
  },
  data() {
    return {
      isShow: this.dialogVisible,
      currentInputVal: '',
      fieldData: [],
      fieldTableData: [],
      fieldRowData: {},
      adapteVisible: false,
      formData: {
        timeoutSecend: '',
        valueType: 0,
        tableID_BB: '',
      },
      loading: true,
    }
  },
  computed: {
    isMQ() {
      return Object.keys(this.rowData).length && this.rowData.platType == 15
    },
    isODPS() {
      let arr = [5, 12, 4, 1] // 'huawei-hive', 'cdh-hive', 'hbase', 'odps'
      return (
        Object.keys(this.rowData).length &&
        this.rowData.platType &&
        arr.indexOf(this.rowData.platType) != -1
      )
    },
    isRedis() {
      return Object.keys(this.rowData).length && this.rowData.platType == 16
    },
    tableHeight: function () {
      return window.innerHeight - 500
    },
  },
  watch: {
    dialogVisible(val) {
      this.isShow = val
      if (val) {
        this.platformImportStrategyList()
      }
    },
  },
  methods: {
    getImageUrl,
    platformImportStrategyList() {
      this.loading = true
      let params = {
        oobjGuid: this.$route.query.resourceId,
        pfrGuid: this.rowData.pfrGuid,
        platType: this.rowData.platType,
      }
      return new Promise((resolve, reject) => {
        platformImportStrategyList(params)
          .then((res) => {
            this.fieldData = (res.data && res.data.keyList) || []
            this.fieldTableData = this.fieldData
            Object.assign(this.formData, {
              timeoutSecend: res.data && res.data.timeoutSecend,
              valueType: res.data && res.data.valueType,
              tableID_BB: res.data && res.data.tableID_BB,
            })
            this.loading = false
          })
          .catch((err) => {
            this.loading = false
            reject(err)
          })
      })
    },
    searchHandle(val) {
      this.currentInputVal = val
      if (!val) {
        this.fieldTableData = this.fieldData
      } else {
        this.fieldTableData = this.fieldData.filter((item) => {
          if (
            (item.fieldChiName && item.fieldChiName.indexOf(val) > -1) ||
            (item.fieldEngName && item.fieldEngName.indexOf(val) > -1)
          ) {
            return item
          }
        })
      }
    },
    clearSearchHandle() {
      this.currentInputVal = ''
      this.$refs.simpleSearch && this.$refs.simpleSearch.clearInputVal()
    },
    // 协议适配
    handleAdapte(row) {
      this.fieldRowData = Object.assign({}, row)
      this.adapteVisible = true
    },
    // 置顶
    toFirst(row, index) {
      let fieldIndex = this.fieldData.findIndex(
        (item) => item.fieldEngName == row.fieldEngName
      )
      this.fieldData.unshift(this.fieldData.splice(fieldIndex, 1)[0])
      this.searchHandle(this.currentInputVal)
    },
    // 上移
    upGo(row, index) {
      let fieldIndex = this.fieldData.findIndex(
        (item) => item.fieldEngName == row.fieldEngName
      )
      this.fieldData[fieldIndex] = this.fieldData.splice(
        fieldIndex - 1,
        1,
        this.fieldData[fieldIndex]
      )[0]
      this.searchHandle(this.currentInputVal)
    },
    // 下移
    downGo(row, index) {
      let fieldIndex = this.fieldData.findIndex(
        (item) => item.fieldEngName == row.fieldEngName
      )
      this.fieldData[fieldIndex] = this.fieldData.splice(
        fieldIndex + 1,
        1,
        this.fieldData[fieldIndex]
      )[0]
      this.searchHandle(this.currentInputVal)
    },
    closeDialog() {
      this.loading = true
      this.clearSearchHandle()
      this.fieldData = []
      this.fieldTableData = []
      this.isShow = false
      this.$emit('update:dialogVisible', false)
    },
    // 入库策略保存
    savePlatformImportStrategy() {
      let params = {
        pfrGuid: this.rowData.pfrGuid,
        platType: this.rowData.platType,
        strategy: {
          keyList: this.fieldData,
          tableID_BB: this.formData.tableID_BB,
          timeoutSecend: this.formData.timeoutSecend,
          valueType: this.formData.valueType,
        },
        oObjGuid: this.$route.query.oObjGuid, // 此处后端传参名未定
      }
      return new Promise((resolve, reject) => {
        savePlatformImportStrategy(params)
          .then(() => {
            this.closeDialog()
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.el-col {
  height: 36px;
  line-height: 36px;
}
.form-label {
  display: inline-block;
  width: 120px;
  text-align: right;
  margin-right: 5px;
}
.header-title:nth-of-type(2) {
  margin: 10px 0;
}
</style>

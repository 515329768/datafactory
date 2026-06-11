<template>
  <el-dialog
    class="enable-dialog"
    title="启用配置"
    :model-value="visible"
    @update:model-value="$emit('update:visible', $event)"
    width="80%"
    @closed="closeDialog"
  >
    <div class="dialog-content">
      <div class="enable-dialog-con">
        <div class="enable-dialog-search mb-m">
          <div class="enable-dialog-search-left">
            <el-input
              placeholder="请输入节点"
              v-model="nodeName"
              clearable
              size="small"
              class="mr-10"
            />
            <el-button
              :icon="ElIconSearch"
              type="primary"
              size="small"
              @click="queryTableFn"
              >搜索</el-button
            >
          </div>
          <div class="enable-dialog-search-right">
            <el-button
              size="small"
              :disabled="disabled"
              :loading="distributionLoading"
              @click="restartFn"
              >启用配置</el-button
            >
          </div>
        </div>

        <div class="enable-dialog-table">
          <el-table
            tooltip-effect="light"
            :data="tableData"
            border
            :loading="false"
            class="table-lined"
            style="width: 100%"
            row-key="nodeName"
            header-cell-class-name="headerRowClassName"
            @selection-change="handleSelectionChange"
            @filter-change="filterChange"
            ref="distributionTable"
          >
            <el-table-column
              type="selection"
              width="50"
              fixed="left"
            ></el-table-column>
            <el-table-column
              prop="nodeName"
              label="节点"
              show-overflow-tooltip
            ></el-table-column>
            <el-table-column
              prop="serviceName"
              label="标识"
              width="160"
            ></el-table-column>

            <el-table-column
              prop="moduleName"
              :filters="filterOptions"
              filter-placement="bottom-end"
              columnKey="moduleName"
              label="模块"
              width="160"
              show-overflow-tooltip
            >
            </el-table-column>

            <el-table-column prop="serviceStatus" label="运行状态" width="160">
              <template #default="scope">
                <span class="icon-radio-wrap"
                  ><i
                    class="icon-radio"
                    :style="{
                      backgroundColor: getStatusColor(scope.row.serviceStatus),
                    }"
                  ></i
                  >{{ getStatus(scope.row.serviceStatus) }}</span
                >
              </template>
            </el-table-column>

            <template #empty>
              <el-empty
                :image-size="300"
                :image="getImageUrl('@/assets/image/nodata.png')"
              ></el-empty>
            </template>
          </el-table>
        </div>

        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          style="text-align: right"
          :current-page="pagr.pageNo"
          :page-size="pagr.limit"
          :page-sizes="pagr.sizes"
          :total="pagr.total"
          layout="total, sizes, prev, pager, next, jumper"
        >
        </el-pagination>
      </div>
    </div>
  </el-dialog>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import { pageSize, pageSizes } from '@/utils'
import {
  standardizeCfgModuleTypeEnum,
  standardizeCfgQueryNodeInfo,
  refreshConfig,
  standardizeCfgServiceStatusEnum,
} from '@/api/dataProcessing/dataProcessing'

export default {
  data() {
    return {
      loading: false,
      saveLoading: false,
      tableData: [],
      //checkbox选中的
      multipleSelection: [],
      moduleName: '',
      nodeName: '',
      filterOptions: [],
      pagr: {
        pageNo: 1,
        limit: pageSize,
        sizes: pageSizes,
        total: 0,
      },
      statusObj: {},
      distributionLoading: false,
      ElIconSearch,
    }
  },
  name: 'enableDialog',
  components: {},
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
  },
  created() {
    this.standardizeCfgModuleTypeEnumFn()
    this.standardizeCfgServiceStatusEnumFn()
    this.queryTable()
  },
  methods: {
    getImageUrl,
    restartFn() {
      if (this.multipleSelection.length === 0) {
        this.$message.success('请先选择节点')
        return
      }

      const arr = this.multipleSelection.filter(
        (item) => item.serviceStatus !== 2
      )
      if (arr.length > 0) {
        this.$message.info('只能启用状态为良好的节点')
        return
      }

      const nodeInfoList = this.multipleSelection.map((item) => item.nodeName)
      this.distributionLoading = true
      refreshConfig({ nodeInfoList })
        .then(() => {
          this.$message.success('启用节点成功！')

          this.initTable()
        })
        .catch()
        .finally(() => {
          this.distributionLoading = false
        })
    },

    closeDialog() {
      this.$emit('close')
    },

    standardizeCfgModuleTypeEnumFn() {
      standardizeCfgModuleTypeEnum({})
        .then((res) => {
          const arr = res.data || []
          this.filterOptions = arr.map((item) => {
            return {
              text: item.value,
              value: item.value,
            }
          })
        })
        .catch(() => {
          this.filterOptions = []
        })
    },
    standardizeCfgServiceStatusEnumFn() {
      standardizeCfgServiceStatusEnum({}).then((res) => {
        let obj = {}
        let arr = res.data || []
        arr.forEach((item) => {
          obj[item.id] = item.value
        })

        this.statusObj = obj
      })
    },
    getStatus(key) {
      return this.statusObj[key] || ''
    },
    getStatusColor(key) {
      let str = ''
      switch (key) {
        case 0:
          str = 'red'
          break
        case 1:
          str = 'yellow'
          break
        case 2:
          str = 'green'
          break
        default:
          break
      }
      return str
    },
    // 点击checkbox事件
    handleSelectionChange(rows) {
      this.multipleSelection = rows
    },
    filterChange(filters) {
      this.moduleName = filters['moduleName']
        ? filters['moduleName'].join(',')
        : ''
      this.$nextTick(() => {
        this.pagr.pageNo = 1
        this.queryTable()
      })
    },
    standardizeCfgQueryNodeInfoFn() {
      this.loading = false

      standardizeCfgQueryNodeInfo({
        moduleName: this.moduleName,
        nodeName: this.nodeName,
        pageNo: this.pagr.pageNo,
        pageSize: this.pagr.pageSize,
      })
        .then((res) => {
          const { nodeInfoList, total } = res.data || {
            nodeInfoList: [],
            total: 0,
          }
          this.pagr.total = total || 0
          this.tableData = nodeInfoList.map((item) => {
            const { organInfo } = item

            return {
              ...item,
              organName: organInfo
                ? organInfo.map((item) => item.organName).join(',')
                : '',
              organId: organInfo
                ? organInfo.map((item) => item.organId).join(',')
                : '',
            }
          })
        })
        .catch(() => {
          this.tableData = []
        })
        .finally(() => {
          this.loading = false
        })
    },
    queryTable() {
      this.multipleSelection = []
      this.standardizeCfgQueryNodeInfoFn()
    },
    queryTableFn() {
      this.pagr.pageNo = 1
      this.pagr.pageSize = pageSize
      this.standardizeCfgQueryNodeInfoFn()
    },
    initTable() {
      this.nodeName = ''
      this.moduleName = ''
      this.pagr.pageNo = 1
      this.pagr.pageSize = pageSize
      this.$refs.distributionTable && this.$refs.distributionTable.clearFilter()
      this.queryTable()
    },
    //点击下一页或者选择页数 val为点击后的第几页
    handleCurrentChange(val) {
      this.pagr.pageNo = val
      this.$nextTick(() => {
        this.standardizeCfgQueryNodeInfoFn()
      })
    },
    //每页几条的change size为点击选择后的pageSize
    handleSizeChange(size) {
      this.pagr.pageSize = size
      this.pagr.pageNo = 1
      this.$nextTick(() => {
        this.standardizeCfgQueryNodeInfoFn()
      })
    },
  },
  computed: {
    disabled() {
      return this.multipleSelection.length === 0
    },
  },
}
</script>

<style lang="scss" scoped>
.dialog-content {
  height: 60vh;
  overflow: auto;
}

.enable-dialog {
  &-con {
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    background: #fff;
  }

  &-search {
    display: flex;
    justify-content: space-between;
    align-items: center;
    &-left {
      display: flex;
      align-items: center;
      justify-content: flex-start;
    }
    &-right {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
  }

  &-table {
    height: calc(60vh - 100px);
  }
}
.mr-10 {
  margin-right: 8px;
}
.icon-radio {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 6px;
  vertical-align: middle;
  margin-top: -3px;
}
</style>

<template>
  <div class="node-manage">
    <div class="node-manage-con">
      <div class="node-manage-search mb-m">
        <div class="node-manage-search-left">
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
        <div class="node-manage-search-right">
          <el-button
            type="primary"
            size="small"
            :disabled="disabled"
            :loading="distributionLoading"
            @click="showDistribution"
            >分配</el-button
          >
          <el-button
            size="small"
            :disabled="disabled"
            @click="showBatchDel"
            :loading="deleteLoading"
            >删除</el-button
          >
        </div>
      </div>

      <div class="node-manage-table">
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

          <el-table-column
            prop="organName"
            label="所属机构"
            show-overflow-tooltip
          ></el-table-column>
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
        style="text-align: right; margin: 10px 0"
        :current-page="pagr.pageNo"
        :page-size="pagr.limit"
        :page-sizes="pagr.sizes"
        :total="pagr.total"
        layout="total, sizes, prev, pager, next, jumper"
      >
      </el-pagination>
    </div>

    <!-- 确认删除dialog 本地数据表格和接入数据表格可以复用 -->
    <el-dialog
      title="确认删除"
      v-model="deleteDialogVisible"
      :close-on-click-modal="false"
      width="30%"
    >
      <span>确定删除</span>
      <template #footer><span class="dialog-footer">
        <el-button @click="deleteDialogVisible = false">取 消</el-button>
        <el-button
          type="primary"
          @click="handleOneRowDelete(currentRow)"
          :loading="deleteLoading"
          >确 定</el-button
        >
      </span></template>
    </el-dialog>

    <distribution-sec
      :dialogVisible="distributionVisible"
      :checkedRows="multipleSelection"
      @close="closeDialog"
      @sure="submitDialog"
    ></distribution-sec>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import {
  getModuleTypeEnum,
  deleteNodeMgrInfo,
  queryNodeInfo,
  serviceStatusEnum,
} from '@/api/resourceManage/nodeManage'
import { pageSizes, pageSize } from '@/utils'
import distributionSec from './distributionSec.vue'

export default {
  data() {
    return {
      loading: false,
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
      deleteDialogVisible: false,
      deleteLoading: false,
      // 分配
      distributionLoading: false,
      // 分配的弹框是否显示
      distributionVisible: false,
      checkedRow: [],
      ElIconSearch,
    }
  },
  name: 'node-manage',
  components: {
    'distribution-sec': distributionSec,
  },
  created() {
    this.serviceStatusEnumFn()
    this.getModuleTypeEnumFn()
    this.initTable()
  },
  mounted() {},
  methods: {
    getImageUrl,
    getModuleTypeEnumFn() {
      getModuleTypeEnum({})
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
    serviceStatusEnumFn() {
      serviceStatusEnum({}).then((res) => {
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
    queryTableFn() {
      this.pagr.pageNo = 1
      this.multipleSelection = []
      this.queryNodeInfoFn()
    },
    queryNodeInfoFn() {
      this.loading = false

      queryNodeInfo({
        moduleName: this.moduleName,
        nodeName: this.nodeName,
        pageNo: this.pagr.pageNo,
        pageSize: this.pagr.pageSize,
      })
        .then((res) => {
          const { nodeMgrList, total } = res.data || {
            nodeMgrList: [],
            total: 0,
          }
          this.pagr.total = total || 0
          this.tableData = nodeMgrList.map((item) => {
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
      this.queryNodeInfoFn()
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
        this.queryNodeInfoFn()
      })
    },
    //每页几条的change size为点击选择后的pageSize
    handleSizeChange(size) {
      this.pagr.pageSize = size
      this.pagr.pageNo = 1
      this.$nextTick(() => {
        this.queryNodeInfoFn()
      })
    },
    // 批量删除
    showBatchDel() {
      if (this.multipleSelection.length === 0) {
        this.$message.info('请先选择节点')
        return
      }

      const arr = this.multipleSelection.filter(
        (item) => item.serviceStatus !== 0
      )
      if (arr.length > 0) {
        this.$message.info('只能删除状态为断开的节点')
        return
      }
      this.deleteDialogVisible = true
    },
    handleOneRowDelete() {
      this.deleteLoading = true
      const nodeNames = this.multipleSelection.map((item) => item.nodeName)

      deleteNodeMgrInfo({ nodeNameList: nodeNames })
        .then(() => {
          this.$message.success('删除节点成功！')
          this.deleteDialogVisible = false
          this.initTable()
        })
        .catch()
        .finally(() => {
          this.deleteLoading = false
        })
    },
    showDistribution() {
      if (this.multipleSelection.length === 0) {
        this.$message.info('请先选择节点')
        return
      }
      this.distributionVisible = true
    },
    closeDialog() {
      this.distributionVisible = false
    },
    submitDialog() {
      this.multipleSelection = []
      this.distributionVisible = false
      this.initTable()
    },
  },
  computed: {
    disabled() {
      return this.multipleSelection.length === 0
    },
  },
  watch: {},
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';

.node-manage {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;
  overflow: hidden;
  &-con {
    width: 100%;
    height: 100%;
    padding: 15px 15px 0px;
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
    height: calc(100% - 100px);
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

<style lang="scss"></style>

<template>
  <div>
    <el-dialog
      title="数据信息"
      v-model="isShow"
      width="700px"
      @close="closeDialog"
      append-to-body
      :close-on-click-modal="false"
    >
      <div class="dialog-wrapper">
        <el-tabs v-model="tabShow">
          <el-tab-pane label="基本信息" name="info"></el-tab-pane>
          <el-tab-pane label="数据结构" name="structure"></el-tab-pane>
          <el-tab-pane label="数据预览" name="sample"></el-tab-pane>
          <el-tab-pane label="分区信息" name="partition"></el-tab-pane>
        </el-tabs>
        <div class="dialog-content" v-loading="detailLoading">
          <div class="tab-info" v-show="tabShow == 'info'">
            <el-row
              ><span class="info-label">数据表名：</span
              ><span class="info-value">{{
                detailInfo.tableNameEN
              }}</span></el-row
            >
            <el-row
              ><span class="info-label">数据名称：</span
              ><span class="info-value">{{
                detailInfo.tableNameCN
              }}</span></el-row
            >
            <el-row
              ><span class="info-label">项目空间：</span
              ><span class="info-value">{{
                detailInfo.projectName
              }}</span></el-row
            >
            <el-row
              ><span class="info-label">生命周期：</span
              ><span class="info-value" v-if="detailInfo.storeCycle == -2"
                >-</span
              ><span class="info-value" v-else-if="detailInfo.storeCycle == -1"
                >永久</span
              ><span class="info-value" v-else
                >{{ detailInfo.storeCycle }}天</span
              ></el-row
            >
            <el-row
              ><span class="info-label">是否分区表：</span
              ><span class="info-value">{{
                detailInfo.isPartitioned === 2 ? '是' : '否'
              }}</span
              ><span v-if="detailInfo.isPartitioned === 2"
                >&nbsp;&nbsp;&nbsp;&nbsp;分区字段：{{
                  detailInfo.partitionFields
                }}&nbsp;&nbsp;&nbsp;&nbsp;最新分区：{{
                  detailInfo.lastPartition
                }}</span
              ></el-row
            >
            <el-row
              ><span class="info-label">物理存储大小：</span
              ><span class="info-value" v-if="detailInfo.physicalSize == -1"
                >-</span
              ><span class="info-value" v-else>{{
                detailInfo.physicalSize || 0 + 'KB'
              }}</span></el-row
            >
            <el-row
              ><span class="info-label">表创建时间：</span
              ><span class="info-value">{{
                detailInfo.createTime
              }}</span></el-row
            >
            <el-row
              ><span class="info-label">DDL最后更新时间：</span
              ><span class="info-value">{{
                detailInfo.lastDDLTime
              }}</span></el-row
            >
            <el-row
              ><span class="info-label">数据最后更新时间：</span
              ><span class="info-value">{{
                detailInfo.lastDMLTime
              }}</span></el-row
            >
          </div>
          <div class="tab-structure" v-show="tabShow == 'structure'">
            <div class="search-input-div">
              <el-input
                size="small"
                placeholder="模糊搜索(字段名称)"
                :prefix-icon="ElIconSearch"
                style="width: 200px"
                clearable
                @keyup.enter.native="queryStructure"
                v-model="queryName"
              >
              </el-input>
              <el-button
                class="iconBtn"
                type="primary"
                :icon="ElIconSearch"
                size="small"
                @click="queryStructure"
              ></el-button>
            </div>
            <df-base-table
              :frontPagination="true"
              :isIndex="true"
              :columns="
                resourceType.indexOf('hive') != -1 ||
                resourceType == 'clickhouse'
                  ? structureColumnsNoLength
                  : structureColumns
              "
              :data="structureDataFiltered"
              :pager="structurePager"
              :height="340"
            >
            </df-base-table>
          </div>
          <div class="tab-data" v-show="tabShow == 'sample'">
            <df-base-table
              :frontPagination="true"
              :columns="sampleColumns"
              :data="sampleData"
              :pager="samplePager"
              :height="380"
            >
            </df-base-table>
          </div>
          <div class="tab-partition" v-show="tabShow == 'partition'">
            <df-base-table
              :frontPagination="true"
              :isIndex="true"
              :columns="partitionColumns"
              :data="partitionData"
              :pager="partitionPager"
              :height="380"
            >
            </df-base-table>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
import { getTableDetailInfo } from '@/api/dataWarehouse/dataWarehouse'
import baseTable from '@/components/df-base-table/index'
export default {
  data() {
    return {
      isShow: this.dialogVisible,
      tabShow: 'info',
      detailInfo: {},
      detailLoading: false,
      structureData: [],
      structureDataFiltered: [],
      structureColumns: [
        {
          show: true,
          prop: 'fieldName',
          label: '字段名称',
        },
        {
          show: true,
          prop: 'type',
          label: '类型',
        },
        {
          show: true,
          prop: 'length',
          label: '长度',
          formatter: function (row) {
            if (row.length == 0) {
              return '-'
            }
          },
        },
        {
          show: true,
          prop: 'comments',
          label: '字段描述',
        },
      ],
      structureColumnsNoLength: [
        {
          show: true,
          prop: 'fieldName',
          label: '字段名称',
        },
        {
          show: true,
          prop: 'type',
          label: '类型',
        },
        {
          show: true,
          prop: 'comments',
          label: '字段描述',
        },
      ],
      structurePager: {
        pageNo: 1,
        limit: 10,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
        pagerCount: 5,
      },
      sampleData: [],
      sampleColumns: [],
      samplePager: {
        pageNo: 1,
        limit: 10,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
        pagerCount: 5,
      },
      partitionData: [],
      partitionColumns: [
        {
          show: true,
          prop: 'partitionValue',
          label: '分区名称',
        },
        {
          show: true,
          prop: 'numRows',
          label: '记录数',
          formatter: function (row) {
            if (row.numRows == -1) {
              return '-'
            }
          },
        },
        {
          show: true,
          prop: 'physicalSize',
          label: '分区大小(KB)',
          minWidth: '105px',
          formatter: function (row) {
            if (row.physicalSize == -1) {
              return '-'
            }
          },
        },
        {
          show: true,
          prop: 'createTime',
          label: '分区创建时间',
          minWidth: '100px',
        },
        {
          show: true,
          prop: 'lastUpdateTime',
          label: '数据更新时间',
          minWidth: '100px',
        },
      ],
      partitionPager: {
        pageNo: 1,
        limit: 10,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
        pagerCount: 5,
      },
      queryName: '',
      ElIconSearch,
    }
  },
  props: ['dialogVisible', 'nodeData'],
  components: {
    baseTable: baseTable,
  },
  computed: {
    resourceType() {
      return this.nodeData.resourceType || ''
    },
  },
  watch: {
    dialogVisible: {
      handler(val) {
        this.isShow = val
        if (val) {
          this.detailView()
        }
      },
      immediate: true,
    },
  },
  created() {},
  methods: {
    // 数据详情查看
    detailView(row) {
      let _this = this,
        params = {
          resourceId: this.nodeData.resourceId,
          project: this.nodeData.project,
          tableNameEn: this.nodeData.tableName,
        }
      _this.detailLoading = true
      return new Promise((resolve, reject) => {
        getTableDetailInfo(params)
          .then((response) => {
            resolve(response)
            _this.detailLoading = false
            _this.detailInfo = response.data

            if (
              response.data.partitionFields &&
              response.data.partitionFields.length > 0
            ) {
              // 分区字段
              let partitionFields = response.data.partitionFields.map(
                (item) => {
                  return item.fieldName
                }
              )
              _this.detailInfo.partitionFields = partitionFields.join(',')
            }
            _this.structureData = response.data.fieldInfos
              ? response.data.fieldInfos
              : []
            _this.structureDataFiltered = _this.structureData
            _this.structurePager.total = response.data.fieldInfos
              ? response.data.fieldInfos.length
              : 0
            _this.structurePager.pageNo = 1
            if (
              response.data.fieldInfos &&
              response.data.fieldInfos.length > 0
            ) {
              let fieldNames = response.data.fieldInfos.map((item) => {
                return item.fieldName
              })
              for (let i = 0; i < fieldNames.length; i++) {
                let column = {
                  show: true,
                  prop: fieldNames[i],
                  label: fieldNames[i],
                }
                _this.sampleColumns.push(column)
              }
            }
            _this.sampleData = response.data.exampleData
              ? response.data.exampleData
              : []
            _this.samplePager.total = response.data.exampleData
              ? response.data.exampleData.length
              : 0
            _this.samplePager.pageNo = 1
            if (
              response.data.partitionInfos &&
              response.data.partitionInfos.length > 0
            ) {
              // 最新分区
              _this.detailInfo.lastPartition =
                response.data.partitionInfos[
                  response.data.partitionInfos.length - 1
                ].partitionValue
            }
            _this.partitionData = response.data.partitionInfos
              ? response.data.partitionInfos
              : []
            _this.partitionPager.total = response.data.partitionInfos
              ? response.data.partitionInfos.length
              : 0
            _this.partitionPager.pageNo = 1
          })
          .catch((error) => {
            _this.detailLoading = false
            reject(error)
          })
      })
    },
    // 搜索数据结构
    queryStructure() {
      if (this.queryName) {
        let temp = this.structureData.filter(
          (i) =>
            i.fieldName &&
            i.fieldName.toUpperCase().indexOf(this.queryName.toUpperCase()) !=
              -1
        )
        this.structureDataFiltered = temp
      } else {
        this.structureDataFiltered = JSON.parse(
          JSON.stringify(this.structureData)
        )
      }
      this.structurePager.pageNo = 1
      this.structurePager.total = this.structureDataFiltered.length
    },

    closeDialog() {
      this.isShow = false
      this.tabShow = 'info'
      this.structureData = []
      this.structureDataFiltered = []
      this.structurePager.total = 0
      this.sampleData = []
      this.samplePager.total = 0
      this.partitionData = []
      this.partitionPager.total = 0
      this.sampleColumns = []
      this.$emit('hideDialog')
    },
  },
}
</script>

<style lang="scss" scoped>
.dialog-content {
  width: 100%;
  padding: 10px 20px 0;
  height: calc(100% - 21px);
  overflow-y: auto;
  .tab-info {
    padding: 20px;
    height: 432px;
  }
  .el-row {
    margin: 12px 0px;
    span {
      display: table-cell;
    }
  }
  .info-label {
    width: 170px;
    text-align: right;
    font-weight: 700;
  }
  .el-table--border {
    border-bottom: 1px solid #dcdfe6;
  }
  .search-input-div {
    margin-bottom: 8px;
    .el-input {
      vertical-align: top;
    }
    :deep(.el-input input){
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
    }
    .iconBtn {
      width: 46px;
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
      padding: 5px 12px;
      :deep(.el-icon-search:before){
        font-size: 20px;
      }
    }
  }
}
:deep(.el-dialog__body){
  padding: 10px 20px;
}
:deep(.el-tabs__item){
  height: 32px;
  line-height: 32px;
}

.dialog-wrapper {
  height: 500px;
}
</style>

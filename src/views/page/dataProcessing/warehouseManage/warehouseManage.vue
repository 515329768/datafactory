<template>
  <div class="page-dealwrapper">
    <div class="page-title">
      <div>{{ this.$route.query.resourceChiName }}输出目标管理</div>
    </div>
    <div class="page-content" v-loading="loading">
      <div class="search-bar mb-m">
        <simple-search
          ref="simpleSearch"
          placehodlerContent="请输入表名关键字"
          @search="searchHandle"
        ></simple-search>
        <el-button type="primary" size="small" @click="savePlatformRelate"
          >保存</el-button
        >
      </div>
      <el-table
        class="table-lined"
        ref="multipleTable"
        border
        :data="tableData"
        tooltip-effect="light"
        v-loading="loading"
        style="width: 100%"
      >
        <el-table-column type="index" label="序号" align="center" width="50">
        </el-table-column>
        <el-table-column
          prop="platTypeName"
          show-overflow-tooltip
          label="平台类型"
          sortable
          :filters="typeList"
          :filter-method="filterMethod"
          align="left"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="datasourceName"
          show-overflow-tooltip
          label="数据源名称"
          align="left"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="userProjectName"
          label="用户空间"
          align="left"
          sortable
          :filters="projectList"
          :filter-method="filterMethod"
          show-overflow-tooltip
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="tableName"
          label="表名/主题名"
          align="left"
          show-overflow-tooltip
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="importFlag"
          label="输出入库"
          align="center"
          show-overflow-tooltip
          width="160px"
        >
          <template #default="scope">
            <el-checkbox
              v-model="scope.row.importFlag"
              :true-label="1"
              :false-label="0"
            ></el-checkbox>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="center">
          <template #default="scope">
            <el-link
              :type="scope.row.importFlag ? 'primary' : 'info'"
              :underline="false"
              :disabled="!scope.row.importFlag"
              @click="handleEdit(scope.row, 'field')"
              >字段信息</el-link
            >
            <el-link
              :type="!isTactics(scope.row) ? 'primary' : 'info'"
              :underline="false"
              :disabled="isTactics(scope.row)"
              @click="handleEdit(scope.row, 'tactics')"
              >入库策略</el-link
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

      <!-- 字段信息 -->
      <field-info
        :dialogVisible.sync="infoVisible"
        :rowData="rowData"
        :fieldData="fieldData"
      ></field-info>

      <!-- 入库策略 -->
      <warehouse-tactics
        :dialogVisible.sync="tacticsVisible"
        :rowData="rowData"
      ></warehouse-tactics>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import SimpleSearch from '@/components/commons/simplesearch'
import warehouseTactics from './warehouseTactics'
import fieldInfo from './fieldInfo'
import mixinPage from '../mixins/pagination.vue'
import { mixin } from '../mixins/pagination.js'
import {
  platformRelateList,
  platformFieldList,
  savePlatformRelate,
} from '@/api/dataProcessing/warehouseManage'
import isEqual from 'lodash/isEqual'

export default {
  components: {
    mixinPage,
    'simple-search': SimpleSearch,
    warehouseTactics,
    fieldInfo,
  },
  name: 'wareouseManage',
  mixins: [mixin],
  data() {
    return {
      loading: false,
      platformRelateData: [],
      tableData: [],
      typeList: [],
      projectList: [],
      infoVisible: false,
      tacticsVisible: false,
      rowData: {},
      fieldData: [], // 弹框内字段列表
      loadFlag: true, // 首次打开页面
      queryValue: {}, // 页面中携带的参数信息
    }
  },
  created() {
    this.platformRelateList()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      this.platformRelateList()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  mounted() {},
  methods: {
    getImageUrl,
    isTactics(val) {
      let arr = [5, 12, 4, 1, 15, 16] // 'huawei-hive', 'cdh-hive', 'hbase', 'odps', 'mq', 'redis'
      return (
        (val.platType && arr.indexOf(val.platType) == -1) || !val.importFlag
      )
    },

    // 搜索
    searchHandle(val) {
      if (!val) {
        this.tableData = this.platformRelateData
      } else {
        this.tableData = this.platformRelateData.filter((item) => {
          if (item.tableName && item.tableName.indexOf(val) > -1) {
            return item
          }
        })
      }
    },

    // 入库管理列表
    platformRelateList() {
      let params = {
        strDataEngName: this.$route.query.resourceName,
      }
      return new Promise((resolve, reject) => {
        platformRelateList(params)
          .then((res) => {
            this.platformRelateData = res.data || []
            this.tableData = this.platformRelateData
            // 筛选下拉数据
            this.typeList = []
            this.projectList = []
            let platTypeNameArr = this.platformRelateData.filter(
              (item, index, arr) => {
                return (
                  arr.findIndex((x) => x.platTypeName == item.platTypeName) ===
                  index
                )
              }
            )
            platTypeNameArr.forEach((item) => {
              this.typeList.push({
                text: item.platTypeName,
                value: item.platTypeName,
              })
            })
            let userProjectNameArr = this.platformRelateData.filter(
              (item, index, arr) => {
                return (
                  arr.findIndex(
                    (x) => x.userProjectName == item.userProjectName
                  ) === index
                )
              }
            )
            userProjectNameArr.forEach((item) => {
              this.projectList.push({
                text: item.userProjectName,
                value: item.userProjectName,
              })
            })
          })
          .catch((err) => {
            reject(err)
          })
      })
    },

    // 过滤
    filterMethod(value, row, column) {
      const property = column['property']
      return row[property] === value
    },

    handleEdit(row, val) {
      this.rowData = Object.assign({}, row)
      // 字段信息
      if (val == 'field') {
        let params = {
          pfrGuid: row.pfrGuid,
        }
        return new Promise((resolve, reject) => {
          platformFieldList(params)
            .then((res) => {
              this.fieldData = res.data || []
              this.infoVisible = true
            })
            .catch((err) => {
              reject(err)
            })
        })
      }
      // 入库策略
      else {
        this.tacticsVisible = true
      }
    },

    // 保存
    savePlatformRelate() {
      let params = {
        platformRelateVOS: this.platformRelateData,
        strDataEngName: this.$route.query.resourceName,
        oObjGuid: this.$route.query.oObjGuid,
      }
      return new Promise((resolve, reject) => {
        savePlatformRelate(params)
          .then(() => {
            this.$message.success('保存成功')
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
.search-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.page-content {
  padding: 15px 20px;
}
.el-table {
  .cell {
    .el-link {
      & + .el-link {
        margin-left: 15px;
      }
    }
  }
}
</style>

<template>
  <div class="page-dealwrapper">
    <div class="page-content" style="padding: 0px 20px 20px">
      <div class="extract-rules-gro">
        <div class="gro-wrapper">
          <el-row :gutter="12">
            <el-col :span="12" style="padding-top: 15px; padding-right: 30px">
              <div class="table-name">
                <el-input
                  type="text"
                  placeholder="请输入字段英文名/数据元搜索"
                  size="small"
                  style="width: 220px"
                  :suffix-icon="ElIconSearch"
                  v-model="sourceQuery"
                  @input.native="sourceHandle"
                  clearable
                ></el-input>
                <div class="title-na">源协议{{ queryValue.srcTableName }}</div>
              </div>
              <el-table
                class="table-lined"
                :data="sourceList"
                ref="sourceTable"
                border
                tooltip-effect="light"
                height="550"
                v-loading="srcLoad"
                @row-click="sourceRowClick"
                style="width: 100%"
              >
                <el-table-column width="40" align="center">
                  <template #default="scope">
                    <el-checkbox
                      :model-value="scope.row.id === sourceCheck.id"
                      @click.native.prevent
                    ></el-checkbox>
                  </template>
                </el-table-column>
                <el-table-column
                  prop="id"
                  label="字段序号"
                  width="80"
                  align="center"
                ></el-table-column>
                <el-table-column
                  prop="filedId"
                  min-width="120"
                  label="字段数据元"
                  show-overflow-tooltip
                ></el-table-column>
                <el-table-column
                  prop="fieldEngName"
                  min-width="120"
                  label="字段英文名"
                  show-overflow-tooltip
                ></el-table-column>
                <el-table-column
                  prop="fieldChnName"
                  min-width="120"
                  label="字段中文名"
                  show-overflow-tooltip
                ></el-table-column>
                <template #empty>
                  <el-empty
                    :image-size="200"
                    :image="getImageUrl('@/assets/image/nodata.png')"
                  ></el-empty>
                </template>
              </el-table>
            </el-col>
            <el-col :span="12" style="padding-top: 15px; padding-left: 30px">
              <div class="table-name">
                <el-input
                  type="text"
                  placeholder="请输入字段英文名/数据元搜索"
                  size="small"
                  style="width: 220px"
                  :suffix-icon="ElIconSearch"
                  v-model="resourceQuery"
                  @input.native="resourceHandle"
                  clearable
                ></el-input>
                <div class="title-na">
                  目标协议{{ queryValue.dstTableName }}
                </div>
              </div>

              <el-table
                class="table-lined"
                tooltip-effect="light"
                :data="resourceList"
                border
                style="width: 100%"
                height="550"
                v-loading="dstLoad"
                ref="resourceTable"
                @row-click="resourceRowClick"
              >
                <el-table-column width="40" align="center">
                  <template #default="scope">
                    <el-checkbox
                      :model-value="scope.row.id === resourceCheck.id"
                      @click.native.prevent
                    ></el-checkbox>
                  </template>
                </el-table-column>
                <el-table-column
                  prop="id"
                  label="字段序号"
                  width="80"
                  align="center"
                ></el-table-column>
                <el-table-column
                  prop="filedId"
                  min-width="120"
                  label="字段数据元"
                  show-overflow-tooltip
                ></el-table-column>
                <el-table-column
                  prop="fieldEngName"
                  min-width="120"
                  label="字段英文名"
                  show-overflow-tooltip
                ></el-table-column>
                <el-table-column
                  prop="fieldChnName"
                  min-width="120"
                  label="字段中文名"
                  show-overflow-tooltip
                ></el-table-column>
                <template #empty>
                  <el-empty
                    :image-size="200"
                    :image="getImageUrl('@/assets/image/nodata.png')"
                  ></el-empty>
                </template>
              </el-table>
            </el-col>
          </el-row>
        </div>

        <created-table
          :drGuid="this.$route.query.drGuid"
          :sourceCheck="sourceCheck"
          :resourceCheck="resourceCheck"
        ></created-table>
      </div>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import { debounce } from '../common/debounce'
import createdTable from './createdTable.vue'
import { getDstFieldList, getSrcFieldList } from '@/api/multiModal'

import isEqual from 'lodash/isEqual'

export default {
  data() {
    return {
      defaultSelectObj: {},
      dialogPrompVisible: false,
      dialogSuggestVisible: false,
      sourceQuery: '',
      resourceQuery: '',
      //源协议选中
      sourceSelection: [],
      //目标协议选中
      resourceSelection: [],
      //源协议字段
      sourceList: [],
      //目标协议字段
      resourceList: [],
      //模糊查存储数据
      queryResourceList: [],
      //模糊查存储数据
      querySourceList: [],
      importedList: [],
      creatMessage: {
        success: [],
        error: [],
        existed: [],
      },
      suggestMessage: {
        leftData: [],
        rightData: [],
      },
      loading: false,
      //源协议已选
      sourceSelectedList: [],
      //目标协议已选
      resourceSelectedList: [],
      dialogType: '',
      excelVisible: false,
      excelForm: {
        sheetNumber: 0,
        fileName: '',
        file: null,
      },
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {
        drGuid: '',
        srcSysId: '',
        srcTableId: '',
        dstTableId: '',
        dstTableName: '',
        srcTableName: '',
      },
      dstLoad: false,
      srcLoad: false,
      sourceCheck: {
        filedId: '',
      },
      resourceCheck: {
        filedId: '',
      },
      ElIconSearch,
    }
  },
  components: { createdTable },
  name: 'creatMap',
  watch: {
    sourceQuery(val) {
      if (val === '') {
        this.sourceList = this.querySourceList
      }
    },
    resourceQuery(val) {
      if (val === '') {
        this.resourceList = this.queryResourceList
      }
    },
  },
  created() {
    this.loadFlag = false
    this.initFn()
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.initFn()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    getImageUrl,
    getDstFieldListFn() {
      const { dstTableId } = this.queryValue
      this.dstLoad = true
      getDstFieldList({ tableId: dstTableId })
        .then((res) => {
          const arr = res.data || []

          this.resourceList = arr
          this.queryResourceList = arr
        })
        .catch()
        .finally(() => {
          this.dstLoad = false
        })
    },
    getSrcFieldListFn() {
      const { srcTableId, srcSysId } = this.queryValue
      this.srcLoad = true
      getSrcFieldList({ tableId: srcTableId, sysId: srcSysId })
        .then((res) => {
          const arr = res.data || []
          this.querySourceList = arr
          this.sourceList = arr
        })
        .catch()
        .finally(() => {
          this.srcLoad = false
        })
    },

    async initFn() {
      this.queryValue = Object.assign({}, this.$route.query)

      this.getSrcFieldListFn()
      this.getDstFieldListFn()
    },

    // input检索去抖
    sourceHandle: debounce(function () {
      this.querySourceList.forEach((item) => {
        item.checked = false
      })
      if (this.sourceQuery == '') {
        this.sourceList = this.$deepcopy(this.querySourceList)
        return
      }
      let arr = this.querySourceList.filter((item) => {
        return (
          item.fieldEngName
            .toLowerCase()
            .indexOf(this.sourceQuery.toLowerCase()) !== -1 ||
          item.filedId.toLowerCase().indexOf(this.sourceQuery.toLowerCase()) !==
            -1
        )
      })
      this.sourceList = arr
    }),
    resourceHandle: debounce(function () {
      console.log(this.resourceQuery)
      this.queryResourceList.forEach((item) => {
        item.checked = false
      })
      if (this.resourceQuery == '') {
        this.resourceList = this.$deepcopy(this.queryResourceList)
        return
      }

      let arr = this.queryResourceList.filter((item) => {
        return (
          item.fieldEngName
            .toLowerCase()
            .indexOf(this.resourceQuery.toLowerCase()) !== -1 ||
          item.filedId
            .toLowerCase()
            .indexOf(this.resourceQuery.toLowerCase()) !== -1
        )
      })
      this.resourceList = arr
    }),
    // 源协议表格点击一整行
    sourceRowClick(row) {
      this.sourceCheck = row
      this.$refs.sourceTable.setCurrentRow(row)
    },
    // 目标协议表格点击一整行
    resourceRowClick(row) {
      this.resourceCheck = row
      this.$refs.resourceTable.setCurrentRow(row)
    },
  },
}
</script>

<style lang="scss" scoped>
.extract-rules-gro {
  .gro-title,
  .gro-btn {
    text-align: center;
    padding: 20px 0;
    font-size: 14px;
  }
}
.table-name {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  .title-na {
    font-size: 14px;
    color: #303133;
    font-weight: bold;
  }
}

.rule-upload {
  display: flex;
  justify-content: flex-start;
  :deep(.el-input--small .el-input__inner){
    border-radius: 4px 0 0 4px;
  }
  :deep(.el-button--small){
    width: 100px;
    border-radius: 0 3px 3px 0;
  }
  :deep(.el-upload--text){
    border: none;
    display: inline-block;
    width: auto;
    height: auto;
    border-radius: 0;
  }
}
</style>

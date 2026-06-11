<template>
  <div class="created-table">
    <div style="padding: 15px 0; text-align: right">
      <el-button
        @click="saveMapFn"
        :disabled="disabledSave"
        type="primary"
        size="small"
        >保存</el-button
      >
    </div>

    <el-table
      tooltip-effect="light"
      :data="tableData"
      border
      class="table-lined"
      style="width: 100%"
      max-height="500"
      header-cell-class-name="headerRowClassName"
    >
      <el-table-column
        prop="srcFieldNum"
        sortable
        label="源字段序号"
        width="120"
      ></el-table-column>
      <el-table-column
        prop="srcFieldId"
        label="源字段数据元"
        min-width="160"
        show-overflow-tooltip
      ></el-table-column>
      <el-table-column
        prop="srcFieldEngName"
        label="源字段英文名"
        width="160"
        show-overflow-tooltip
      ></el-table-column>
      <el-table-column
        prop="srcFieldChnName"
        label="源字段中文名"
        width="160"
        show-overflow-tooltip
      ></el-table-column>
      <el-table-column
        prop="dstFieldNum"
        sortable
        label="目标字段序号"
        width="130"
      ></el-table-column>
      <el-table-column
        prop="dstFieldId"
        label="目标字段数据元"
        min-width="160"
        show-overflow-tooltip
      ></el-table-column>
      <el-table-column
        prop="dstFieldEngName"
        label="目标字段英文名"
        min-width="160"
        show-overflow-tooltip
      ></el-table-column>
      <el-table-column
        prop="dstFieldChnName"
        label="目标字段中文名"
        min-width="160"
        show-overflow-tooltip
      ></el-table-column>

      <el-table-column prop="constValue" label="固定值" width="140">
        <template #default="scope">
          <el-select
            allow-create
            v-model="scope.row.constValueType"
            placeholder="请输入"
            size="mini"
            :ref="'fixSelect' + scope.$index"
            @change="blurHandle(scope, 'fixSelect', 'constValueType')"
            @visible-change="
              (isShow) => visibleChange(scope, 'fixSelect', isShow)
            "
            v-if="scope.row.fixSelect"
            :key="'fixSelect' + scope.$index"
            filterable
            default-first-option
            clearable
            @clear="blurHandle(scope, 'fixSelect', 'constValueType')"
          >
            <el-option
              v-for="item in selectionOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>

          <div
            class="spanClick"
            :title="scope.row.constValue"
            @click.stop="spanClick(scope, 'fixSelect', 'constValueType')"
            v-else
          >
            {{ scope.row.constValue || '点击输入' }}
          </div>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="220">
        <template #default="scope">
          <div class="cus-coml">
            <span @click="deleteSingle(scope.row)" class="cus-icon delete">
              <i></i>删除
            </span>
          </div>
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
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  saveFieldRelate,
  getListFieldRelate,
  deleteFieldRelate,
  getConstList,
} from '@/api/multiModal'

export default {
  name: 'createdTable',
  props: ['drGuid', 'resourceCheck', 'sourceCheck'],
  data() {
    return {
      value: '',
      rules: {},
      tableData: [],
      odVal: '',
      selectionOptions: [],
      querySrcFieldKey: '',
      queryDstFieldKey: '',
    }
  },
  computed: {
    checkedObj() {
      return {
        resourceId: this.resourceCheck.filedId || '',
        sourceId: this.sourceCheck.filedId || '',
      }
    },
    disabledSave() {
      const sourceId = this.sourceCheck.filedId
      const reId = this.resourceCheck.filedId
      return !sourceId || !reId
    },
  },

  watch: {
    $route: {
      handler(val) {
        const drGuid = val.query ? val.query.drGuid : ''
        if (drGuid) {
          this.drGuid = drGuid
          this.getMapLists()
        }
      },
      deep: true,
      immediate: true,
    },
  },
  created() {
    this.getDefaultOrFixedValueEnumFn()
  },
  mounted() {},
  methods: {
    getImageUrl,
    getDefaultOrFixedValueEnumFn() {
      return new Promise((resolve) => {
        getConstList()
          .then((res) => {
            let arr = res.data || []

            this.defaultSelectList = arr.map((item) => {
              return {
                label: item.value2,
                value: item.id,
              }
            })
            resolve()
          })
          .catch(() => {
            resolve()
          })
      })
    },

    /**
     * @description 获取映射关系列表数据
     */
    getMapLists() {
      const params = {
        querySrcFieldKey: '',
        queryDstFieldKey: '',
        sortField: -1,
        sortOrder: null,
        pageNum: 1,
        pageSize: 999999,
        drGuid: this.drGuid,
      }
      this.loading = true
      getListFieldRelate(params)
        .then((res) => {
          const { list } = res.data || {}

          let arr = list || []

          this.tableData = arr.map((item) => {
            return {
              ...item,
              constValueType:
                item.constValueType === 0
                  ? item.constValue
                  : item.constValueType,
            }
          })
        })
        .catch(() => {})
        .finally(() => {
          this.loading = false
        })
    },
    visibleChange(scope, type, isShow) {
      if (!isShow) {
        scope.row[type] = false
      }
    },
    spanClick(scope, type, field) {
      scope.row[type] = true
      this.tableData.splice(scope.$index, 1, scope.row)
      this.$nextTick(() => {
        const refName = type + '' + scope.$index
        this.$refs[refName] && this.$refs[refName].focus()
        this.odVal = scope.row[field]
      })

      // 找一下是固定列表里面的 还是新增的
      const sItem = this.defaultSelectList.find(
        (item) => item.value === scope.row[field]
      )

      const arr = sItem
        ? this.defaultSelectList
        : [
            ...this.defaultSelectList,
            {
              label: scope.row[field],
              value: scope.row[field], // 是自己 不是哦
            },
          ]

      // 此处是为了回填 能显示出来 前端自己拼接一个假的列表
      this.selectionOptions = arr.filter((item) => item.label)
    },

    blurHandle(scope, type, val) {
      scope.row[type] = false
      this.tableData.splice(scope.$index, 1, scope.row)

      if (!scope.row[val] && !this.odVal) return

      if (this.odVal === scope.row[val]) {
        return
      }
      const constType = scope.row.constValueType

      const constValueItem = this.defaultSelectList.find(
        (item) => item.value === constType
      )

      scope.row.constValue = constValueItem ? constValueItem.label : constType

      this.$confirm('是否保存修改的字段?', '提示', {
        confirmButtonText: '保存',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        showCancelButton: true,
      })
        .then(() => {
          let obj = {
            constValue: constValueItem ? constValueItem.label : constType,
            constValueType: constValueItem ? constValueItem.value : 0,
            guid: scope.row.guid,
            dstFieldId: scope.row.dstFieldId,
            srcFieldId: scope.row.srcFieldId,
          }

          this.saveFieldVal(obj)
        })
        .catch(() => {
          scope.row[val] = this.odVal || ''
          this.odVal = ''
        })
    },
    // 保存缺省值、固定值字段
    saveFieldVal(val) {
      let params = {
        drGuid: this.drGuid,
        ...val,
      }
      saveFieldRelate(params)
        .then(() => {
          this.$message({
            type: 'success',
            message: '保存成功!',
          })
          this.getMapLists()
        })
        .catch((err) => {})
    },
    // 删除单条
    deleteSingle(row) {
      this.$confirm('是否继续删除操作?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'error',
      })
        .then(() => {
          this.deleteExtractField(row)
        })
        .catch(() => {})
    },
    deleteExtractField(row) {
      deleteFieldRelate({
        ids: [row.guid],
        drGuid: row.drGuid,
      }).then((res) => {
        this.$message.success('删除成功')
        this.getMapLists()
      })
    },

    // 保存字段映射
    saveMapFn() {
      const params = {
        drGuid: this.drGuid,
        dstFieldId: this.resourceCheck.filedId,
        srcFieldId: this.sourceCheck.filedId,
        guid: '',
      }
      saveFieldRelate(params)
        .then(() => {
          this.$message({
            type: 'success',
            message: '保存成功!',
          })
          this.getMapLists()
        })
        .catch((err) => {})
    },
  },
}
</script>

<style lang="scss" scoped>
.created-table {
  .adjust {
    span {
      display: inline-block;
      width: 16px;
      height: 16px;
      cursor: pointer;
      background-repeat: no-repeat;
      background-size: cover;
    }
    .up {
      background-image: url('@/assets/image/dataProcessing/up.png');
      margin-right: 5px;
    }
    .down {
      background-image: url('@/assets/image/dataProcessing/down.png');
    }
  }
  .cus-coml {
    font-size: 12px;
    width: 200px;
    display: flex;
    justify-content: flex-start;
    flex-wrap: wrap;
    span {
      display: flex;
      justify-content: flex-start;
      line-height: 20px;
      cursor: pointer;
      min-width: 80px;
      color: #909399;
      // border: 1px solid red;
      i {
        display: inline-block;
        width: 16px;
        height: 16px;
        background-repeat: no-repeat;
        background-size: cover;
        margin-right: 3px;
      }
      &:hover {
        color: #409eff;
      }
    }
    span:first-child {
      margin-bottom: 8px;
    }
    .delete {
      i {
        background-image: url('@/assets/image/dataProcessing/delelte.png');
      }
      &:hover i {
        background-image: url('@/assets/image/dataProcessing/delelteactive.png');
      }
    }
    .filter {
      i {
        background-image: url('@/assets/image/dataProcessing/filter.png');
      }
      &:hover i {
        background-image: url('@/assets/image/dataProcessing/filteractive.png');
      }
    }
    .adapt {
      i {
        background-image: url('@/assets/image/dataProcessing/shipei.png');
      }
      &:hover i {
        background-image: url('@/assets/image/dataProcessing/shipeiactive.png');
      }
    }
    .reg {
      i {
        background-image: url('@/assets/image/dataProcessing/reg.png');
      }

      &:hover i {
        background-image: url('@/assets/image/dataProcessing/regactive.png');
      }
    }
  }
}
.spanClick {
  width: 100%;
  min-height: 26px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
:deep(.el-table__body-wrapper::-webkit-scrollbar){
  width: 8px;
  height: 10px;
}
</style>

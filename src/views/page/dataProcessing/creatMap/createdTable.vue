<template>
  <div class="created-table">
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
        prop="iofId"
        sortable
        label="源字段序号"
        width="120"
      ></el-table-column>
      <el-table-column
        prop="inputInternCode"
        label="源字段数据元"
        min-width="160"
        show-overflow-tooltip
      ></el-table-column>
      <el-table-column
        prop="iofEngName"
        label="源字段英文名"
        width="160"
        show-overflow-tooltip
      ></el-table-column>
      <el-table-column
        prop="iofChiName"
        label="源字段中文名"
        width="160"
        show-overflow-tooltip
      ></el-table-column>
      <el-table-column
        prop="oofId"
        sortable
        label="目标字段序号"
        width="130"
      ></el-table-column>
      <el-table-column
        prop="outputInternCode"
        label="目标字段数据元"
        min-width="160"
        show-overflow-tooltip
      ></el-table-column>
      <el-table-column
        min-width="160"
        prop="oofDbName"
        label="目标字段英文名"
      ></el-table-column>
      <el-table-column
        prop="oofChiName"
        label="目标字段中文名"
        min-width="160"
        show-overflow-tooltip
      ></el-table-column>
      <el-table-column prop="defaultVal" label="缺省值" width="140">
        <template #default="scope">
          <div>
            <el-select
              v-model="scope.row.defaultVal"
              placeholder="请输入"
              size="mini"
              :ref="'defaultSelect' + scope.$index"
              @change="blurHandle(scope, 'defaultSelect', 'defaultVal')"
              @visible-change="
                (isShow) => visibleChange(scope, 'defaultSelect', isShow)
              "
              @clear="blurHandle(scope, 'defaultSelect', 'defaultVal')"
              :key="'defaultSelect' + scope.$index"
              v-if="scope.row.defaultSelect"
              filterable
              allow-create
              default-first-option
              clearable
            >
              <el-option
                v-for="item in defaultSelectList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
            <div
              class="spanClick"
              @click.stop="spanClick(scope, 'defaultSelect', 'defaultVal')"
              v-else
              :title="scope.row.defaultValTxt"
            >
              {{ scope.row.defaultValTxt || '点击输入' }}
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="fixVal" label="固定值" width="140">
        <template #default="scope">
          <el-select
            v-model="scope.row.fixVal"
            placeholder="请输入"
            size="mini"
            :ref="'fixSelect' + scope.$index"
            @change="blurHandle(scope, 'fixSelect', 'fixVal')"
            @visible-change="
              (isShow) => visibleChange(scope, 'fixSelect', isShow)
            "
            v-if="scope.row.fixSelect"
            :key="'fixSelect' + scope.$index"
            filterable
            allow-create
            default-first-option
            clearable
            @clear="blurHandle(scope, 'fixSelect', 'fixVal')"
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
            :title="scope.row.fixValTxt"
            @click.stop="spanClick(scope, 'fixSelect', 'fixVal')"
            v-else
          >
            {{ scope.row.fixValTxt || '点击输入' }}
          </div>
        </template>
      </el-table-column>
      <el-table-column label="优先级">
        <template #default="scope">
          <div class="adjust">
            <span class="up" @click="adjustUp(scope.row, 1)"></span>
            <span class="down" @click="adjustUp(scope.row, 0)"></span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="220">
        <template #default="scope">
          <div class="cus-coml">
            <span @click="deleteSingle(scope.row)" class="cus-icon delete">
              <i></i>删除
            </span>
            <span
              @click="openDialog('dialogFilterVisible', scope.row)"
              class="cus-icon filter"
            >
              <i></i>筛选规则
            </span>
            <span
              @click="openDialog('dialogRulesVisible', scope.row)"
              class="cus-icon adapt"
            >
              <i></i>适配规则
            </span>
            <span
              @click="openDialog('dialogRegVisible', scope.row)"
              class="cus-icon reg"
            >
              <i></i>正则表达式修正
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

    <reg-dialog
      :dialogVisible="dialogRegVisible"
      :dialogObj="dialogObj"
      @hideDialog="hideDialog"
    ></reg-dialog>
    <rules-dialog
      :dialogVisible="dialogRulesVisible"
      :dialogObj="dialogObj"
      @hideDialog="hideDialog"
    ></rules-dialog>
    <filter-dialog
      :dialogVisible="dialogFilterVisible"
      :dialogObj="dialogObj"
      @hideDialog="hideDialog"
      :sourceList="sourceList"
    ></filter-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import regDialog from './regDialog.vue'
import rulesDialog from './rulesDialog.vue'
import filterDialog from './filterDialog.vue'
import deepcopy from 'deepcopy/dist/deepcopy.min.js' // 深拷贝工具
import {
  adjustPriorityApi,
  saveFieldValApi,
  deleteExtractFieldApi,
} from '@/api/dataProcessing/creatMap'

export default {
  components: { regDialog, rulesDialog, filterDialog },
  name: 'createdTable',
  props: ['mapId', 'ruleId', 'importedList', 'sourceList', 'defaultSelectObj'],
  data() {
    return {
      dialogRegVisible: false,
      dialogRulesVisible: false,
      dialogFilterVisible: false,
      dialogObj: {},
      value: '',
      mapForm: {},
      rules: {},
      tableData: [],
      dialogFormVisible: false,
      form: {
        name: '',
        region: '',
      },
      odVal: '',
      selectionOptions: [],
    }
  },
  watch: {
    importedList: {
      handler(val) {
        const arr = Array.isArray(val)
          ? val.map((item) => {
              item['defaultSelect'] = false
              item['fixSelect'] = false
              return item
            })
          : []
        this.tableData = deepcopy(arr)
      },
      deep: true,
      immediate: true,
    },
  },
  computed: {
    defaultSelectList() {
      let arr = []

      Object.keys(this.defaultSelectObj).forEach((key) => {
        arr.push({
          label: this.defaultSelectObj[key],
          value: key,
        })
      })

      return arr
    },
  },
  created() {},
  mounted() {},
  methods: {
    getImageUrl,
    visibleChange(scope, type, isShow) {
      if (!isShow) {
        scope.row[type] = false
      }
    },
    // 优先级上调下调按钮
    adjustUp(scope, type) {
      let params = {
        iorGuid: this.mapId,
        groupId: this.ruleId,
        iofrGuid: scope.iofrGuid,
        type: type,
      }
      adjustPriorityApi(params)
        .then(() => {
          this.$message({
            type: 'success',
            message: '优先级调整成功!',
          })
          this.$emit('updateImportList')
        })
        .catch((err) => {})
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

      // 此处是为了回填 能显示出来 前端自己拼接一个假的列表
      this.selectionOptions = sItem
        ? this.defaultSelectList
        : [
            ...this.defaultSelectList,
            {
              label: scope.row[field],
              value: scope.row[field],
            },
          ]
    },

    blurHandle(scope, type, val) {
      scope.row[type] = false
      this.tableData.splice(scope.$index, 1, scope.row)

      if (!scope.row[val] && !this.odVal) return

      if (this.odVal === scope.row[val]) {
        return
      }

      this.$confirm('是否保存修改的字段?', '提示', {
        confirmButtonText: '保存',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        showCancelButton: true,
      })
        .then(() => {
          this.saveFieldVal(
            scope.row.iofrGuid,
            scope.row.defaultVal,
            scope.row.fixVal
          )
        })
        .catch(() => {
          scope.row[val] = this.odVal || ''
          this.odVal = ''
        })
    },
    // 保存缺省值、固定值字段
    saveFieldVal(id, def, fix) {
      let params = {
        iorGuid: this.mapId,
        iofrGuid: id,
        defaultVal: def ? def : '',
        fixVal: fix ? fix : '',

        defaultValTxt: this.defaultSelectObj[def] || def,
        fixValTxt: this.defaultSelectObj[fix] || fix,
      }
      saveFieldValApi(params)
        .then(() => {
          this.$message({
            type: 'success',
            message: '保存成功!',
          })
          this.$emit('updateImportList')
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
    deleteExtractField(scope) {
      let params = {
        iorGuid: this.mapId,
        iofrGuid: scope.iofrGuid,
        groupId: this.ruleId,
      }
      deleteExtractFieldApi(params)
        .then(() => {
          this.$message({
            type: 'success',
            message: '删除成功!',
          })
          this.$emit('updateImportList')
        })
        .catch((err) => {})
    },
    hideDialog(val) {
      this.dialogRegVisible = val
      this.dialogRulesVisible = val
      this.dialogFilterVisible = val
    },
    openDialog(name, scope) {
      this.dialogObj = {
        iorGuid: this.mapId,
        iofrGuid: scope.iofrGuid,
        groupId: this.ruleId,
        scope: scope,
      }

      this[name] = !this[name]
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

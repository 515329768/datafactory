<template>
  <div class="page-dealwrapper">
    <div class="page-title">
      <div>提取规则导入</div>
    </div>
    <div class="page-content" style="padding: 20px">
      <el-form :model="form">
        <el-form-item label="需要导入的提取规则组：" label-width="170px">
          <el-select v-model="ruleId" placeholder="请选择" size="mini">
            <el-option
              v-for="item in this.$route.query &&
              this.$route.query.ruleNameList &&
              JSON.parse(this.$route.query.ruleNameList)"
              :key="item.ruleId"
              :label="item.ruleName"
              :value="item.ruleId"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <el-table
        :data="tableData"
        max-height="250"
        class="table-lined"
        header-cell-class-name="headerRowClassName"
        @selection-change="handleSelectionChange"
      >
        <el-table-column
          type="selection"
          width="50"
          fixed="left"
        ></el-table-column>
        <el-table-column
          prop="inputInternCode"
          width="300"
          label="源协议字段数据元内部标识符"
          min-width="240"
        ></el-table-column>
        <el-table-column
          prop="sourceFieldEnglish"
          label="源协议字段英文名"
          min-width="160"
        ></el-table-column>
        <el-table-column
          prop="sourceField"
          label="源协议字段中文名"
          min-width="160"
        ></el-table-column>
        <el-table-column
          prop="outputInternCode"
          width="300"
          label="目标协议字段数据元内部标识符"
          min-width="240"
        ></el-table-column>
        <el-table-column
          prop="resourceFieldEnglish"
          label="目标协议字段英文名"
          min-width="160"
        ></el-table-column>
        <el-table-column
          prop="resourceField"
          label="目标协议字段中文名"
          min-width="160"
        ></el-table-column>
        <el-table-column
          prop="defaultValTxt"
          min-width="120px"
          label="缺省值"
        ></el-table-column>
        <el-table-column
          prop="fixValTxt"
          min-width="120px"
          label="固定值"
        ></el-table-column>
        <el-table-column
          prop="handleRule"
          min-width="120px"
          label="处理规则"
        ></el-table-column>
      </el-table>
      <div style="text-align: right; padding: 20px">
        <span class="custom-btn" @click="confirmImport">确认导入</span>
      </div>
    </div>
  </div>
</template>

<script>
import { getRuleListApi } from '@/api/dataProcessing/creatNewRule'
import { getDefaultOrFixedValueEnum } from '@/api/dataProcessing/creatMap'

export default {
  name: 'creatNewRule',
  data() {
    return {
      value: '',
      mapForm: {},
      rules: {},
      tableGroData: [],
      tableData: [],
      dialogFormVisible: false,
      form: {
        name: '',
        region: '',
      },
      ruleId: '',
      mapId: '',
      multipleSelection: [], //checkbox选中的
      defaultObj: {},
    }
  },
  watch: {
    ruleId() {
      this.initFn()
    },
  },

  mounted() {},
  methods: {
    async initFn() {
      await getDefaultOrFixedValueEnumFn()
      this.getRuleList()
    },
    getDefaultOrFixedValueEnumFn() {
      return new Promise((resolve) => {
        getDefaultOrFixedValueEnum()
          .then((res) => {
            let brr = res.data || []
            let obj = {}
            brr.forEach((item) => {
              obj[item.value] = item.value2
            })
            this.defaultObj = obj
            resolve()
          })
          .catch(() => {
            resolve()
          })
      })
    },

    // 查询提取规则列表
    getRuleList() {
      let params = {
        mapId: this.mapId,
      }
      getRuleListApi(params)
        .then((res) => {
          const arr = res.data || []
          const brr = arr.map((item) => {
            return {
              ...item,
              defaultValTxt:
                this.defaultObj[item.defaultVal] || item.defaultVal,
              fixValTxt: this.defaultObj[item.fixVal] || item.fixVal,
            }
          })
          this.tableData = brr
        })
        .catch((err) => {})
    },
    // 点击checkbox事件
    handleSelectionChange(row) {
      console.log(row)
      this.multipleSelection = row
    },
    // 点击确认导入按钮
    confirmImport() {
      let fieldIds = this.multipleSelection
        .map((item) => {
          return item.fieldId
        })
        .join()
      let params = {
        mapId: this.$route.query.mapId,
        ruleId: this.ruleId,
        fieldIds: fieldIds,
      }
      console.log(params)
    },
    goBack() {},
  },
}
</script>

<style lang="scss" scoped></style>

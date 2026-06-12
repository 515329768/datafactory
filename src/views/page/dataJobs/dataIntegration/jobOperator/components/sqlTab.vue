<template>
  <div>
    <div
      class="selectText"
      v-if="
        (inputSourceValue && inputSourceValue.tableNameEN) || columnname.length
      "
    >
      <div>SELECT</div>
      <div>
        {{ (columnname.join(',') && columnname.join(',').toLowerCase()) || '' }}
      </div>
      <div>
        FROM
        {{
          (inputSourceValue &&
            inputSourceValue.tableNameEN &&
            inputSourceValue.tableNameEN.value &&
            inputSourceValue.tableNameEN.value.toLowerCase()) ||
          ''
        }}
      </div>
    </div>
    <monaco
      ref="monaco"
      :opts="option"
      style="height: 220px; margin: 10px 0"
    ></monaco>
    <el-button
      size="mini"
      type="primary"
      @click="operatorTestSqlFun"
      :loading="sqlLoading"
      class="mb-m"
      >SQL校验</el-button
    >
    <div v-if="isSuccess === 1" style="margin-bottom: 15px">
      <el-table
        ref="multipleTable"
        :data="exampleTableData"
        style="width: 100%"
        size="mini"
        border
        height="370px"
        class="elTable"
        header-cell-class-name="header-cell"
        cell-class-name="cellClassName"
      >
        <el-table-column
          v-for="(item, index) in tableHead"
          :key="index"
          :prop="item"
          :label="item"
          min-width="120"
          show-overflow-tooltip
        ></el-table-column>
      </el-table>
    </div>
    <div v-if="isSuccess === 0" style="margin-bottom: 15px">
      <el-input
        type="textarea"
        :autosize="{ minRows: 2 }"
        :readonly="true"
        v-model="textarea"
      >
      </el-input>
    </div>
  </div>
</template>

<script>
import monaco from './monaco-editor.vue'
import { operatorTestSql } from '@/api/dataIntegration/jobCanvas'
export default {
  props: {
    opts: {
      type: null
    },
    inputSource: {
      type: null
    },
    columnname: {
      type: null
    }
  },
  components: {
    monaco,
  },
  data() {
    return {
      isSuccess: 2,
      sqlLoading: false,
      exampleTableData: [],
      tableHead: [],
      textarea: '失败原因： ......',
    }
  },
  computed: {
    option() {
      return this.opts
    },
    inputSourceValue() {
      return this.inputSource
    },
  },
  created() {},
  methods: {
    // sql校验
    operatorTestSqlFun() {
      this.sqlLoading = true
      this.isSuccess = 2
      let text = this.$refs.monaco.getValue()
      let tableNameEN =
        (this.inputSourceValue &&
          this.inputSourceValue.tableNameEN &&
          this.inputSourceValue.tableNameEN.value) ||
        ''
      let sql = `select ${this.columnname.join(
        ','
      )} from ${tableNameEN} ${text}`
      let params = {
        dataResourceId:
          (this.inputSourceValue.dataResource &&
            this.inputSourceValue.dataResource.value) ||
          '',
        sql: sql,
      }
      console.log(sql)
      return new Promise((resolve, reject) => {
        operatorTestSql(params)
          .then((res) => {
            // if (res.code === 200) {
            this.isSuccess = 1
            this.exampleTableData = res.data || []
            this.tableHead = Object.keys(this.exampleTableData[0] || {})
            // } else {
            //   this.isSuccess = 0;
            //    this.textarea =  res.message || "";
            // }

            this.sqlLoading = false
            resolve(res)
          })
          .catch((error) => {
            reject(error)
            this.sqlLoading = false
            this.isSuccess = 2
          })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.selectText {
  color: #333;
  font-size: 14px;
  div {
    word-wrap: break-word;
  }
}
</style>

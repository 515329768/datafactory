<template>
  <div>
    <el-container style="padding: 10px">
      <el-form
        :model="ruleData"
        ref="fromRef"
        style="width: 100%; padding-top: 10px"
      >
        <el-form-item label="逻辑关系：">
          <el-radio-group v-model="ruleData.relation" @change="relationChange">
            <el-radio label="or">或</el-radio>
            <el-radio label="and">且</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-table
          class="my-table formTable"
          :data="ruleData.fieldFilters"
          border
          size="mini"
          style="
            background-color: white;
            height: calc(100%);
            width: 100%;
            margin-top: 15px;
          "
        >
          <el-table-column
            prop="code"
            label="过滤条件"
            min-width="110"
            :render-header="addRedStar"
          >
            <template slot-scope="scope">
              <el-form-item
                :prop="`fieldFilters.${scope.$index}.code`"
                :rules="[
                  { required: true, message: '请选择', trigger: 'change' },
                ]"
                :inline-message="true"
              >
                <el-select
                  v-model="scope.row.code"
                  size="mini"
                  placeholder="请选择"
                  style="width: 100%"
                >
                  <el-option
                    v-for="item in codeList"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </el-form-item>
            </template>
          </el-table-column>
          <el-table-column
            prop="value"
            label="过滤值"
            min-width="110"
            :render-header="addRedStar"
          >
            <template slot-scope="scope">
              <el-form-item
                :prop="`fieldFilters.${scope.$index}.value`"
                :rules="[
                  { required: true, message: '请选择', trigger: 'change' },
                ]"
                :inline-message="true"
              >
                <el-input
                  v-model.trim="scope.row.value"
                  placeholder="请输入"
                  size="mini"
                ></el-input>
              </el-form-item>
            </template>
          </el-table-column>
          <el-table-column prop="relation" label="逻辑关系" width="80">
            <template slot-scope="scope">
              <span>{{ scope.row.relation == 'or' ? '或' : '且' }}</span>
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center" width="90">
            <template slot-scope="scope">
              <div class="ml-s">
                <img
                  @click="handleFilterDelete(scope.row, scope.$index)"
                  src="@/assets/image/jobCanvas/-.png"
                  alt=""
                  title="删除"
                />
                <img
                  class="ml-s"
                  @click="handleFilterAdd"
                  src="@/assets/image/jobCanvas/+.png"
                  alt=""
                  title="添加"
                />
              </div>
            </template>
          </el-table-column>
          <template slot="empty">
            <div>暂无数据</div>
            <el-button type="primary" size="mini" @click="handleFilterAdd"
              >新增</el-button
            >
          </template>
        </el-table>
      </el-form>
    </el-container>
  </div>
</template>

<script>
export default {
  name: 'filterRule',
  props: {
    ruleData: {
      type: Object,
      defalut: () => ({}),
    },
  },
  mounted() {
    this.ensureProperties()
  },
  data() {
    return {
      codeList: [
        {
          label: '等于',
          value: 'eq',
        },
        {
          label: '大于',
          value: 'gt',
        },
        {
          label: '小于',
          value: 'lt',
        },
        {
          label: '包含',
          value: 'include',
        },
        {
          label: '以…开头',
          value: 'startWith',
        },
        {
          label: '以…结尾',
          value: 'endWith',
        },
      ],
    }
  },
  methods: {
    ensureProperties() {
      const properties = {
        relation: '',
        fieldFilters: [],
      }
      Object.entries(properties).forEach(([key, defaultValue]) => {
        if (!(key in this.ruleData)) {
          this.$set(this.ruleData, key, defaultValue)
        }
      })
    },
    handleFilterAdd() {
      this.ruleData.fieldFilters.push({
        code: '',
        value: '',
        relation: this.ruleData.relation,
      })
    },
    relationChange(val) {
      this.ruleData.fieldFilters.forEach((item) => (item.relation = val))
    },
    handleFilterDelete(row, index) {
      this.ruleData.fieldFilters.splice(index, 1)
    },
    addRedStar(h, { column }) {
      return [
        h('span', { style: 'color: red' }, '* '),
        h('span', '' + column.label),
      ]
    },
    validate() {
      return new Promise((resolve, reject) => {
        this.$refs.fromRef.validate((valid) => {
          valid ? resolve() : reject(new Error('表单校验失败'))
        })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
@import '../../styles/index.scss';
.el-table.formTable.el-table--mini .cell {
  .el-form-item.el-form-item--mini {
    margin-top: 0px !important;
    margin-bottom: 0px !important;
  }
}
</style>

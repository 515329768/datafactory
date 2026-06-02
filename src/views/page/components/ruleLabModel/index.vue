<template>
  <div class="ruleLab">
    <el-form :model="form" ref="ruleLabForm" size="small" :rules="formRules">
      <el-form-item
        label="规则名"
        :label-width="formLabelWidth"
        prop="regularName"
      >
        <el-input
          v-model="form.regularName"
          placeholder="请输入内容"
          style="width: 510px"
        ></el-input>
      </el-form-item>
      <el-form-item
        label="元素名称"
        :label-width="formLabelWidth"
        prop="fieldNameZH"
        :rules="formRules.fieldNameZH"
      >
        <el-select
          v-model="form.fieldNameZH"
          filterable
          remote
          reserve-keyword
          placeholder="请输入元素名称"
          :remote-method="remoteMethodZH"
          :loading="loading1"
          style="width: 510px"
        >
          <el-option
            v-for="item in fieldNameZHList"
            :key="item.$index"
            :label="item.fieldNameZH"
            :value="item.fieldNameZH"
          >
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item
        label="元素代码"
        :label-width="formLabelWidth"
        prop="fieldID"
        :rules="formRules.fieldID"
      >
        <el-select
          v-model="form.fieldID"
          filterable
          remote
          reserve-keyword
          placeholder="请输入元素代码"
          :remote-method="remoteMethodID"
          :loading="loading2"
          style="width: 510px"
        >
          <el-option
            v-for="item in fieldNameIDList"
            :key="item.$index"
            :label="item.fieldID"
            :value="item.fieldID"
          >
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item
        label="备注"
        :label-width="formLabelWidth"
        prop="memo"
        :rules="formRules.memo"
      >
        <el-input
          v-model="form.memo"
          placeholder="请输入内容"
          style="width: 510px"
        ></el-input>
      </el-form-item>
      <el-table
        border
        stripe
        :data="form.assessData"
        tooltip-effect="light"
        size="small"
        style="width: 100%"
      >
        <el-table-column
          prop="assessName"
          label="评估要求"
          align="center"
          width="100px"
        >
        </el-table-column>
        <el-table-column prop="rule" label="检测规则" align="center">
          <template slot-scope="scope">
            <el-form-item
              :prop="'assessData.' + scope.$index + '.rule'"
              :rules="formRules.rule"
            >
              <el-input
                class="noborder-area"
                type="textarea"
                :autosize="{ minRows: 2, maxRows: 3 }"
                placeholder="请填写检测规则"
                v-model="scope.row.rule"
              >
              </el-input>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column prop="memo" label="描述" align="center">
          <template slot-scope="scope">
            <el-form-item
              :prop="'assessData.' + scope.$index + '.memo'"
              :rules="formRules.rulememo"
            >
              <el-input
                class="noborder-area"
                type="textarea"
                :autosize="{ minRows: 2, maxRows: 3 }"
                placeholder="请填写规则描述"
                v-model="scope.row.memo"
              >
              </el-input>
            </el-form-item>
          </template>
        </el-table-column>
      </el-table>
    </el-form>
  </div>
</template>

<script>
export default {
  name: 'ruleLabModel',
  props: {
    form: {
      type: Object,
      default: {},
    },
  },
  data() {
    return {
      formLabelWidth: '80px',
      textarea: '',
      assessData: [
        {
          assessName: '格式有效性',
          rule: this.form.formatValidity,
          describe: '',
        },
        {
          assessName: '值域有效性',
          rule: this.form.rangeValidity,
          describe: '',
        },
        {
          assessName: '逻辑有效性',
          rule: this.form.logicValidity,
          describe: '',
        },
      ],
      formRules: {
        regularName: [
          { required: true, message: '请输入规则名', trigger: 'blur' },
        ],
        fieldNameZH: [
          { required: true, message: '请选择元素名称', trigger: 'change' },
        ],
        fieldID: [
          { required: true, message: '请选择元素代码', trigger: 'change' },
        ],
        memo: [{ required: false, message: '', trigger: 'blur' }],
        rule: [{ required: true, message: '请输入检测规则', trigger: 'blur' }],
        rulememo: [{ required: false, message: '', trigger: 'blur' }],
      },
    }
  },
  methods: {},
}
</script>

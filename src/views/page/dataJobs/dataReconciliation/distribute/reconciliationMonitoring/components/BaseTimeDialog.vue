<template>
  <el-dialog
    class="base-time-dialog"
    title="基线设置"
    v-model="dialogVisible"
    width="400px"
    @closed="toggleDialog(false)"
  >
    <template #title><div>
      <span>{{ !multiple ? '基线设置' : '批量设置' }}</span>
    </div></template>
    <div class="dialog-content">
      <div class="dialog-content-inner">
        <div class="form-inner" v-if="!multiple">
          <span class="form-inner-label">数据表名：</span>
          {{ form.dataNameEn }}
        </div>
        <div class="form-inner mt-15">
          <span class="form-inner-label">更新类型：</span>
          <el-radio-group v-model="form.baseType" @change="baseTypeChange">
            <el-radio label="DAY">日更</el-radio>
            <el-radio label="WEEK">周更</el-radio>
            <el-radio label="MONTH">月更</el-radio>
          </el-radio-group>
        </div>

        <div class="form-inner mt-15">
          <span class="form-inner-label">基线时间：</span>
          <div class="zhou">
            <el-select
              class="baseTypeClass"
              v-model="form.baseDate"
              placeholder="请选择"
              v-if="form.baseType === 'WEEK'"
              size="small"
            >
              <el-option
                v-for="item in weekOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>

            <div v-if="form.baseType === 'MONTH'" class="baseTypeClass">
              第
              <el-input-number
                size="small"
                style="width: 100px"
                :min="1"
                :max="31"
                v-model="form.baseDate"
              ></el-input-number
              >天
            </div>

            <el-time-picker
              v-if="showTime"
              v-model="form.baseTime"
              :clearable="false"
              class="form-time"
              value-format="HH:mm:ss"
              size="small"
              placeholder="请选择时间"
              clearable
            ></el-time-picker>
          </div>
        </div>

        <div class="form-inner mt-15">
          <span class="form-inner-label">是否启用：</span>
          <el-switch
            v-model="form.baseTimeEnable"
            :active-value="1"
            :inactive-value="0"
            @change="changeBaseTimeEnable"
          ></el-switch>
        </div>

        <div class="form-inner mt-15">
          <span class="form-inner-label">数据说明：</span>
          <el-input
            v-model="form.explain"
            type="textarea"
            maxlength="1000,"
            :rows="5"
            placeholder="请输入内容"
          >
          </el-input>
        </div>
      </div>
    </div>
    <template #footer><div class="dialog-footer">
      <el-button @click="toggleDialog(false)" size="small">取 消</el-button>
      <el-button
        class="el-button-submit"
        type="primary"
        @click="handleSubmit"
        size="small"
        >确 定</el-button
      >
    </div></template>
  </el-dialog>
</template>

<script>
// 周更日期 1-7
export default {
  name: 'BaseTimeDialog',
  components: {},
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    currentRows: {
      type: Array,
      default: () => [],
    },
    multiple: {
      type: Boolean,
      default: false,
    },
  },
  watch: {
    visible(val) {
      if (val) {
        this.dialogVisible = true
        this.setDefaultBaseTimeData()
      }
    },
  },
  computed: {
    showTime() {
      const isDay = this.form.baseType === 'DAY'
      const weekShow = this.form.baseType === 'WEEK' && this.form.baseDate
      const monthShow = this.form.baseType === 'MONTH' && this.form.baseDate

      return isDay || weekShow || monthShow
    },
  },
  data() {
    return {
      weekOptions: [
        {
          label: '星期一',
          value: 1,
        },
        {
          label: '星期二',
          value: 2,
        },
        {
          label: '星期三',
          value: 3,
        },
        {
          label: '星期四',
          value: 4,
        },
        {
          label: '星期五',
          value: 5,
        },
        {
          label: '星期六',
          value: 6,
        },
        {
          label: '星期日',
          value: 7,
        },
      ],
      dialogVisible: false,
      form: {
        jobId: '',
        dataNameEn: '',
        baseTime: '',
        baseTimeEnable: 0,
        baseType: '',
        baseDate: null,
        explain: '',
      },
    }
  },
  methods: {
    baseTypeChange() {
      this.form.baseDate = null
    },
    /**
     * @description 显示隐藏弹窗
     * @param {Boolean} flag true false
     */
    toggleDialog(flag) {
      this.dialogVisible = flag
      this.$emit('update:visible', false)
    },
    /**
     * @description 基线状态改变
     * @param {Boolean} val true false
     */
    changeBaseTimeEnable(val) {
      if (!val) {
        //this.form.baseTime = null;
        this.form.baseTimeEnable = 0
      }
    },
    /**
     * @description 设置基线数据
     */
    getParams() {
      const params = {
        baseTimes: [],
      }
      if (!this.multiple) {
        params.baseTimes = [this.form]
      } else {
        const baseTimes = []
        const { baseTime, baseTimeEnable, baseType, baseDate, explain } =
          this.form
        this.currentRows.forEach((item) => {
          baseTimes.push({
            jobId: item.jobId,
            dataNameEn: item.dataNameEn,
            baseTime,
            baseTimeEnable,
            baseType: baseType,
            baseDate: baseDate === baseDate ? baseDate : '',
            explain: explain,
          })
        })
        params.baseTimes = baseTimes
      }
      return params
    },
    /**
     * @description 删除基线时间
     */
    removeBaseTime() {
      this.$confirm(`基线时间将清空，是否继续本操作？`, '温馨提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.form.baseTime = null
          this.form.baseTimeEnable = 0
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消',
          })
        })
    },
    /**
     * @description 清空数据
     */
    clearData() {
      this.form.jobId = ''
      this.form.dataNameEn = ''
      this.form.baseTime = ''
      this.form.baseTimeEnable = 0
      this.form.baseDate = null
      this.form.baseType = ''
      this.form.explain = ''
    },
    /**
     * @description 初始化表单数据
     */
    setDefaultBaseTimeData() {
      const currentRows = this.currentRows || []
      // 批量设置直接置空表单
      if (this.multiple || !currentRows.length) {
        this.clearData()
      } else {
        const row = currentRows[0]
        this.form.jobId = row.jobId
        this.form.dataNameEn = row.dataNameEn
        this.form.baseTime = row.baseTime
        this.form.baseDate = row.baseDate ? Number(row.baseDate) : null
        this.form.baseType = row.baseType
        this.form.baseTimeEnable = row.baseTimeEnable || 0
        this.form.explain = row.explain
      }
    },
    /**
     * @description 提交表单
     */
    handleSubmit() {
      if (this.form.baseTimeEnable === 1 && !this.form.baseType) {
        return this.$message.error('请选择更新类型！')
      }

      if (
        this.form.baseTimeEnable === 1 &&
        this.form.baseType !== 'DAY' &&
        !this.form.baseDate
      ) {
        return this.$message.error('请选择基线时间！')
      }

      const params = this.getParams()

      this.$emit('submit', params)
      this.toggleDialog(false)
    },
  },
}
</script>

<style lang="scss" scoped>
.base-time-dialog {
  display: flex;
  flex-direction: column;
  .dialog-content {
    display: flex;
    justify-content: center;
    .form-inner {
      width: 360px;
      display: flex;
      align-items: center;
      &.mt-15 {
        margin-top: 15px;
      }
      .form-time {
        width: 150px;
      }
      .el-icon-delete {
        font-size: 16px;
        cursor: pointer;
        margin-left: 6px;
        color: #aaa;
      }
    }
  }
  .dialog-footer {
    text-align: center;
    .el-button-submit {
      margin-left: 50px;
    }
  }
}

.baseTypeClass {
  margin-right: 10px;
  width: 140px;
  display: inline-block;
}
.zhou {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.form-inner {
  display: flex;
  flex: 1;
  width: 100%;
}
.form-inner-label {
  width: 80px;
  display: flex;
  flex: 0 0 80px;
}
</style>

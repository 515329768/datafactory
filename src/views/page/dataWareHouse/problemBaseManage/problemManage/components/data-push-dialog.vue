<template>
  <base-dialog
    title="问题数据推送配置"
    width="600px"
    top="50px"
    :visible="visible"
    @close="handleClose"
    @submit="handleSubmit"
    :hide-foot="false"
    :loading="loading"
  >
    <div class="dialog-detail">
      <SubTitle
        class="mb-20"
        title="问题数据推送规则"
        pyTitle="WENTISHUJUTUISONGGUIZE"
      />

      <el-checkbox
        class="mb-10"
        size="small"
        v-model="form.pushSwitch"
        :true-label="1"
        :false-label="0"
        >启用问题数据推送服务</el-checkbox
      >

      <el-form
        ref="form"
        size="small"
        label-suffix="："
        label-width="130px"
        :model="form"
        :rules="rules"
        :disabled="form.pushSwitch === 0"
      >
        <el-form-item label="推送条件" prop="pushIntval">
          <div class="form-flex">
            <span class="mr-8">每隔</span>
            <el-input
              :disabled="form.pushSwitch === 0"
              size="small"
              type="number"
              class="mr-8"
              :min="1"
              v-model="form.pushIntval"
              style="width: 100px"
            ></el-input>

            <el-select
              :disabled="form.pushSwitch === 0"
              v-model="form.pushIntvalUnit"
              placeholder="请选择"
              class="mr-8 w-100"
            >
              <el-option :value="0" label="小时"></el-option>
              <el-option :value="1" label="天"></el-option>
            </el-select>
            <span>推送一次</span>
          </div>
        </el-form-item>

        <el-form-item label="推送位置类型" prop="pushPosType">
          <el-select
            v-model="form.pushPosType"
            :disabled="form.pushSwitch === 0"
            placeholder="请选择"
            class="mr-8 w-100"
          >
            <el-option :value="0" label="kafka"></el-option>
            <el-option :value="1" label="ftp"></el-option>
          </el-select>
        </el-form-item>

        <el-form-item
          label="推送去向"
          prop="pushDst"
          :disabled="form.pushSwitch === 0"
        >
          <div class="form-flex">
            <el-radio v-model="form.pushDst" :label="0"
              >技侦数据上报场景</el-radio
            >

            <el-popover
              placement="bottom"
              title="技侦数据上报场景"
              width="200"
              trigger="hover"
              :content="content"
              popper-class="problem-popover"
            >
              <i
                class="iconfont icon-question-circle-fill cursor-pointer"
                slot="reference"
              ></i>
            </el-popover>
          </div>
        </el-form-item>
      </el-form>
    </div>
  </base-dialog>
</template>

<script>
import { BaseDialog } from '@/components/BaseDialog'
import { SubTitle } from '@/components/SubTitle'
import commonMessage from '@/mixins/common-message'
import { backDataPushCfg, saveDataPushCfg } from '@/api/dataProblem'

export default {
  name: 'ConfimSetting',
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
  },
  components: {
    SubTitle,
    BaseDialog,
  },
  mixins: [commonMessage],
  computed: {},
  watch: {
    visible(val) {
      // 清空
      this.clearFn()

      if (val) this.initData()
    },
  },
  data() {
    return {
      dialogVisible: false,
      loading: false,
      saveLoad: false,
      content: `根据技侦数据上报场景，问题数据通过异常告警消息的方式通知到全国消息队列的各地topic里。
      通知格式参照异常告警服务规范。各地topic名称规范为 "区划编码__ZF_BATCH_CB_ERRORINFO"。`,
      form: {
        pushDst: null, // 推送去向(0-jz数据上报场景)
        pushIntval: null,
        pushIntvalUnit: null, // 推送条件单位(0-小时，1-天)
        pushPosType: null, // 推送位置类型(0-kafka, 1-ftp)
        pushSwitch: 0, //是否启用问题数据推送服务
      },
      rules: {
        pushIntval: [
          { required: true, message: '请输入推送条件', trigger: 'input' },
        ],
        pushPosType: [
          {
            required: true,
            type: 'number',
            message: '请选择推送位置类型',
            trigger: 'change',
          },
        ],
        pushDst: [
          {
            required: true,
            type: 'number',
            validator: (rule, value, callback) =>
              this.validatePushDst(rule, value, callback),
            trigger: 'change',
          },
        ],
      },
    }
  },
  methods: {
    validatePushDst(rule, value, callback) {
      if (value !== 0) {
        callback(new Error('请先选择推送去向'))
      } else {
        callback()
      }
    },
    clearFn() {
      this.form = {
        pushDst: null, // 推送去向(0-jz数据上报场景)
        pushIntval: '',
        pushIntvalUnit: null, // 推送条件单位(0-小时，1-天)
        pushPosType: null, // 推送位置类型(0-kafka, 1-ftp)
        pushSwitch: 0, //是否启用问题数据推送服务
      }
      this.$refs.form && this.$refs.form.resetFields()
    },
    initData() {
      this.loading = true
      backDataPushCfg({})
        .then((res) => {
          const {
            pushDst,
            pushIntval,
            pushIntvalUnit,
            pushPosType,
            pushSwitch,
          } = res.data || {
            pushDst: null, // 推送去向(0-jz数据上报场景)
            pushIntval: '',
            pushIntvalUnit: null, // 推送条件单位(0-小时，1-天)
            pushPosType: null, // 推送位置类型(0-kafka, 1-ftp)
            pushSwitch: 0, //是否启用问题数据推送服务
          }

          this.form = {
            pushDst, // 推送去向(0-jz数据上报场景)
            pushIntval: pushIntval + '',
            pushIntvalUnit, // 推送条件单位(0-小时，1-天)
            pushPosType, // 推送位置类型(0-kafka, 1-ftp)
            pushSwitch, //是否启用问题数据推送服务
          }
        })
        .catch()
        .finally(() => {
          this.loading = false
        })
    },
    handleClose() {
      this.$emit('close')
    },
    sureFn() {
      const {
        pushDst, // 推送去向(0-jz数据上报场景)
        pushIntval,
        pushIntvalUnit, // 推送条件单位(0-小时，1-天)
        pushPosType, // 推送位置类型(0-kafka, 1-ftp)
        pushSwitch, //是否启用问题数据推送服务
      } = this.form

      if (typeof pushIntvalUnit !== 'number') {
        this.$message.info('请选择推送条件单位!')
        return
      }

      if (this.form.pushIntval < 1) {
        this.$message.info('推送条件间隔必须大于或等于1!')
        return
      }

      this.saveLoad = true
      saveDataPushCfg({
        pushDst,
        pushIntval: pushIntval ? Number(pushIntval) : 0,
        pushIntvalUnit,
        pushPosType,
        pushSwitch,
      })
        .then((res) => {
          this.$message.success('保存成功!')
          this.$emit('close')
        })
        .catch()
        .finally(() => {
          this.saveLoad = false
        })
    },
    handleSubmit() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          this.sureFn()
        } else {
          return false
        }
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.dialog-detail {
  padding-top: 10px;
}

.form-flex {
  display: flex;
  flex-direction: row;
  align-items: center;
  height: 32px;
}
.mr-8 {
  margin-right: 8px;
}
.w-100 {
  width: 100px;
}
.mb-10 {
  margin-bottom: 10px;
}
.mb-20 {
  margin-bottom: 20px;
}
.cursor-pointer {
  cursor: pointer;
}
</style>

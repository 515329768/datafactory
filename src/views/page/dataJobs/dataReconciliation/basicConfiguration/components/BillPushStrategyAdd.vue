<template>
  <df-base-dialog
    :title="dialogConfig.title"
    :width="dialogConfig.width"
    :visible="visible"
    @close="handleClose"
    @submit="handleSubmit"
  >
    <div class="dialog-add-form">
      <el-form
        ref="form"
        size="small"
        label-suffix="："
        label-width="100px"
        :model="form"
        :rules="rules"
      >
        <el-form-item label="推送类型" prop="resType">
          <el-select
            v-model="form.resType"
            placeholder="请选择"
            @change="changeResType"
          >
            <el-option value="ftp" label="ftp"></el-option>
            <el-option value="kafka" label="kafka"></el-option>
          </el-select>
        </el-form-item>
        <!-- PROVIDER_STREAM(提供方流水)/PROVIDER(提供方)/ACCEPTOR_STREAM(接收方流水)/ACCEPTOR(接收方账单)/ACCEPTOR_RESULT(接收方结果账单) -->
        <el-form-item label="账单类型" prop="billType">
          <el-select v-model="form.billType" placeholder="请选择">
            <el-option label="数据提供方账单" value="PROVIDER"></el-option>
            <el-option
              label="数据提供方账单（流水）"
              value="PROVIDER_STREAM"
            ></el-option>
            <el-option label="数据接入方账单" value="ACCEPTOR"></el-option>
            <el-option
              label="数据接入方账单（流水）"
              value="ACCEPTOR_STREAM"
            ></el-option>
            <el-option
              label="数据接入方账单（结果）"
              value="ACCEPTOR_RESULT"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="推送去向">
          <el-input
            v-model="form.memo"
            class="w-599"
            placeholder="请输入推送去向"
          ></el-input>
        </el-form-item>
        <el-form-item label="启用状态" prop="status">
          <el-radio-group v-model="form.status" placeholder="请选择启用状态">
            <el-radio label="enable">启用</el-radio>
            <el-radio label="disable">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-row>
          <el-col :span="12">
            <el-form-item label="数据中心" prop="resCenterId">
              <el-select
                v-model="form.resCenterId"
                placeholder="请选择数据中心"
                @change="changeResCenterId"
              >
                <el-option
                  :key="item.centerId + index"
                  :value="item.centerId"
                  :label="item.centerName"
                  v-for="(item, index) in resCenterOptions"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="数据仓库" prop="resId">
              <el-select
                v-model="form.resId"
                remote
                filterable
                placeholder="请选择数据仓库"
                :remote-method="resIdRemoteMethod"
                :loading="resIdLoading"
                :disabled="!form.resCenterId"
                @change="changResId"
              >
                <el-option
                  :key="item.resId + index"
                  :value="item.resId"
                  :label="item.resName"
                  v-for="(item, index) in resIdOptions"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="账单位置" prop="location">
          <el-select
            remote
            filterable
            multiple
            v-model="form.location"
            class="w-599"
            :remote-method="locationRemoteMethod"
            :loading="locationLoading"
            :disabled="!form.resId"
            placeholder="请选择账单位置"
          >
            <el-option
              :key="item.value + index"
              :value="item.value"
              :label="item.label"
              v-for="(item, index) in schemaOptions"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-form>
    </div>
  </df-base-dialog>
</template>

<script>
import { enablePolicy, deleteFn } from '@/api/dataJob/dataReconciliation'
import { DfBaseDialog } from '@/components/df-base-dialog'
import commonMessage from '@/mixins/common-message'
import {
  getSchema,
  getDataCenter,
  getRes,
} from '@/api/dataJob/dataReconciliation'

export default {
  name: 'BillCollectionStrategyAdd',
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    dialogConfig: {
      type: Object,
      default: () => ({}),
    },
    selectionData: {
      type: Array,
      default: () => [],
    },
  },
  components: {
    DfBaseDialog,
  },
  mixins: [commonMessage],
  computed: {},
  watch: {
    visible(val) {
      if (val) {
        this._getDataCenter()
      }
    },
  },
  data() {
    return {
      dialogVisible: false,
      form: {
        resType: 'kafka',
        billType: 'PROVIDER',
        memo: '',
        status: 'enable',
        resCenterId: '',
        resId: '',
        location: [],
      },
      resCenterOptions: [],
      resIdOptions: [],
      schemaOptions: [],
      rules: {
        resType: [
          {
            required: true,
            message: '请选择推送类型',
            trigger: 'blur',
          },
        ],
        billType: [
          {
            required: true,
            message: '请选择账单类型',
            trigger: 'blur',
          },
        ],
        status: [
          {
            required: true,
            message: '请选择启用状态',
            trigger: 'blur',
          },
        ],
        resCenterId: [
          {
            required: true,
            message: '请输入账单流水合并策略',
            trigger: 'blur',
          },
        ],
        resId: [
          {
            required: true,
            message: '请选择数据仓库',
            trigger: 'blur',
          },
        ],
        location: [
          {
            required: true,
            message: '请选择账单位置',
            trigger: 'blur',
          },
        ],
      },
      resIdLoading: false,
      locationLoading: false,
    }
  },
  methods: {
    handleClose() {
      this.$emit('close')
    },
    changeResType(val) {
      this.form.resCenter = ''
      this.form.resCenterId = ''
      this.form.resId = ''
      this.form.resName = ''
      this.form.location = []
      this._getDataCenter(val)
    },
    changResId(val) {
      this.form.location = []
      const item = this.resIdOptions.find((item) => item.resId === val)
      if (item) {
        this.form.resName = item.resName
      }
      this._getSchema(val)
    },
    resIdRemoteMethod(query) {
      this._getRes(query)
    },
    changeResCenterId(val) {
      const item = this.resCenterOptions.find((item) => item.centerId === val)
      if (item) {
        this.form.resCenter = item.centerName
      }
      this.form.resId = ''
      this.form.resName = ''
      this.form.location = []
      this._getRes('')
    },
    locationRemoteMethod(query) {
      this._getSchema(this.form.resId, query)
    },
    handleSubmit() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          this.form.location = this.form.location.join(',')
          this.$emit('updateValue', this.form, 'add')
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    /**
     * @description 获取数据中心
     * @param {String} resType 采集类型
     */
    async _getDataCenter(resType) {
      try {
        const params = {
          resType: resType || 'kafka',
        }
        const res = await getDataCenter(params)
        this.resCenterOptions = res.data || []
      } catch (error) {}
    },
    /**
     * @description 数据仓库
     * @param {String} searchVal
     */
    async _getRes(searchVal) {
      try {
        const params = {
          searchVal: searchVal || '',
          resCenterId: this.form.resCenterId,
          resType: this.form.resType,
        }
        this.resIdLoading = true
        const res = await getRes(params)
        this.resIdOptions = res.data || []
      } catch (error) {}
      this.resIdLoading = false
    },
    async _getSchema(resId, searchVal) {
      try {
        const params = {
          searchVal: searchVal || '',
          resId: resId || this.form.resId,
        }
        this.locationLoading = true
        const res = await getSchema(params)
        const data = res.data || []
        const arr = []
        data.forEach((item) => {
          arr.push({
            label: item,
            value: item,
          })
        })
        this.schemaOptions = arr
      } catch (error) {}
      this.locationLoading = false
    },
  },
}
</script>

<style lang="scss" scoped>
.w-599 {
  width: 599px;
}
</style>

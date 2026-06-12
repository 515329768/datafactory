<template>
  <div class="read-policy">
    <el-form
      :model="ruleParameter"
      ref="policyForm"
      :rules="writeRule"
      size="small"
      label-width="180px"
    >
      <div class="header-title">输出策略</div>
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="文件类型：" prop="outputType">
            <el-select
              v-model="ruleParameter.outputType"
              style="width: 100%"
              @change="outputTypeChange($event)"
            >
              <el-option
                v-for="item in outputTypeOption"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            label="压缩文件命名规则："
            prop="compress"
            v-if="ruleParameter.outputType === 'compress'"
            required
          >
            <el-input
              v-model="ruleParameter.compress.tempName"
              disabled
              style="width: calc(100% - 30px); margin-right: 12px"
            ></el-input>
            <!-- <el-button plain size="small" @click="showCompressDialog">设置</el-button> -->
            <el-icon class="setting"><el-icon-s-tools /></el-icon>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="文本后缀：" prop="suffix">
            <el-select
              v-model="ruleParameter.suffix"
              placeholder="请选择"
              style="width: 100%"
              filterable
            >
              <el-option label="txt" value="txt"></el-option>
              <el-option label="bcp" value="bcp"></el-option>
              <el-option label="csv" value="csv"></el-option>
              <el-option label="nb" value="nb"></el-option>
              <el-option label="pol" value="pol"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            label="文本命名规则："
            prop="fileNameTemplate"
            v-if="ruleParameter.suffix != 'nb'"
            required
          >
            <el-input
              v-model="ruleParameter.fileNameTemplate"
              disabled
              style="width: calc(100% - 30px); margin-right: 12px"
            ></el-input>
            <!-- <el-button plain size="small" @click="setFileName">设置</el-button> -->
            <el-icon class="setting"><el-icon-s-tools /></el-icon>
          </el-form-item>
          <el-form-item
            label="文本命名规则："
            prop="fileNameInfo"
            v-if="ruleParameter.suffix == 'nb'"
            required
          >
            <el-input
              v-model="ruleParameter.fileNameInfo"
              clearable
              placeholder="请输入"
            ></el-input>
            <el-popover placement="right" trigger="hover" width="400">
              <span
                >命名规则：固定值@固定值@今日日期@文件命名@今日日期@文件命名_日期_绝对秒值_序号_固定值.固定值.固定值.固定值.nb<br />
                例：import@data@20230531@YSK_KX_HLWSJ_GJCJCJGB@20230531@YSK_KX_HLWSJ_GJCJCJGB_20230531_1678909049_1_001.001.001.001.nb
              </span>
              <el-icon class="question-pos"><el-icon-question /></el-icon>
            </el-popover>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="编码格式：" prop="encoding">
            <el-select
              v-model="ruleParameter.encoding"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option label="UTF-8" value="UTF-8"></el-option>
              <el-option label="GBK" value="GBK"></el-option>
              <el-option label="GBK2312" value="GBK2312"></el-option>
              <el-option label="GB18030" value="GB18030"></el-option>
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="字段分隔符：" prop="fieldDelimiterSelect">
            <el-select
              v-model="fieldDelimiterSelect"
              @change="fieldDelimiterChange"
              placeholder="请选择"
              style="width: 80px; margin-right: 10px"
            >
              <el-option label="tab符" value="tab符"></el-option>
              <el-option label="逗号" value="逗号"></el-option>
              <el-option label="空格" value="空格"></el-option>
              <el-option label="其他" value="其他"></el-option>
            </el-select>
            <el-input
              v-model="ruleParameter.fieldDelimiter"
              :disabled="fieldDelimiterSelect != '其他'"
              placeholder="请输入"
              style="width: calc(100% - 90px)"
            ></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="批量输出规模：" prop="batchSize">
            <el-input-number
              v-model="ruleParameter.batchSize"
              controls-position="right"
              :min="0"
              :precision="0"
              style="width: 100%"
            ></el-input-number>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="输出字段名称：" prop="outputHeader">
            <el-radio v-model="ruleParameter.outputHeader" label="true"
              >是</el-radio
            >
            <el-radio v-model="ruleParameter.outputHeader" label="false"
              >否</el-radio
            >
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            label="是否先写到本地："
            prop="writeMode"
            v-if="isZipFile()"
          >
            <el-radio-group
              v-model="ruleParameter.writeMode"
              disabled
              style="margin-right: 10px"
            >
              <el-radio label="local2Ftp">是</el-radio>
              <el-radio label="streamWrite">否</el-radio>
            </el-radio-group>
            <el-popover placement="right" trigger="hover">
              <span>程序执行节点部署路径对应的tmp文件夹。</span>
              <el-icon><el-icon-question /></el-icon>
            </el-popover>
          </el-form-item>

          <el-form-item label="是否先写到本地：" prop="writeMode" v-else>
            <el-radio-group
              v-model="ruleParameter.writeMode"
              :disabled="writeModelDisabled"
              style="margin-right: 10px"
            >
              <el-radio label="local2Ftp">是</el-radio>
              <el-radio label="streamWrite">否</el-radio>
            </el-radio-group>

            <el-popover placement="right" trigger="hover">
              <span>程序执行节点部署路径对应的tmp文件夹。</span>
              <el-icon><el-icon-question /></el-icon>
            </el-popover>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <!-- 命名规则设置 -->
    <el-dialog
      title="压缩文件命名规则"
      v-model="compressDialogVisible"
      width="550px"
      :close-on-click-modal="false"
    >
      <el-form
        :model="compressForm"
        ref="compressForm"
        size="small"
        :rules="compressRule"
        label-width="140px"
      >
        <el-form-item label="格式的版本号：" prop="version" required>
          <el-input
            v-model="compressForm.version"
            controls-position="right"
            disabled
          ></el-input>
        </el-form-item>
        <el-form-item label="数据资源标识符：" prop="dataResourceId">
          <el-input
            v-model="compressForm.dataResourceId"
            controls-position="right"
          ></el-input>
        </el-form-item>
        <el-form-item label="数据发送地区编号：" prop="sendAreaCode">
          <el-input
            v-model="compressForm.sendAreaCode"
            controls-position="right"
          ></el-input>
        </el-form-item>
        <el-form-item label="数据接收地区编号：" prop="receiveAreaCode">
          <el-input
            v-model="compressForm.receiveAreaCode"
            controls-position="right"
          ></el-input>
        </el-form-item>
        <el-form-item label="数据发送单位名称：" prop="sendUnitName">
          <el-input
            v-model="compressForm.sendUnitName"
            controls-position="right"
          ></el-input>
        </el-form-item>
        <el-form-item label="数据发送单位标识：" prop="sendUnitCode">
          <el-input
            v-model="compressForm.sendUnitCode"
            controls-position="right"
          ></el-input>
        </el-form-item>
        <el-form-item label="数据接收单位标识：" prop="receiveUnitCode">
          <el-input
            v-model="compressForm.receiveUnitCode"
            controls-position="right"
          ></el-input>
        </el-form-item>
        <el-form-item label="自定义业务标识：" prop="businessTag">
          <el-input
            v-model="compressForm.businessTag"
            controls-position="right"
          ></el-input>
        </el-form-item>

        <el-form-item label="索引文件字段名：" prop="fieldNameType">
          <el-select
            v-model="compressForm.fieldNameType"
            controls-position="right"
          >
            <el-option
              :label="item.label"
              :value="item.value"
              v-for="item in fieldNameTypeOption"
              :key="item.value"
            ></el-option>
          </el-select>
        </el-form-item>

        <H6><br />文件名命名的表示格式：</H6>
        <br />&nbsp;&nbsp;&nbsp;数据发送方标识_数据接收方标识_绝对秒数时间_序列号_自定义业务标识.zip
        <H6><br />样例：</H6>
        <br />&nbsp;&nbsp;&nbsp;010000170000_010000210000_1547086210_00001_CAR.zip
      </el-form>
      <template #footer><span class="dialog-footer">
        <el-button @click="compressConfigCancle">取 消</el-button>
        <el-button type="primary" @click="compressConfigConfirm()"
          >确 定</el-button
        >
      </span></template>
    </el-dialog>

    <!-- 文本命名规则设置 -->
    <el-dialog
      title="文本文件命名规则"
      v-model="fileNameVisible"
      width="550px"
      :close-on-click-modal="false"
    >
      <el-form :model="fileNameConsistent" ref="fileNameForm" size="small">
        <el-row>
          <el-form-item
            prop="sourceSysNo"
            :rules="[
              {
                required: this.fileNameChecked.sourceSysNo,
                message: '请输入',
                trigger: 'blur',
              },
            ]"
          >
            <el-col :span="8">
              <el-checkbox
                v-model="fileNameChecked.sourceSysNo"
                @change="handleChecked($event, 'sourceSysNo')"
                >数据来源系统编码</el-checkbox
              >
            </el-col>
            <el-col :span="16">
              <el-input
                v-model="fileNameConsistent.sourceSysNo"
                clearable
                placeholder="例：938、114"
                style="width: 300px"
              ></el-input>
              <!-- maxlength="50" -->
            </el-col>
          </el-form-item>
          <el-form-item
            prop="sourceCode"
            :rules="[
              {
                required: this.fileNameChecked.sourceCode,
                message: '请输入',
                trigger: 'blur',
              },
            ]"
          >
            <el-col :span="8">
              <el-checkbox
                v-model="fileNameChecked.sourceCode"
                @change="handleChecked($event, 'sourceCode')"
                >数据产生源标识</el-checkbox
              >
            </el-col>
            <el-col :span="16">
              <el-input
                v-model="fileNameConsistent.sourceCode"
                clearable
                placeholder="例：6位机构代码"
                style="width: 300px"
              ></el-input>

              <!-- maxlength="20" -->
            </el-col>
          </el-form-item>
          <el-form-item
            prop="fileTime"
            :rules="[
              {
                required: this.fileNameChecked.fileTime,
                message: '请选择',
                trigger: 'change',
              },
            ]"
          >
            <el-col :span="8">
              <el-checkbox
                v-model="fileNameChecked.fileTime"
                disabled
                @change="handleChecked($event, 'fileTime')"
                >文件生成时间</el-checkbox
              >
            </el-col>
            <el-col :span="16">
              <shpt-select
                v-model="fileNameConsistent.fileTime"
                placeholder="请选择"
                style="width: 300px"
              >
                <shpt-option label="绝对秒值" value="timeStamp"></shpt-option>
                <shpt-option
                  label="yyyyMMddHHmmss"
                  value="yyyyMMddHHmmss"
                ></shpt-option>
                <shpt-option label="yyyyMMdd" value="yyyyMMdd"></shpt-option>
              </shpt-select>
            </el-col>
          </el-form-item>
          <el-form-item prop="incSeq">
            <el-checkbox v-model="fileNameChecked.incSeq" disabled
              >自增序号</el-checkbox
            >
          </el-form-item>
          <el-form-item
            prop="sourceProtocol"
            :rules="[
              {
                required: this.fileNameChecked.sourceProtocol,
                message: '请输入',
                trigger: 'blur',
              },
            ]"
          >
            <el-col :span="8">
              <el-checkbox
                v-model="fileNameChecked.sourceProtocol"
                @change="handleChecked($event, 'sourceProtocol')"
                >来源数据集编码</el-checkbox
              >
            </el-col>
            <el-col :span="16">
              <el-input
                v-model="fileNameConsistent.sourceProtocol"
                clearable
                placeholder="例：JZ_SOURCE_00001"
                style="width: 300px"
              ></el-input>
              <!-- maxlength="20" -->
            </el-col>
          </el-form-item>
          <el-form-item prop="dataType">
            <el-col :span="8">
              <el-checkbox
                v-model="fileNameChecked.dataType"
                @change="handleChecked($event, 'dataType')"
                >数据格式标识</el-checkbox
              >
            </el-col>
            <el-col :span="16">
              <el-select
                v-model="fileNameConsistent.dataType"
                placeholder="请选择"
                style="width: 300px"
              >
                <el-option label="结构化数据" value="0"></el-option>
                <el-option label="非结构化数据" value="1"></el-option>
              </el-select>
            </el-col>
          </el-form-item>
          <el-col :span="8">
            <el-button plain size="small" @click="previewFileName"
              >文件名预览</el-button
            >
          </el-col>
          <el-col :span="16">
            {{ fileNameValue }}
          </el-col>
        </el-row>
      </el-form>
      <template #footer><span class="dialog-footer">
        <el-button @click="fileNameCancle">取 消</el-button>
        <el-button type="primary" @click="fileNameConfirm">确 定</el-button>
      </span></template>
    </el-dialog>
  </div>
</template>

<script>
import {
  Tools as ElIconSTools,
  QuestionFilled as ElIconQuestion,
} from '@element-plus/icons'
import { mapState } from 'vuex'
import cloneDeep from 'lodash/cloneDeep'
export default {
  components: {
    ElIconSTools,
    ElIconQuestion,
  },
  name: 'writePolicy',
  props: {
    ruleParameter: {
      type: null
    }
  },
  data() {
    return {
      loadingSelect: false,
      fieldDelimiterSelect: 'tab符', // 字段分隔符
      writeRule: {
        suffix: [{ required: true, message: '请选择', trigger: 'change' }],
        encoding: [{ required: true, message: '请选择', trigger: 'change' }],
        batchSize: [{ required: true, message: '请输入', trigger: 'change' }],
      },
      compressRule: {
        dataResourceId: [
          { required: true, message: '必填项', trigger: 'change' },
        ],
        sendAreaCode: [
          { required: true, message: '必填项', trigger: 'change' },
        ],
        receiveAreaCode: [
          { required: true, message: '必填项', trigger: 'change' },
        ],
        sendUnitName: [
          { required: true, message: '必填项', trigger: 'change' },
        ],
        sendUnitCode: [
          { required: true, message: '必填项', trigger: 'change' },
        ],
        receiveUnitCode: [
          { required: true, message: '必填项', trigger: 'change' },
        ],
        businessTag: [{ required: true, message: '必填项', trigger: 'change' }],
        fieldNameType: [
          { required: true, message: '必填项', trigger: 'change' },
        ],
      },
      timeFormat: [
        {
          label: 'yyyy-MM-dd HH:mm:ss',
          value: 'yyyy-MM-dd HH:mm:ss',
        },
        {
          label: 'yyyy/MM/dd HH:mm:ss',
          value: 'yyyy/MM/dd HH:mm:ss',
        },
        {
          label: 'yyyy/MM/dd HH:mm:ss.SSS',
          value: 'yyyy/MM/dd HH:mm:ss.SSS',
        },
        {
          label: 'yyyy-MM-dd HH:mm:ss.SSS',
          value: 'yyyy-MM-dd HH:mm:ss.SSS',
        },
        {
          label: 'yyyyMMddHHmmss',
          value: 'yyyyMMddHHmmss',
        },
        {
          label: 'yyyyMMddHHmmssSSS',
          value: 'yyyyMMddHHmmssSSS',
        },
        {
          label: 'yyyy/MM/dd',
          value: 'yyyy/MM/dd',
        },
        {
          label: 'yyyy-MM-dd',
          value: 'yyyy-MM-dd',
        },
        {
          label: 'yyyyMMdd',
          value: 'yyyyMMdd',
        },
        {
          label: 'HH:mm:ss',
          value: 'HH:mm:ss',
        },
        {
          label: 'HHmmss',
          value: 'HHmmss',
        },
      ],
      fileNameVisible: false,
      fileNameConsistent: {
        sourceSysNo: '', //数据来源系统编码
        sourceCode: '', //数据产生源标识
        fileTime: 'timeStamp', //文件生成时间 ：绝对秒值为"timeStamp" 、yyyyMMdd 、yyyyMMddHHmmss
        incSeq: '00001', //自增序号
        sourceProtocol: '', //来源数据集编码
        dataType: '', //数据格式标识
      },
      fileNameChecked: {
        sourceSysNo: false,
        sourceCode: false,
        fileTime: false,
        incSeq: true,
        sourceProtocol: false,
        dataType: false,
      },
      fileNameValue: '',
      compressDialogVisible: false,
      outputTypeOption: [
        { label: '文本文件', value: 'file' },
        { label: '压缩文件', value: 'compress' },
      ],
      compressForm: {
        version: '1.00',
        dataResourceId: '',
        sendAreaCode: '',
        receiveAreaCode: '',
        sendUnitName: '',
        sendUnitCode: '',
        receiveUnitCode: '',
        businessTag: '000',
        tempName: '',
        fieldNameType: 'en',
      },
      fieldNameTypeOption: [
        { label: '英文字段名', value: 'en' },
        { label: '中文字段名', value: 'cn' },
      ],
    }
  },
  computed: {
    // 命名规则设置中的默认值
    ...mapState('dataAccess', [
      'defaultSourceSysNo',
      'defaultSourceCode',
      'defaultSourceProtocol',
      'dataSourceName',
    ]),
    dataObj() {
      return {
        defaultSourceSysNo: this.defaultSourceSysNo,
        defaultSourceCode: this.defaultSourceCode,
        defaultSourceProtocol: this.defaultSourceProtocol,
        dataSourceName: this.dataSourceName,
      }
    },
    writeModelDisabled() {
      return this.ruleParameter.outputType === 'compress'
    },
  },
  watch: {
    // 字段分隔符change
    fieldDelimiterSelect(val) {
      if (val == 'tab符') {
        this.ruleParameter.fieldDelimiter = '\\t'
      } else if (val == '逗号') {
        this.ruleParameter.fieldDelimiter = ','
      } else if (val == '空格') {
        this.ruleParameter.fieldDelimiter = '\\b'
      }
    },
    // 用于监控数据源名称变化对文件命名规则赋值
    dataSourceName() {
      this.setFileNameTemplate()
    },
    dataObj() {
      this.setFileNameTemplate()
    },
  },
  created() {
    // 字段分隔符回显
    if (this.ruleParameter.fieldDelimiter) {
      let fieldDelimiterMap = {
        '\\t': 'tab符',
        ',': '逗号',
        '\\b': '空格',
      }
      this.fieldDelimiterSelect =
        fieldDelimiterMap[this.ruleParameter.fieldDelimiter] || '其他'
    }
  },
  methods: {
    outputTypeChange(event) {
      if (event === 'compress') {
        this.ruleParameter.outputType = 'compress'
        this.compressForm = this.$deepcopy(this.ruleParameter.compress)
        this.ruleParameter.writeMode = 'local2Ftp'
      } else {
        this.compressForm.version = '1.00'
        this.compressForm.dataResourceId = ''
        this.compressForm.sendUnitName = ''
        this.compressForm.sendUnitCode = ''
        this.compressForm.sendAreaCode = ''
        this.compressForm.receiveUnitCode = ''
        this.compressForm.receiveAreaCode = ''
        this.compressForm.tempName = ''
        this.compressForm.businessTag = '000'
        this.compressForm.fieldNameType = 'en'

        this.ruleParameter.compress = this.$deepcopy(this.compressForm)
      }
    },
    isZipFile() {
      if (this.ruleParameter.compressType == 'zip') {
        this.ruleParameter.writeMode = 'local2Ftp'
        this.ruleParameter.batchSize = 5000
        return true
      } else {
        return false
      }
    },
    compressConfigCancle() {
      this.compressDialogVisible = false
    },
    compressConfigConfirm() {
      this.$refs.compressForm.validate((valid) => {
        if (valid) {
          this.compressForm.tempName =
            this.compressForm.sendUnitCode +
            '_' +
            this.compressForm.receiveUnitCode +
            '_' +
            '绝对秒数' +
            '_5位自增序列号_' +
            this.compressForm.businessTag +
            '.zip'
          this.ruleParameter.compress = this.$deepcopy(this.compressForm)

          this.$refs.policyForm.validateField('compress')

          this.compressDialogVisible = false
        }
      })
    },
    showCompressDialog() {
      const compressObj = this.$deepcopy(this.ruleParameter.compress)
      const fieldNameType = compressObj.fieldNameType || 'en'

      this.compressForm = { ...compressObj, fieldNameType }
      this.compressDialogVisible = true
    },
    fieldDelimiterChange(val) {
      if (val == '其他') {
        this.ruleParameter.fieldDelimiter = ''
      }
    },
    setFileName() {
      this.fileNameVisible = true
      // 文件命名规则回显
      const fileNameObj = cloneDeep(this.ruleParameter.fileNameConsistent)
      this.fileNameConsistent = Object.assign({}, fileNameObj)
      for (let key in this.fileNameConsistent) {
        if (this.fileNameConsistent[key]) {
          this.fileNameChecked[key] = true
        }
      }
    },
    /**
     *@description 设置fileNameConsistent值
     */
    setFileNameTemplateData() {
      // 文件命名规则回显
      const fileNameObj = cloneDeep(this.ruleParameter.fileNameConsistent)
      this.fileNameConsistent = Object.assign({}, fileNameObj)

      const {
        defaultSourceSysNo: sourceSysNo,
        defaultSourceCode: sourceCode,
        defaultSourceProtocol: sourceProtocol,
      } = this
      // 2023-06-27 S
      if (sourceSysNo) {
        this.fileNameConsistent.sourceSysNo = sourceSysNo
      }

      if (sourceCode) {
        this.fileNameConsistent.sourceCode = sourceCode
      }

      if (sourceCode) {
        this.fileNameConsistent.sourceProtocol = sourceProtocol
      }
      // 2023-06-27 E

      // 对有值的规则勾选
      const fileNameOhter = {
        sourceSysNo,
        sourceCode,
        sourceProtocol,
      }

      Object.keys(this.fileNameConsistent).forEach((key) => {
        if (this.fileNameConsistent[key] || fileNameOhter[key]) {
          this.fileNameChecked[key] = true
          this.handleChecked(true, key)
        }
      })
      if (!fileNameObj.dataType) {
        let flag = true
        Object.keys(fileNameOhter).forEach((key) => {
          if (!fileNameOhter[key]) flag = false
        })
        if (flag) {
          this.fileNameChecked.dataType = true
          this.fileNameConsistent.dataType = '0'
        }
      }
      this.ruleParameter.fileNameConsistent = cloneDeep(this.fileNameConsistent)
    },
    /**
     *@description 设置fileNameTemplate的值
     */
    setFileNameTemplate() {
      this.setFileNameTemplateData(false)
      this.fileNameValue = this.getName(
        this.fileNameChecked,
        this.fileNameConsistent
      )
      this.ruleParameter.fileNameTemplate = `${this.fileNameValue}.${this.ruleParameter.suffix}`
    },
    // 勾选后回填默认值
    handleChecked(event, val) {
      if (event) {
        if (val == 'sourceSysNo') {
          this.fileNameConsistent.sourceSysNo = this.defaultSourceSysNo
        } else if (val == 'sourceCode') {
          this.fileNameConsistent.sourceCode = this.defaultSourceCode
        } else if (val == 'sourceProtocol') {
          this.fileNameConsistent.sourceProtocol = this.defaultSourceProtocol
        } else if (val == 'dataType') {
          this.fileNameConsistent.dataType = '0'
        } else if (val == 'fileTime') {
          this.fileNameConsistent.fileTime = 'timeStamp'
        }
      } else {
        this.fileNameConsistent[val] = ''
      }
    },
    fileNameConfirm() {
      this.$refs.fileNameForm.validate((valid) => {
        if (valid) {
          let flag = this.checkedName()
          if (flag) {
            this.ruleParameter.fileNameTemplate = `${this.fileNameValue}.${this.ruleParameter.suffix}`
            this.ruleParameter.fileNameConsistent = Object.assign(
              {},
              cloneDeep(this.fileNameConsistent)
            )
            this.fileNameCancle()
          }
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    fileNameCancle() {
      this.fileNameValue = ''
      this.$refs.fileNameForm.clearValidate()
      // 06-27 S
      ;(this.fileNameConsistent = {
        sourceSysNo: this.defaultSourceSysNo,
        sourceCode: this.defaultSourceCode,
        fileTime: '',
        incSeq: '00001',
        sourceProtocol: this.defaultSourceProtocol,
        dataType: '',
      }),
        // 06-27 E
        (this.fileNameChecked = {
          sourceSysNo: false,
          sourceCode: false,
          fileTime: false,
          incSeq: true,
          sourceProtocol: false,
          dataType: false,
        })
      this.fileNameVisible = false
    },
    previewFileName() {
      this.$refs.fileNameForm.validate((valid) => {
        if (valid) {
          this.checkedName()
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    checkedName() {
      let checkedArr = Object.values(this.fileNameChecked)
      if (checkedArr.filter((item) => item).length < 2) {
        this.$message.warning('除“自增序号”以外，至少再勾选1个选项')
        return false
      }
      this.fileNameValue = this.getName(
        this.fileNameChecked,
        this.fileNameConsistent
      )
      return true
    },
    getName(fileNameChecked, fileNameConsistent) {
      let name = ''
      Object.keys(fileNameChecked).forEach((item) => {
        if (fileNameChecked[item]) {
          // 已勾选的有效
          let value = ''
          if (item == 'fileTime') {
            value =
              fileNameConsistent.fileTime == 'timeStamp'
                ? new Date().getTime()
                : fileNameConsistent[item]
          } else {
            value = fileNameConsistent[item]
          }
          if (name == '') {
            name += value
          } else {
            name += '-' + value
          }
        }
      })
      return name
    },
  },
}
</script>

<style lang="scss" scoped>
.el-icon-question {
  color: #999;
}

.question-pos {
  position: absolute;
  top: 7px;
  right: -20px;
}

.textSuffix {
  position: absolute;
  right: -20px;
}

.setting {
  font-size: 18px;
  color: #999;
  cursor: pointer;
}
</style>

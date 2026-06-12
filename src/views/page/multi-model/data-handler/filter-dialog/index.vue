<template>
  <div>
    <el-dialog
      title="数据处理配置信息"
      v-model="isShow"
      width="70vw"
      top="4vh"
      @close="closeDialog"
      :close-on-click-modal="false"
    >
      <div class="content">
        <div class="title">基础信息</div>
        <div class="pl-100px">
          <el-row>
            <el-col :span="12">
              <div class="flex-y-sec">
                <div class="label-w">源协议中文名：</div>
                {{ srcTableName }}
              </div>
            </el-col>
            <el-col :span="12">
              <div class="flex-y-sec">
                <div class="label-w">目标协议中文名：</div>
                {{ dstTableName }}
              </div>
            </el-col>
          </el-row>
        </div>
        <div class="title">配置信息</div>

        <div class="form-wrap">
          <div class="form-left">
            <div class="step-con">
              <div class="circle circle-one">1</div>
              <div class="line line-one"></div>
              <div class="circle circle-two">2</div>
              <div class="line line-two"></div>
              <div class="circle circle-three">3</div>
            </div>
            <div class="left-sec sec-1">
              <div class="font-bold">数据处理类型</div>
              <div>请选择数据处理类型</div>
            </div>
            <div class="left-sec sec-2">
              <div class="font-bold">数据处理源字段配置</div>
              <div>请选择源字段信息</div>
            </div>
            <div class="left-sec sec-3">
              <div class="font-bold">数据处理目标字段配置</div>
              <div>请选择目标字段信息</div>
            </div>
          </div>

          <div class="form-sec">
            <el-form
              :model="formInfo"
              :rules="rules"
              ref="ruleForm"
              label-width="120px"
              size="small"
            >
              <el-row>
                <el-col :span="24">
                  <el-form-item label="" prop="">
                    <div style="height: 48px"></div>
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row>
                <el-col :span="12">
                  <el-form-item label="数据处理类型：" prop="typeId">
                    <el-select
                      style="width: 100%"
                      v-model="formInfo.typeId"
                      filterable
                      allow-create
                      default-first-option
                      @change="typeNameChange"
                      placeholder="请选择数据处理类型"
                    >
                      <el-option
                        v-for="item in processList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row>
                <el-col :span="24">
                  <el-form-item label="" prop="">
                    <div style="height: 48px"></div>
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row>
                <el-col :span="12">
                  <div style="height: 33px">
                    <el-form-item
                      :label="`${srcTitle}：`"
                      prop="srcFields"
                      v-if="showInput"
                    >
                      <el-select
                        style="width: 100%"
                        v-model="formInfo.srcFields"
                        placeholder="请选择"
                        multiple
                        collapse-tags
                      >
                        <el-option
                          v-for="item in srcList"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                        >
                        </el-option>
                      </el-select>
                    </el-form-item>
                  </div>
                </el-col>
              </el-row>

              <el-row>
                <el-col :span="24">
                  <el-form-item label="" prop="">
                    <div style="height: 48px"></div>
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row v-if="showNoTxdb">
                <el-col :span="12">
                  <div style="height: 33px">
                    <el-form-item
                      :label="`${dstTitle}：`"
                      prop="dstFields"
                      v-if="showInput"
                    >
                      <el-select
                        style="width: 100%"
                        v-model="formInfo.dstField"
                        placeholder="请选择"
                      >
                        <el-option
                          v-for="item in dstList"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                        >
                        </el-option>
                      </el-select>
                    </el-form-item>
                  </div>
                </el-col>
              </el-row>
            </el-form>

            <el-form label-width="120px" size="small" v-if="showTxdb">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="一级标签ID" prop="dstFieldTagId1">
                    <el-select
                      style="width: 100%"
                      v-model="txdb.dstFieldTagId1"
                      placeholder="请选择一级标签ID"
                      clearable
                    >
                      <el-option
                        v-for="item in dstList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>

                <el-col :span="12">
                  <el-form-item label="一级标签名称" prop="dstFieldTagName1">
                    <el-select
                      style="width: 100%"
                      v-model="txdb.dstFieldTagName1"
                      placeholder="请选择一级标签名称"
                      clearable
                    >
                      <el-option
                        v-for="item in dstList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>

                <el-col :span="12">
                  <el-form-item label="二级级标签ID" prop="dstFieldTagId2">
                    <el-select
                      style="width: 100%"
                      v-model="txdb.dstFieldTagId2"
                      placeholder="请选择二级级标签ID"
                      clearable
                    >
                      <el-option
                        v-for="item in dstList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>

                <el-col :span="12">
                  <el-form-item label="二级标签名称" prop="dstFieldTagName2">
                    <el-select
                      style="width: 100%"
                      v-model="txdb.dstFieldTagName2"
                      placeholder="请选择二级标签名称"
                      clearable
                    >
                      <el-option
                        v-for="item in dstList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>

                <el-col :span="12">
                  <el-form-item label="置信度" prop="dstFieldScore">
                    <el-select
                      style="width: 100%"
                      v-model="txdb.dstFieldScore"
                      placeholder="请选择置信度"
                      clearable
                    >
                      <el-option
                        v-for="item in dstList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="OCR结果" prop="dstFieldOcr">
                    <el-select
                      style="width: 100%"
                      v-model="txdb.dstFieldOcr"
                      placeholder="请选择OCR结果"
                      clearable
                    >
                      <el-option
                        v-for="item in dstList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>

                <el-col :span="12">
                  <el-form-item label="图像向量" prop="dstFieldVector">
                    <el-select
                      style="width: 100%"
                      v-model="txdb.dstFieldVector"
                      placeholder="请选择图像向量"
                      clearable
                    >
                      <el-option
                        v-for="item in dstList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>

                <el-col :span="12">
                  <el-form-item label="标签描述" prop="dstFieldChnTagMemo">
                    <el-select
                      style="width: 100%"
                      v-model="txdb.dstFieldChnTagMemo"
                      placeholder="请选择标签描述"
                      clearable
                    >
                      <el-option
                        v-for="item in dstList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </div>
        </div>
      </div>
      <template #footer><div class="dialog-footer">
        <el-button class="footer-btn" @click="closeDialog">取 消</el-button>
        <el-button
          class="footer-btn-submit"
          type="primary"
          @click="confirmDialogFn"
          >确 定</el-button
        >
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import {
  getProcessList,
  saveProcessRule,
  getDstFieldList,
  getSrcFieldList,
} from '@/api/multiModal'

const mapObjSrc = {
  0: '实体文件',
  1: '内容字段',
  2: '实体文件',
  3: '实体文件',
  4: '实体文件',
  5: '时间字段',
}

const mapObjDst = {
  0: '向量字段',
  1: '向量字段',
  2: '向量字段',
  3: '向量字段',
  5: 'DT字段',
}

export default {
  props: {
    dialogVisible: {
      type: null
    },
    filterDetail: {
      type: null
    },
    queryValue: {
      type: null
    }
  },
  data() {
    return {
      isShow: this.dialogVisible,
      formInfo: {
        drGuid: '',
        srcFields: null,
        srcChnFields: '', // 源字段列表（源字段中文名，逗号分割)

        typeId: null,
        typeName: '', // 数据处理类型名称
        dstChnName: '', //目标协议中文名
        dstEngName: '', // 目标协议英文名
        dstField: '', //目标字段
      },
      txdb: {
        dstFieldTagId1: null, // 目标字段(一级标签ID)
        dstFieldTagName1: null, // 目标字段(一级标签名称)
        dstFieldTagId2: null, // 目标字段(二级级标签ID)
        dstFieldTagName2: null, // 目标字段(二级标签名称)
        dstFieldScore: null, // 目标字段(置信度)
        dstFieldOcr: null, // 目标字段(OCR结果)
        dstFieldVector: null, // 目标字段(图像向量
        dstFieldChnTagMemo: null,
      },

      rules: {
        typeId: [
          { required: true, message: '请选择数据处理类型', trigger: 'blur' },
        ],
        srcFields: [
          { required: true, message: '请选择实体文件', trigger: 'blur' },
        ],
        dstField: [
          {
            required: true,
            message: `请选择${this.dstTitle}`,
            trigger: 'blur',
          },
        ],
      },

      dstVisible: false,
      srcVisible: false,
      processList: [],
      dstArr: [],
      srcArr: [],

      dstList: [], // 目标协议列表
      dstLoad: false,

      srcList: [], // 原协议
      srcLoad: false,
    }
  },
  computed: {
    showTxdb() {
      const { typeId } = this.formInfo
      return typeId === 4
    },
    showNoTxdb() {
      const { typeId } = this.formInfo
      return typeId !== 4
    },
    srcTitle() {
      const { typeId } = this.formInfo
      return typeId === null ? '' : mapObjSrc[this.formInfo.typeId] || ''
    },
    dstTitle() {
      const { typeId } = this.formInfo
      return typeId === null ? '' : mapObjDst[this.formInfo.typeId] || ''
    },
    showInput() {
      const { typeId } = this.formInfo
      return typeId !== null
    },
    srcTableName() {
      return this.queryValue ? this.queryValue.srcTableName : ''
    },
    dstTableName() {
      return this.queryValue ? this.queryValue.dstTableName : ''
    },
  },
  watch: {
    dialogVisible(val) {
      this.isShow = val
      if (val) {
        this.initFn()
      }
    },
  },
  created() {
    this.getProcessListFn()
    this.getSrcFieldListFn()

    this.getDstFieldListFn()
  },
  methods: {
    initFn() {
      const val = this.filterDetail
      if (!val) {
        this.formInfo = {
          drGuid: '',
          dstField: '',
          srcFields: '',
          typeId: null,
          typeName: '',
        }

        this.txdb = {
          dstFieldTagId1: null, // 目标字段(一级标签ID)
          dstFieldTagName1: null, // 目标字段(一级标签名称)
          dstFieldTagId2: null, // 目标字段(二级级标签ID)
          dstFieldTagName2: null, // 目标字段(二级标签名称)
          dstFieldScore: null, // 目标字段(置信度)
          dstFieldOcr: null, // 目标字段(OCR结果)
          dstFieldVector: null, // 目标字段(图像向量
          dstFieldChnTagMemo: null,
        }
        return
      }
      const {
        drGuid,
        dstField,
        srcFields,
        typeId,
        typeName,
        dstFieldTagId1, // 目标字段(一级标签ID)
        dstFieldTagName1, // 目标字段(一级标签名称)
        dstFieldTagId2, // 目标字段(二级级标签ID)
        dstFieldTagName2, // 目标字段(二级标签名称)
        dstFieldScore, // 目标字段(置信度)
        dstFieldOcr, // 目标字段(OCR结果)
        dstFieldVector, // 目标字段(图像向量
        dstFieldChnTagMemo,
      } = val

      this.formInfo = {
        drGuid,
        dstField,
        srcFields: srcFields ? srcFields.split(',') : null,
        typeId,
        typeName,
      }

      this.txdb = {
        dstFieldTagId1, // 目标字段(一级标签ID)
        dstFieldTagName1, // 目标字段(一级标签名称)
        dstFieldTagId2, // 目标字段(二级级标签ID)
        dstFieldTagName2, // 目标字段(二级标签名称)
        dstFieldScore, // 目标字段(置信度)
        dstFieldOcr, // 目标字段(OCR结果)
        dstFieldVector, // 目标字段(图像向量
        dstFieldChnTagMemo,
      }
    },

    getProcessListFn() {
      getProcessList({}).then((res) => {
        const arr = res.data || []
        this.processList = arr.map((item) => {
          return {
            label: item.value,
            value: item.id,
          }
        })
      })
    },
    getSrcFieldListFn() {
      const { srcTableId, srcSysId } = this.queryValue
      this.srcLoad = true
      getSrcFieldList({ tableId: srcTableId, sysId: srcSysId })
        .then((res) => {
          const arr = res.data || []
          const brr = arr.map((item) => {
            return {
              label: `${item.fieldChnName}(${item.fieldEngName})`,
              value: item.filedId,
            }
          })

          this.srcList = brr
        })
        .catch()
        .finally(() => {
          this.srcLoad = false
        })
    },
    getDstFieldListFn() {
      const { dstTableId, srcSysId } = this.queryValue
      this.dstLoad = true
      getDstFieldList({
        tableId: dstTableId,
        sysId: srcSysId,
      })
        .then((res) => {
          const arr = res.data || []
          const brr = arr.map((item) => {
            return {
              label: `${item.fieldChnName}(${item.fieldEngName})`,
              value: item.filedId,
            }
          })
          this.dstList = brr
        })
        .catch()
        .finally(() => {
          this.dstLoad = false
        })
    },

    // 数据处理类型改变
    typeNameChange(val) {
      const sItem = this.processList.find((item) => item.value === val)
      this.formInfo.typeName = sItem.label
    },

    closeDialog() {
      this.$refs.ruleForm.resetFields()
      this.isShow = false
      this.$emit('hideDialog')
    },
    confirmDialogFn() {
      const drGuid = this.queryValue.drGuid
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          const {
            dstFieldTagId1,
            dstFieldTagName1,
            dstFieldTagId2,
            dstFieldTagName2,
            dstFieldScore,
            dstFieldOcr,
            dstFieldVector,
            dstFieldChnTagMemo,
          } = this.txdb

          if (typeId === 4) {
            if (
              !dstFieldTagId1 &&
              !dstFieldTagName1 &&
              !dstFieldTagId2 &&
              !dstFieldTagName2 &&
              !dstFieldScore &&
              !dstFieldOcr &&
              !dstFieldVector &&
              !dstFieldChnTagMemo
            ) {
              this.$message.info('目标字段信息至少选择一个')
              return
            }
          }

          const { typeId, srcChnFields, srcFields, ...resetParmas } =
            this.formInfo

          const srcChnArr = srcFields
            ? this.srcList
                .filter((item) => {
                  return srcFields.includes(item.value)
                })
                .map((item) => item.label)
            : []

          let obj = {
            ...resetParmas,
            srcFields: srcFields ? srcFields.join(',') : '',
            srcChnFields: srcChnArr.join(','),
            drGuid,
            guid: this.filterDetail ? this.filterDetail.guid : '',
          }

          let parmas =
            typeId === 4
              ? {
                  ...obj,
                  ...this.txdb,
                }
              : {
                  ...obj,
                  dstFieldTagId1: '', // 目标字段(一级标签ID)
                  dstFieldTagName1: '', // 目标字段(一级标签名称)
                  dstFieldTagId2: '', // 目标字段(二级级标签ID)
                  dstFieldTagName2: '', // 目标字段(二级标签名称)
                  dstFieldScore: '', // 目标字段(置信度)
                  dstFieldOcr: '', // 目标字段(OCR结果)
                  dstFieldVector: '', // 目标字段(图像向量
                  dstFieldChnTagMemo: '',
                }

          saveProcessRule(parmas)
            .then((res) => {
              this.$message.success('成功')
              this.$refs.ruleForm.resetFields()
              this.isShow = false
              this.$emit('confirmDialog')
            })
            .catch()
            .finally(() => {})
        } else {
          return false
        }
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.content {
  padding-right: 5px;
  overflow-y: auto;

  :deep(.el-form-item){
    .el-form-item__label {
      color: #333;
    }
  }

  .form-wrap {
    height: 440px;
    position: relative;
  }

  .form-sec {
    position: absolute;
    left: 100px;
    right: 0;
    top: 0px;
    bottom: 0;
  }
  .left-sec {
    line-height: 28px;
    padding-left: 80px;
    margin-bottom: 46px;
    .font-bold {
      font-weight: bold;
    }
  }
}

.step-con {
  position: absolute;
  left: 10px;
  .circle {
    position: absolute;
    left: 0px;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    color: #999;
    line-height: 28px;
    text-align: center;
  }

  .circle-one {
    top: 14px;
    background-color: #00c2de;
    color: #fff;
  }
  .circle-two {
    top: 114px;
    background-color: #eee;
  }
  .circle-three {
    top: 214px;
    background-color: #eee;
  }

  .line {
    width: 2px;
    height: 72px;
    left: 13px;
    background-color: #eee;
    position: absolute;
  }
  .line-one {
    top: 42px;
    background-color: #00c2de;
  }
  .line-two {
    top: 142px;
    background: linear-gradient(to bottom, #00c2de, #eee);
    background: -webkit-linear-gradient(to bottom, #ade7f0, #eee);
  }
}

.pl-100px {
  padding-left: 100px;
}

.label-w {
  width: 140px;
  margin-right: 10px;
  text-align: right;
}

.flex-y-sec {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  line-height: 32px;
  margin-bottom: 10px;
}
.title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  line-height: 32px;
  margin-bottom: 10px;
}
</style>

<template>
  <div>
    <el-dialog
      title="数据信息"
      v-model="isShow"
      width="700px"
      top="5vh"
      @close="closeDialog"
      append-to-body
      :close-on-click-modal="false"
    >
      <div class="dialog-wrapper">
        <el-tabs v-model="stepShow" @tab-click="stepShowChange(stepShow)">
          <el-tab-pane label="基本信息" name="stepOne"></el-tab-pane>
          <el-tab-pane label="数据结构" name="stepTwo"></el-tab-pane>
          <el-tab-pane label="数据样例" name="stepThree"></el-tab-pane>
        </el-tabs>
        <div class="dialog-content" v-loading="loadingDataInfo">
          <div class="step-one-div" v-show="stepShow === 'stepOne'">
            <div class="div-title mb-m">
              <span>数据信息</span>
            </div>
            <el-row
              ><span class="info-label">数据名称：</span
              ><span class="info-value">{{
                baseInfo.tableNameCN
              }}</span></el-row
            >
            <el-row
              ><span class="info-label">数据标识：</span
              ><span class="info-value">{{
                baseInfo.tableNameEN
              }}</span></el-row
            >
            <el-row
              ><span class="info-label">数据描述：</span
              ><span class="info-value">{{ baseInfo.comments }}</span></el-row
            >
            <div class="div-title mb-m">
              <span>数据格式</span>
            </div>
            <el-row>
              <span class="info-label">序列化格式：</span>
              <span class="info-value">{{
                serialFormatList[baseInfo.serialFormat]
              }}</span>
              <el-popover
                v-if="
                  (baseInfo.serialFormat &&
                    baseInfo.serialFormat == 'synwayProtobuff') ||
                  baseInfo.serialFormat == 'putianProtobuff'
                "
                placement="right"
                width="350"
                trigger="hover"
                style="position: absolute; right: -18px"
              >
                <div
                  v-if="
                    baseInfo.serialFormat &&
                    baseInfo.serialFormat == 'synwayProtobuff'
                  "
                >
                  package stdize.out;
                  <br />option optimize_for = SPEED; <br />message RecordSet
                  <br />{ <br />&nbsp;&nbsp;required Attribute attri = 1;
                  <br />&nbsp;&nbsp;repeated bytes record = 2; <br />}
                  <br />message Attribute <br />{ <br />&nbsp;&nbsp;required
                  string datasource = 1; //系统代号 <br />&nbsp;&nbsp;required
                  string datatype = 2; //数据类型(JZ_RESOURCE_0014)
                  <br />&nbsp;&nbsp;required uint32 count = 3; //记录数
                  <br />&nbsp;&nbsp;optional uint32 datadate = 4; //数据日期
                  <br />&nbsp;&nbsp;optional uint32 createdate = 5;
                  //数据生成日期 <br />&nbsp;&nbsp;optional string datatypeEx =
                  6;
                  //数据类型补充,odps或hadoop使用,海量库:HTTP,资源库:JZ_RESOURCE_0001
                  <br />}
                </div>
                <div v-else>
                  option optimize_for = SPEED;
                  <br />message RecordSet{ <br />&nbsp;&nbsp;required FieldSet
                  public = 1; <br />&nbsp;&nbsp;repeated Record record = 2;
                  <br />} <br />message Record{ <br />&nbsp;&nbsp;required
                  FieldSet fieldset = 1; <br />}; <br />message Field{
                  <br />&nbsp;&nbsp;required string key = 1;
                  <br />&nbsp;&nbsp;required FieldValue value = 2; <br />};
                  <br />message FieldSet{ <br />&nbsp;&nbsp;repeated Field field
                  = 1; <br />}; <br />message FieldValue{ <br />&nbsp;&nbsp;enum
                  Type{ <br />&nbsp;&nbsp;&nbsp;&nbsp;STRING = 1;
                  <br />&nbsp;&nbsp;&nbsp;&nbsp;FIELD_ARRAY = 2;
                  <br />&nbsp;&nbsp;&nbsp;&nbsp;BYTES = 3; <br />&nbsp;&nbsp;}
                  <br />&nbsp;&nbsp;required Type type = 1 [default=STRING];
                  <br />&nbsp;&nbsp;optional string strvalue = 2;
                  <br />&nbsp;&nbsp;optional FieldSet fieldvalues = 3;
                  <br />&nbsp;&nbsp;optional bytes bytesvalue = 4; <br />}
                </div>
                <el-icon style="color: #999999"><el-icon-question /></el-icon>
              </el-popover>
            </el-row>
            <el-row>
              <span class="info-label">数据编码：</span>
              <span class="info-value">{{ baseInfo.encode }}</span>
            </el-row>
            <el-row>
              <div
                v-if="
                  baseInfo.serialFormat &&
                  baseInfo.serialFormat.indexOf('txt') != -1
                "
              >
                <span class="info-label">字段分隔符：</span>
                <span
                  class="info-label"
                  v-if="
                    baseInfo.separator &&
                    baseInfo.separator != '\\t' &&
                    baseInfo.separator != ',' &&
                    baseInfo.separator != '\\s'
                  "
                  >{{ baseInfo.separatorOther }}</span
                >
                <span v-else class="info-value">{{
                  separatorList[baseInfo.separator]
                }}</span>
              </div>
            </el-row>
            <el-row
              v-if="baseInfo.serialFormat && baseInfo.serialFormat == 'txt'"
            >
              <span class="info-label">记录分隔符：</span>
              <span class="info-value">{{
                baseInfo.recordSeparator && baseInfo.recordSeparator != '\\n'
                  ? baseInfo.recordSeparatorOther
                  : '换行符'
              }}</span>
            </el-row>
          </div>
          <div class="step-two-div" v-show="stepShow === 'stepTwo'">
            <div class="search-div">
              <div class="search-input-button">
                <el-input
                  size="small"
                  placeholder="模糊搜索(字段名称/描述)"
                  :prefix-icon="ElIconSearch"
                  style="width: 200px"
                  clearable
                  @keyup.enter.native="queryStructure"
                  v-model="queryName"
                ></el-input>
                <el-button
                  class="iconBtn"
                  type="primary"
                  :icon="ElIconSearch"
                  size="small"
                  @click="queryStructure"
                ></el-button>
              </div>
            </div>
            <df-base-table
              :frontPagination="true"
              :isIndex="true"
              :columns="structureColumns"
              :data="structureDataFiltered"
              :pager="structurePager"
              :height="440"
            >
            </df-base-table>
          </div>
          <div class="step-three-div" v-if="stepShow === 'stepThree'">
            <df-base-table
              v-loading="loadingSample"
              :frontPagination="true"
              :columns="sampleColumns"
              :data="sampleList"
              :pager="samplePager"
              :height="490"
            ></df-base-table>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  QuestionFilled as ElIconQuestion,
  Search as ElIconSearch,
} from '@element-plus/icons'
import { compare, escapeReg, unescapeReg } from '@/utils/index'
import { getDetectedTopicDataDetail } from '@/api/dataWarehouse/dataWarehouse'
import baseTable from '@/components/df-base-table/index'
export default {
  data() {
    return {
      isShow: this.dialogVisible,
      stepShow: 'stepOne',
      loadingDataInfo: false,
      loadingSample: false,
      baseInfo: {
        detectId: '',
        updateTime: '',
        tableNameCN: '',
        tableNameEN: '',
        comments: '',
        serialFormat: '',
        encode: '',
        separator: '',
        separatorOther: '',
        recordSeparator: '',
        recordSeparatorOther: '',
      },
      queryName: '',
      structureColumns: [
        {
          show: true,
          prop: 'fieldName',
          label: '字段名称',
        },
        {
          show: true,
          prop: 'comments',
          label: '字段描述',
        },
        {
          show: true,
          prop: 'type',
          label: '类型',
        },
        {
          show: true,
          prop: 'fieldFormat',
          label: '格式',
        },
        {
          show: true,
          prop: 'length',
          label: '长度',
          formatter: function (row) {
            if (row.length == 0) {
              return '-'
            }
          },
        },
        {
          show: true,
          prop: 'nullAble',
          label: '可为空',
          formatter: function (row) {
            if (row.nullAble == 2) {
              return '是'
            } else {
              return '否'
            }
          },
        },
      ],
      structureData: [],
      structureDataFiltered: [],
      structurePager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
        pagerCount: 5,
      },
      sampleList: [],
      sampleColumns: [],
      samplePager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
        pagerCount: 5,
      },
      serialFormatList: {
        txt: '字符串（单消息体多记录）',
        txtSingle: '字符串（单消息体单记录）',
        json: 'Json（单层结构）',
      },
      separatorList: {
        '\\t': 'Tab制表符',
        ',': '逗号',
        '\\s': '空格',
        其他: '其他',
      },
      formLabelWidth: '115px',
      ElIconSearch,
    }
  },
  components: {
    baseTable: baseTable,
    ElIconQuestion,
  },
  props: ['dialogVisible', 'nodeData'],
  watch: {
    dialogVisible: {
      handler(val) {
        this.isShow = val
        if (val) {
          this.detailView()
        }
      },
      immediate: true,
    },
  },
  created() {},
  methods: {
    // 数据信息查看
    detailView(row) {
      let params = {
        resId: this.nodeData.resourceId,
        topic: this.nodeData.project,
        detectId: this.nodeData.detectId,
      }
      this.loadingDataInfo = true
      return new Promise((resolve, reject) => {
        getDetectedTopicDataDetail(params)
          .then((response) => {
            resolve(response)
            this.loadingDataInfo = false
            let data = response.data
            // 序列化信息
            if (
              data.separator &&
              data.separator != '\\t' &&
              data.separator != ',' &&
              data.separator != '\\s'
            ) {
              data.separatorOther = unescapeReg(data.separator)
              data.separator = '其他'
            } else {
              data.separatorOther = ''
            }
            if (data.recordSeparator && data.recordSeparator != '\\n') {
              data.recordSeparatorOther = unescapeReg(data.recordSeparator)
              data.recordSeparator = '其他'
            } else {
              data.recordSeparatorOther = ''
            }
            this.baseInfo = data
            if (data) {
              // 数据结构
              let fieldInfos = response.data.fieldInfos || []
              this.structureData = fieldInfos
              this.structureDataFiltered = this.structureData
              this.structurePager.total = fieldInfos.length
              this.structurePager.pageNo = 1
              // 样例数据
              this.handleFieldInfos(response.data.exampleData)
              this.sampleList = response.data.exampleData
              this.samplePager.total = response.data.exampleData
                ? response.data.exampleData.length
                : 0
            }
          })
          .catch((error) => {
            this.loadingDataInfo = false
            reject(error)
          })
      })
    },

    queryStructure() {
      if (this.queryName) {
        let temp = this.structureData.filter(
          (i) =>
            i.fieldName &&
            i.fieldName.toUpperCase().indexOf(this.queryName.toUpperCase()) !=
              -1
        )
        this.structureDataFiltered = temp
      } else {
        this.structureDataFiltered = JSON.parse(
          JSON.stringify(this.structureData)
        )
      }
      this.structurePager.pageNo = 1
      this.structurePager.total = this.structureDataFiltered.length
    },
    // tab切换
    stepShowChange(step) {
      if (step) {
        this.stepShow = step
      }
    },

    // 处理表结构数据
    handleFieldInfos(data) {
      this.sampleColumns = []
      if (data.length > 0) {
        let fieldNames = this.structureData.map((item) => {
          return item.fieldName
        })
        if (Object.keys(data[0]).length > fieldNames.length) {
          for (let key in data[0]) {
            if (fieldNames.indexOf(key) == -1) {
              fieldNames.push(key)
            }
          }
        }
        for (let i = 0; i < fieldNames.length; i++) {
          let column = {
            show: true,
            prop: fieldNames[i],
            label: fieldNames[i],
          }
          this.sampleColumns.push(column)
        }
      }
    },
    // 提示语
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
        showClose: true,
      })
    },

    closeDialog() {
      this.isShow = false
      this.stepShowChange('stepOne')
      this.baseInfo.separator = ''
      this.baseInfo.separatorOther = ''
      this.baseInfo.recordSeparator = ''
      this.baseInfo.recordSeparatorOther = ''
      this.structureData = []
      this.structureDataFiltered = []
      this.structurePager.total = 0
      this.sampleList = []
      this.sampleColumns = []
      this.samplePager.total = 0
      this.$emit('hideDialog')
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.dialog-content {
  width: 100%;
  height: 560px;
  padding: 10px 20px 0;
  overflow-y: auto;
  .el-row {
    margin: 12px 0px;
    span {
      display: table-cell;
    }
  }
  .info-label {
    width: 170px;
    text-align: right;
    font-weight: 700;
  }
  .info-value {
    word-break: break-all;
  }
  .search-div {
    height: 50px;
    background-color: #fff;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    i.el-icon-refresh-left {
      font-size: 18px;
      cursor: pointer;
      vertical-align: middle;
      &:hover {
        color: $mainColor;
      }
    }
    .search-input-button {
      .el-input {
        vertical-align: top;
      }
      :deep(.el-input input){
        border-top-right-radius: 0;
        border-bottom-right-radius: 0;
      }
      .iconBtn {
        width: 46px;
        border-top-left-radius: 0;
        border-bottom-left-radius: 0;
        padding: 5px 12px;
        :deep(.el-icon-search:before){
          font-size: 20px;
        }
      }
    }
    .input-div .el-input {
      width: 200px;
      margin: 0px 10px;
      input {
        position: relative;
        vertical-align: middle;
      }
    }
    .input-div .handle-btn,
    .operate-div .handle-btn {
      height: 30px;
      line-height: 30px;
      border: 1px solid $mainColor;
      margin-right: 10px;
      border-radius: 4px;
    }
    .input-div .handle-btn:active,
    .operate-div .handle-btn:active {
      height: 30px;
      line-height: 30px;
      border: 1px solid $mainColor;
      border-radius: 4px;
    }
  }
}
.step-one-div,
.tab-two-div {
  padding-right: 12px;
  .div-title {
    width: 100%;
    height: 25px;
    background-color: #e0f1f5;
    span {
      margin-left: 10px;
      line-height: 25px;
    }
  }
  .span-read-file {
    cursor: pointer;
    padding-left: 8px;
    display: inline-block;
    line-height: 40px;
    i.icon-read-file {
      display: inline-block;
      width: 14px;
      height: 16px;
      background: url(@/assets/image/icon-file-selected.png) center no-repeat;
      background-size: 100% 100%;
    }
  }
}
.step-two-div {
  .structure-div {
    margin-right: 20px;
  }
  .el-form-item {
    margin-bottom: 0px;
  }
  .search-btn {
    height: 30px;
    border-radius: 2px;
    border: 1px solid $mainColor;
    color: $mainColor;
    padding: 6px 21px;
    &:hover {
      @include transitionBg;
    }
  }
  .el-icon-row-add {
    width: 24px;
    height: 24px;
    background: url(@/assets/image/icon-row-add.png) center center no-repeat;
    cursor: pointer;
    position: absolute;
    right: 10px;
    top: 200px;
  }
  .el-icon-row-delete {
    width: 24px;
    height: 24px;
    background: url(@/assets/image/icon-row-delete.png) center center no-repeat;
    cursor: pointer;
    position: absolute;
    right: 10px;
    top: 240px;
  }
}
:deep(.el-dialog__body){
  padding: 10px 20px;
}
:deep(.el-tabs__item){
  height: 32px;
  line-height: 32px;
}
</style>

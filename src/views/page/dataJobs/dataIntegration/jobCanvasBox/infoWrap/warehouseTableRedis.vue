<template>
  <div>
    <el-dialog
      title="数据信息"
      :visible.sync="isShow"
      width="740px"
      top="5vh"
      @close="closeDialog"
      append-to-body
      :close-on-click-modal="false"
    >
      <div class="dialog-wrapper">
        <el-tabs v-model="stepShow" @tab-click="stepShowChange(stepShow)">
          <el-tab-pane label="基本信息" name="stepOne"></el-tab-pane>
          <el-tab-pane label="数据结构" name="stepTwo"></el-tab-pane>
        </el-tabs>
        <div class="dialog-content" v-loading="loadingDataInfo">
          <div class="step-one-div" v-show="stepShow === 'stepOne'">
            <div class="div-title mb-m">
              <span>数据信息</span>
            </div>
            <el-row
              ><span class="info-label">数据库：</span
              ><span class="info-value">{{
                baseInfo.projectName
              }}</span></el-row
            >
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
            <el-row
              ><span class="info-label">数据结构：</span
              ><span class="info-value">{{
                baseInfo.serialFormat
              }}</span></el-row
            >
            <el-row>
              <span class="info-label">value格式：</span>
              <span class="info-value">{{
                baseInfo.valueFormat == 'txt'
                  ? '文本'
                  : baseInfo.valueFormat == 'json'
                  ? 'json'
                  : ''
              }}</span>
            </el-row>
            <el-row>
              <span class="info-label">value字段分隔符：</span>
              <span
                class="info-value"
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
            </el-row>
            <el-row>
              <span class="info-label">key值：</span>
              <span class="info-value">{{
                baseInfo.keySource == 1
                  ? '取字段内容'
                  : baseInfo.valueFormat == 2
                  ? '固定常量'
                  : ''
              }}</span>
            </el-row>
            <el-row>
              <span class="info-label">key字段分隔符：</span>
              <span
                class="info-value"
                v-if="
                  baseInfo.recordSeparator &&
                  baseInfo.recordSeparator != '\\t' &&
                  baseInfo.recordSeparator != ',' &&
                  baseInfo.recordSeparator != '_' &&
                  baseInfo.recordSeparator != '\\s'
                "
                >{{ baseInfo.recordSeparatorOther }}</span
              >
              <span v-else class="info-value">{{
                recordSeparatorList[baseInfo.recordSeparator]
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
            <baseTable
              :frontPagination="true"
              :isIndex="true"
              :columns="structureColumns"
              :data="structureDataFiltered"
              :pager="structurePager"
              :height="440"
            >
            </baseTable>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
import { escapeReg, unescapeReg } from '@/utils/index'
import BaseUrl from '@/utils/baseUrl'
import baseTable from '@/components/baseTable/index'
import {
  uploadFile,
  downloadTemplate,
} from '@/api/dataWarehouse/dataExploration'
import {
  deleteDetectedTableInfo,
  getDetectedTopicDataInfo,
  getDetectedTopicDataDetail,
  saveDetectedFileSystem,
  getTopicExampleData,
} from '@/api/dataWarehouse/dataWarehouse'
export default {
  data() {
    return {
      isShow: this.dialogVisible,
      stepShow: 'stepOne',
      loadingDataInfo: false,
      baseInfo: {
        detectId: '',
        updateTime: '',
        projectName: '',
        tableNameCN: '',
        tableNameEN: '',
        comments: '',
        serialFormat: '',
        valueFormat: '',
        keySource: '',
        separator: '',
        separatorOther: '',
        recordSeparator: ',',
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
        {
          show: true,
          prop: 'isKey',
          label: 'key值',
          formatter: function (row) {
            if (row.isKey == 2) {
              return '是'
            } else {
              return '否'
            }
          },
        },
        {
          show: true,
          prop: 'isValue',
          label: 'value值',
          formatter: function (row) {
            if (row.isValue == 2) {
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
      formLabelWidth: '115px',
      separatorList: {
        '\\t': 'Tab制表符',
        ',': '逗号',
        '\\s': '空格',
        其他: '其他',
      },
      recordSeparatorList: {
        ',': '逗号',
        _: '下划线',
        '\\s': '空格',
        '\\t': 'Tab制表符',
        其他: '其他',
      },
      ElIconSearch,
    }
  },
  props: ['dialogVisible', 'nodeData'],
  components: {
    baseTable: baseTable,
  },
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
            if (
              data.recordSeparator &&
              data.recordSeparator != '\\t' &&
              data.recordSeparator != ',' &&
              data.recordSeparator != '_' &&
              data.recordSeparator != '\\s'
            ) {
              data.recordSeparatorOther = unescapeReg(data.recordSeparator)
              data.recordSeparator = '其他'
            } else {
              data.recordSeparatorOther = ''
            }
            if (!data.valueFormat) {
              data.valueFormat = 'txt'
            }
            if (!data.keySource) {
              data.keySource = 1
            }
            this.baseInfo = data

            if (data) {
              // 数据结构
              let fieldInfos = response.data.fieldInfos || []
              this.structureData = fieldInfos
              this.structureDataFiltered = this.structureData
              this.structurePager.total = fieldInfos.length
              this.structurePager.pageNo = 1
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
      /deep/ .el-input input {
        border-top-right-radius: 0;
        border-bottom-right-radius: 0;
      }
      .iconBtn {
        width: 46px;
        border-top-left-radius: 0;
        border-bottom-left-radius: 0;
        padding: 5px 12px;
        /deep/ .el-icon-search:before {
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
      background: url(~@/assets/image/icon-file-selected.png) center no-repeat;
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
    background: url(~@/assets/image/icon-row-add.png) center center no-repeat;
    cursor: pointer;
    position: absolute;
    right: 10px;
    top: 200px;
  }
  .el-icon-row-delete {
    width: 24px;
    height: 24px;
    background: url(~@/assets/image/icon-row-delete.png) center center no-repeat;
    cursor: pointer;
    position: absolute;
    right: 10px;
    top: 240px;
  }
}
/deep/ .el-dialog__body {
  padding: 10px 20px;
}
/deep/ .el-tabs__item {
  height: 32px;
  line-height: 32px;
}
</style>

<template>
  <div class="field-benchmarking">
    <el-dialog
      title="字段对标信息"
      v-model="isShow"
      :close-on-click-modal="false"
      width="1000px"
      :loading="dialogLoading"
      @close="closeDialog"
    >
      <div>
        <div>
          <el-row>
            <el-col :span="12" style="font-size: 16px">{{
              datasetDetectInfo.sourceName
            }}</el-col>
            <el-col :span="12" style="font-size: 16px; float: right">{{
              datasetDetectInfo.objectName
            }}</el-col>
          </el-row>
          <div style="height: 16px">
            <div class="concat-left">
              共计{{ sourceTable ? sourceTable.length : 0 }}个数据项
              <span class="concat-point"></span>
            </div>
            <div class="concat-div">
              <span class="concat-line"
                >共有{{ connectMapping.length }}组数据元映射</span
              >
            </div>
            <div class="concat-right">
              <span class="concat-point"></span>
              共计{{ targetTable ? targetTable.length : 0 }}个数据元
            </div>
          </div>
        </div>
        <div class="jsPlumb-container" :style="{ height: tableHeight + 'px' }">
          <!-- jsPlumb 字段映射 -->
          <el-row class="jsPlumb-content" id="jsPlumb-content">
            <!-- 当前数据 -->
            <el-col :span="10">
              <ul class="ultable source_table">
                <li>
                  <div>序号</div>
                  <div>字段名称</div>
                  <div>字段描述</div>
                  <div>字段类型</div>
                  <div>数据长度</div>
                </li>
                <li
                  v-for="(el, index) in sourceTable"
                  :key="index"
                  :id="el.fieldName + '$source'"
                >
                  <div>{{ index + 1 }}</div>
                  <div :title="el.fieldName">{{ el.fieldName }}</div>
                  <div :title="el.comments">{{ el.comments || '' }}</div>
                  <div>{{ el.type }}</div>
                  <div>{{ el.length }}</div>
                </li>
                <li v-if="sourceTable.length == 0" style="text-align: center">
                  暂无数据
                </li>
              </ul>
            </el-col>
            <!-- 目标数据 -->
            <el-col :span="14" style="padding-left: 50px">
              <ul class="ultable target_table">
                <li>
                  <div>序号</div>
                  <div>字段名称</div>
                  <div>字段描述</div>
                  <div>字段类型</div>
                  <div>数据长度</div>
                  <div>元素编码</div>
                </li>
                <li
                  v-for="(el, index) in targetTable"
                  :key="index"
                  :id="el.fieldName + '$target'"
                >
                  <div>{{ index + 1 }}</div>
                  <div :title="el.fieldName">{{ el.fieldName }}</div>
                  <div :title="el.comments">{{ el.comments || '' }}</div>
                  <div :class="isMatchType(el) ? 'not-match-class' : ''">
                    {{ el.type }}
                  </div>
                  <div :class="isMatchLength(el) ? 'not-match-class' : ''">
                    {{ el.length }}
                  </div>
                  <div>{{ el.gadsjFieldId }}</div>
                </li>
                <li v-if="targetTable.length == 0" style="text-align: center">
                  暂无数据
                </li>
              </ul>
            </el-col>
          </el-row>
        </div>
      </div>
      <template #footer><span class="dialog-footer">
        <el-button type="primary" style="width: 100px" @click="saveMapping"
          >保存提取规则</el-button
        >
        <el-button type="primary" @click="exportMapping">结果导出</el-button>
        <el-button @click="closeDialog">关闭</el-button>
      </span></template>
    </el-dialog>
  </div>
</template>

<script>
import {
  getDatasetDetectMapping,
  saveDatasetDetectMappingDetail,
  exportDatasetDetectMapping,
} from '@/api/dataWarehouse/dataExploration'
export default {
  name: 'fieldBenchmarking',
  props: {
    dialogVisible: Boolean,
    datasetDetectInfo: Object,
  },
  data() {
    return {
      isShow: this.dialogVisible,
      jsPlumbNode: null,
      instanceOptions: {
        Anchors: ['RightMiddle', 'LeftMiddle'],
        Container: 'jsPlumb-content',
        Connector: ['Straight'],
        DragOptions: { cursor: 'crosshair', zIndex: 99999 },
        PaintStyle: {
          stroke: '#00c2de',
          strokeWidth: 1,
          outlineStroke: 'transparent',
          outlineWidth: 5,
          zIndex: 99,
        }, //配置自己拖拽小点的时候连接线的默认样式
        HoverPaintStyle: { stroke: '#33cee5', zIndex: 101 }, //线的样式
        Endpoint: ['Dot', { radius: 4, cssClass: 'endpoint_dotStyle' }], //这个是控制连线终端那个小点的半径
        EndpointStyle: {
          fill: '#00c2de',
          outlineStroke: 'transparent',
          outlineWidth: 5,
        }, //这个是控制连线终端那个小点的样式
        EndpointHoverStyle: { fill: '#33cee5' }, //这个是控制连线终端那个小点的样式
        ConnectionOverlays: [['Arrow', { width: 10, length: 10, location: 1 }]],
        ConnectionsDetachable: false, // 拖动创建的连线，是否可再次拖动使连接断开
      },
      connectOptions: {
        //线的样式
        isSource: true,
        isTarget: true,
        anchor: 'Continuous',
        anchors: ['RightMiddle', 'LeftMiddle'],
      },
      sourceOptions: {
        // 设置可以拖拽的类名，只要鼠标移动到该类名上的DOM，就可以拖拽连线
        filter: '.flow-node-drag',
        filterExclude: false,
        allowLoopback: false,
        maxConnections: 1,
        anchors: ['RightMiddle'],
        isSource: true,
        isTarget: false,
      },
      targetOptions: {
        // 设置可以拖拽的类名，只要鼠标移动到该类名上的DOM，就可以拖拽连线
        filter: '.flow-node-drag',
        filterExclude: false,
        allowLoopback: false,
        maxConnections: 1,
        anchors: ['LeftMiddle'],
        isSource: false,
        isTarget: true,
      },
      sourceTable: [],
      targetTable: [],
      connectMapping: [],
      connectMappingMark: [],
      detailData: {},
      sourceSize: 0,
      targetSize: 0,
      dialogLoading: false,
    }
  },
  watch: {
    dialogVisible(val) {
      this.isShow = val
      if (val) {
        this.initData()
      }
    },
  },
  methods: {
    // 初始化数据
    initData() {
      let _this = this,
        params = {
          resId: _this.datasetDetectInfo.resId,
          projectName: _this.datasetDetectInfo.projectName,
          tableNameEn: _this.datasetDetectInfo.tableNameEn,
          protocolCode: _this.datasetDetectInfo.protocolCode,
          sourceName: _this.datasetDetectInfo.sourceName,
          objectName: _this.datasetDetectInfo.objectName,
          matchInfo: _this.datasetDetectInfo.matchInfo,
          fieldInfoList: _this.datasetDetectInfo.fieldInfoList,
        }
      _this.dialogLoading = true
      return new Promise((resolve, reject) => {
        getDatasetDetectMapping(params)
          .then((response) => {
            resolve(response)
            _this.dialogLoading = false
            let data = response.data
            this.detailData = data
            this.sourceTable = data.sourceFieldList
            this.targetTable = data.targetFieldList
            this.connectMapping = JSON.parse(data.sourceTargetMapping)
            this.connectMapping.forEach((item) => {
              let sourceId = item.sourceField + '$source'
              let targetId = item.targetField + '$target'
              this.connectMappingMark.push({
                sourceField: sourceId,
                targetField: targetId,
              })
            })
            this.$nextTick(() => {
              this.jsPlumbFunc()
            })
          })
          .catch((error) => {
            _this.dialogLoading = false
            reject(error)
          })
      })
    },
    // 保存
    saveMapping() {
      return new Promise((resolve, reject) => {
        saveDatasetDetectMappingDetail(this.detailData)
          .then((response) => {
            resolve(response)
            this.detailData = response.data
            this.sendMessage('保存成功', 'success')
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 导出
    exportMapping() {
      let param = {
        resId: this.datasetDetectInfo.resId,
        projectName: this.datasetDetectInfo.projectName,
        tableNameEn: this.datasetDetectInfo.tableNameEn,
        protocolCode: this.datasetDetectInfo.protocolCode,
        sourceName: this.datasetDetectInfo.sourceName,
        objectName: this.datasetDetectInfo.objectName,
        matchInfo: this.datasetDetectInfo.matchInfo,
        fieldInfoList: this.datasetDetectInfo.fieldInfoList,
      }
      return new Promise((resolve, reject) => {
        exportDatasetDetectMapping(param)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName = '数据集标准探查映射关系.xlsx'
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href)
            document.body.removeChild(elink)
            this.sendMessage('导出成功', 'success')
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 提示语
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
      })
    },
    // JsPlumb 初始化
    jsPlumbFunc() {
      jsPlumb.setContainer(document.getElementById('jsPlumb-content'))
      this.jsPlumbNode = jsPlumb.getInstance(this.instanceOptions)
      this.$nextTick(() => {
        this.jsPlumbScrollTop()
        this.jsPlumbInit()
      })
    },
    // jsPlumb scrollTop设为0
    jsPlumbScrollTop() {
      let scrolltop =
        document.getElementsByClassName('jsPlumb-content')[0].scrollTop
      if (scrolltop > 0) {
        document.getElementsByClassName('jsPlumb-content')[0].scrollTop = 0
      }
    },
    jsPlumbInit() {
      let vm = this
      vm.jsPlumbNode.ready(() => {
        vm.jsPlumbNode.setSuspendDrawing(false, true)
        vm.jsPlumbNode.repaintEverything()
        // 初始化节点和连线
        vm.$nextTick(() => {
          vm.loadFlow()
        })
        vm.jsPlumbNode.bind('beforeDrop', function (evt) {
          return false
        })
      })
    },
    loadFlow() {
      let vm = this
      // 初始化输入锚点
      vm.sourceTable.forEach((item) => {
        let sourceId = item.fieldName + '$source'
        let flag = vm.connectMappingMark.some(
          (connetItem) => connetItem.sourceField == sourceId
        )
        if (!flag) return
        vm.jsPlumbNode.makeSource(sourceId, vm.sourceOptions)
        vm.jsPlumbNode.addEndpoint(sourceId, vm.sourceOptions)
      })
      // 初始化输出锚点
      vm.targetTable.forEach((item) => {
        let targetId = item.fieldName + '$target'
        let flag = vm.connectMappingMark.some(
          (connetItem) => connetItem.targetField == targetId
        )
        if (!flag) return
        vm.jsPlumbNode.makeTarget(targetId, vm.targetOptions)
        vm.jsPlumbNode.addEndpoint(targetId, vm.targetOptions)
      })
      // 初始化连线
      vm.connectMappingMark.forEach((item) => {
        vm.jsPlumbNode.connect(
          Object.assign({}, vm.connectOptions, {
            uuids: [item.sourceField, item.targetField], //根据uuid进行连接
            source: item.sourceField,
            target: item.targetField,
          })
        )
      })
    },
    // 标准是否匹配源数据类型
    isMatchType(field) {
      let flag = false
      let sourceList = []
      this.connectMapping.forEach((item) => {
        if (item.targetField == field.fieldName) {
          sourceList.push(item)
        }
      })
      if (sourceList.length == 0) {
        return false
      }
      let sourceItemList = []
      sourceList.forEach((item) => {
        let sourceItem = this.sourceTable.find(
          (connetItem) => connetItem.fieldName == item.sourceField
        )
        if (null != sourceItem) {
          sourceItemList.push(sourceItem)
        }
      })
      sourceItemList.forEach((item) => {
        if (item.type != field.type) {
          flag = true
          return
        }
      })
      return flag
    },
    // 标准是否匹配源数据长度
    isMatchLength(field) {
      let flag = false
      let sourceList = []
      this.connectMapping.forEach((item) => {
        if (item.targetField == field.fieldName) {
          sourceList.push(item)
        }
      })
      if (sourceList.length == 0) {
        return false
      }
      let sourceItemList = []
      sourceList.forEach((item) => {
        let sourceItem = this.sourceTable.find(
          (connetItem) => connetItem.fieldName == item.sourceField
        )
        if (null != sourceItem) {
          sourceItemList.push(sourceItem)
        }
      })
      sourceItemList.forEach((item) => {
        if (item.length != field.length) {
          flag = true
          return
        }
      })
      return flag
    },
    closeDialog() {
      this.jsPlumbNode && this.jsPlumbNode.reset()
      this.isShow = false
      this.$emit('update:dialogVisible', false)
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 360
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.field-benchmarking {
  .concat-point {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    display: inline-block;
    background: #00c2de;
  }
  .concat-div {
    float: left;
    width: 38%;
    height: 1px;
    margin-top: 8px;
    position: relative;
    text-align: center;
    border: 0.2px solid #00c2de;
  }
  .concat-left {
    width: 31%;
    position: relative;
    text-align: right;
    float: left;
    color: #00c2de;
  }
  .concat-right {
    width: 31%;
    position: relative;
    text-align: left;
    float: right;
    color: #00c2de;
  }
  .concat-line {
    position: absolute;
    display: inline-block;
    top: -8px;
    left: 40%;
  }
  .el-col-12 {
    text-align: center;
  }
  .jsPlumb-container {
    padding-top: 15px;
    .ultable {
      display: block;
      width: 100%;
      height: 100%;
      padding: 0;
      margin: 0;
      list-style-type: none;
      border-left: 1px solid #dfdee4;
      border-bottom: 1px solid #dfdee4;
      box-sizing: border-box;
      li {
        width: 100%;
        height: 36px;
        line-height: 36px;
        color: #aaaaaa;
        border-top: 1px solid #dfdee4;
        border-right: 1px solid #dfdee4;
        box-sizing: border-box;
        div {
          float: left;
          padding: 0 3px;
          text-align: center;
          border-right: 1px solid #dfdee4;
          box-sizing: border-box;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
          &:last-child {
            border-right: none;
          }
        }
        &:nth-child(1) {
          text-align: center;
          height: 36px;
          line-height: 36px;
          background-color: #efeff3;
          color: #333;
          font-size: 14px;
        }
      }
    }
    .source_table li {
      div {
        width: calc((100% - 50px) / 4);
        height: 36px;
        &:nth-of-type(1) {
          width: 50px;
        }
      }
    }

    .target_table li {
      div {
        width: calc((100% - 50px) / 5);
        height: 36px;
        &:nth-of-type(1) {
          width: 40px;
        }
      }
    }
    .target_table .not-match-class {
      color: #00c2de;
    }
    :deep(.endpoint_dotStyle){
      cursor: pointer !important;
    }
    :deep(.jtk-connector.jtk-hover){
      cursor: pointer !important;
    }
  }
  .jsPlumb-content {
    height: 100%;
    padding: 0 10px;
    overflow: auto;
    .jtk-connected.connectName {
      div:nth-of-type(1) {
        color: #00c2de !important;
      }
    }
    .jtk-connected.connectId {
      div:nth-of-type(3) {
        color: #00c2de !important;
      }
    }
  }
}
</style>

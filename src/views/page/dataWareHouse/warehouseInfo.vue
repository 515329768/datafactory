<template>
  <div class="warehouse-info">
    <div class="tab-div" :class="isSurvey ? 'tab-div-mg20' : 'tab-div-mg10'">
      <el-button
        plain
        class="back-btn"
        size="small"
        @click="backCard"
        ><el-icon><Back /></el-icon>
      </el-button>
      <el-button
        class="tab-btn"
        :class="isSurvey ? 'tab-btn-active' : ''"
        size="small"
        @click="isSurvey = true"
        >仓库概况</el-button
      >
      <el-button
        class="tab-btn"
        :class="isSurvey ? '' : 'tab-btn-active'"
        size="small"
        @click="isSurvey = false"
        >数据列表</el-button
      >
    </div>
    <div class="info-div">
      <WarehouseSurvey
        ref="warehouseSurvey"
        v-if="isSurvey"
        v-bind="$attrs"
        :resourceId="resourceId"
        :resourceType="resourceType"
        :classify="classify"
        @editDataResource="editDataResource"
        @refreshResourceTree="refreshResourceTree"
        @getProjects="getProjects"
        @refreshIsLocal="refreshIsLocal"
      ></WarehouseSurvey>

      <WarehouseDataFtp
        v-else-if="classify && classify.indexOf('文本') != -1"
        v-bind="$attrs"
        :resourceId="resourceId"
        :resourceType="resourceType"
        :classify="classify"
        :isDataExchange="isDataExchange"
      ></WarehouseDataFtp>
      <WarehouseDataKafka
        v-else-if="
          classify &&
          classify.indexOf('消息队列') != -1 &&
          resourceType != 'rabbitmq'
        "
        v-bind="$attrs"
        :resourceId="resourceId"
        :resourceType="resourceType"
        :classify="classify"
        :isDataExchange="isDataExchange"
      ></WarehouseDataKafka>
      <WarehouseDataRedis
        v-else-if="resourceType == 'redis'"
        v-bind="$attrs"
        :resourceId="resourceId"
        :resourceType="resourceType"
        :classify="classify"
        :isDataExchange="isDataExchange"
      ></WarehouseDataRedis>
      <warehouseDataRabbitmq
        v-else-if="resourceType == 'rabbitmq'"
        v-bind="$attrs"
        :resourceId="resourceId"
        :resourceType="resourceType"
        :classify="classify"
        :isDataExchange="isDataExchange"
      ></warehouseDataRabbitmq>
      <WarehouseData
        ref="warehouseData"
        v-else
        v-bind="$attrs"
        :resourceId="resourceId"
        :resourceType="resourceType"
        :classify="classify"
        :projects="projects"
        :centerId="centerId"
        :isLocal="isLocal"
        :isDataExchange="isDataExchange"
      ></WarehouseData>
    </div>
  </div>
</template>

<script>
import WarehouseSurvey from './warehouseSurvey'
import WarehouseData from './warehouseData'
import WarehouseDataFtp from './warehouseDataFtp'

import WarehouseDataKafka from './warehouseDataKafka'
import WarehouseDataRedis from './warehouseDataRedis'
import warehouseDataRabbitmq from './warehouseDataRabbitmq'

import { isDataExchange } from '@/api/dataWarehouse/dataWarehouse'

export default {
  emits: ['refreshResourceTree', 'editDataResource'],
  data() {
    return {
      isSurvey: true,
      projects: [],
      centerId: '',
      isLocal: 0,
      isDataExchange: false,
    }
  },
  name: 'warehouseInfo',
  components: {
    WarehouseSurvey,
    WarehouseData,
    WarehouseDataFtp,
    WarehouseDataKafka,
    warehouseDataRabbitmq,
    WarehouseDataRedis,
  },
  props: {
    resourceId: String,
    resourceType: String,
    classify: String,
  },
  mounted() {
    this.getDataResourceVersion()
  },
  methods: {
    // 刷新托管标识
    refreshIsLocal(isLocal) {
      this.isLocal = isLocal
    },
    // 获取项目空间
    getProjects(info) {
      this.projects = info.projects
      this.centerId = info.centerId
    },
    // 刷新树形图
    refreshResourceTree(node) {
      this.$emit('refreshResourceTree', node)
    },
    // 编辑
    editDataResource(formData) {
      this.$emit('editDataResource', formData)
    },
    // 刷新
    refreshDataResource() {
      this.$refs.warehouseSurvey.refreshDataResource()
    },
    // 返回上级
    backCard() {
      let parentNodes = []
      this.findAllParent(
        this.$parent.treeData,
        { id: this.resourceId, type: 3 },
        parentNodes
      )
      let topParent = parentNodes.filter((item) => item.type == 1)
      this.$parent.$refs.dataSourceTree.setCurrentKey(topParent[0].id)
      this.$parent.handleNodeClick(topParent[0])
    },
    // 递归获取所有的上级节点
    findAllParent(treeData, node, parentNodes = [], index = 0) {
      let _this = this
      const fn = function (treeData, node, parentNodes) {
        if (!treeData || node.type == 1) {
          // console.log('祖父节点==', node)
          return
        }
        _this.getParentNode(treeData, node, parentNodes)
        let parentNode = parentNodes[index]
        fn(treeData, parentNode, parentNodes, ++index)
      }
      fn(treeData, node, parentNodes)
    },
    // 递归查找当前树节点的上级
    getParentNode(data, node, parentNodes) {
      let result = {}
      if (!data) return
      const fn = function (arr) {
        if (arr.children && arr.children.length > 0) {
          for (var j = 0; j < arr.children.length; j++) {
            let item = arr.children[j]
            if (item.id === node.id) {
              parentNodes.push(arr)
              return
            } else {
              fn(item)
            }
          }
        }
      }
      for (var i = 0; i < data.length; i++) {
        fn(data[i])
      }
    },
    // 是否是交换平台仓库版本，是则屏蔽探查注册对标
    getDataResourceVersion() {
      isDataExchange()
        .then((response) => {
          this.isDataExchange = response.data
        })
        .catch(() => {
          this.isDataExchange = false
        })
    },
  },
}
</script>

<style lang="scss" scoped>
.warehouse-info {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
  background-color: #fff;

  .tab-div {
    border-bottom: 1px solid #ddd;
    position: relative;
    flex-shrink: 0;

    .tab-btn {
      width: 70px;
      margin-left: 20px;
      padding: 14px 0px;
      border: none !important;
      border-radius: 0 !important;
      background-color: transparent !important;
      font-size: 14px;
    }
    .tab-btn-active {
      color: $mainColor !important;
      border-bottom: 2px solid $mainColor !important;
      background-color: transparent !important;
    }
    .back-btn {
      margin-right: 32px;
      font-size: 14px;
      transition: border-color 0.2s, color 0.2s;
      border: none;
      :deep(.el-icon) {
        margin-right: 4px;
        font-size: 15px;
        transition: transform 0.2s;
      }

      &:hover {
        color: $mainColor;
        border-color: $mainColor;
        :deep(.el-icon) {
          transform: translateX(-2px);
        }
      }
    }
  }
  .tab-div-mg10 {
    margin: 0px 18px 10px 18px;
  }
  .tab-div-mg20 {
    margin: 0px 18px 20px 18px;
  }
  .info-div {
    width: 100%;
    flex: 1;
    min-height: 0;
    position: relative;
    overflow: hidden;
  }
}
</style>

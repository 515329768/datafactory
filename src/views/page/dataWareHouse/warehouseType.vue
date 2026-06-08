<template>
  <div class="warehouse-type">
    <div v-for="(item, key) of pluginTypes" :key="key">
      <p>{{ key }}</p>
      <div class="type-list">
        <div
          class="type-item"
          :class="resourceType == innerKey ? 'type-item-active' : ''"
          v-for="(innerItem, innerKey) of item"
          :key="innerKey"
          @click="selectWarehouseType(innerKey)"
        >
          <div class="type-icon" :style="getIcon(innerItem)"></div>
          <span style="position: relative; bottom: 5px">{{ innerKey }}</span>
        </div>
        <div class="clearfix"></div>
      </div>
    </div>
  </div>
</template>

<script>
import { getResourcePluginTypes } from '@/api/dataWarehouse/dataWarehouse'
import { getLocalResourceTypes } from '@/api/dataWarehouse/dataWarehouse'
import BaseUrl from '@/utils/baseUrl'

export default {
  name: 'warehouseType',
  emits: ['nextStep'],
  data() {
    return {
      localResType: [],
      resourceType: '',
      isLocalDetail: '',
      pluginTypes: new Map(),
    }
  },
  created() {
    this._getResourcePluginTypes()
    this._getLocalResourceTypes()
  },
  methods: {
    // 图标
    getIcon(icon) {
      let style =
        'url(' + BaseUrl.dataresourceImgUrl + icon + ') center center no-repeat'
      return { background: style, backgroundSize: '100% 100%' }
    },
    // 数据仓库类型获取
    _getResourcePluginTypes() {
      return new Promise((resolve, reject) => {
        getResourcePluginTypes({})
          .then((response) => {
            resolve(response)
            this.pluginTypes = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 数据仓库类型获取
    _getLocalResourceTypes() {
      return new Promise((resolve, reject) => {
        getLocalResourceTypes({})
          .then((response) => {
            resolve(response)
            this.localResType = response.data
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
        showClose: true,
      })
    },
    // 类型选择
    selectWarehouseType(type) {
      this.resourceType = type
      this.isLocalDetail = this.localResType.indexOf(type) == -1 ? 1 : 2
      this.$emit('nextStep', this.resourceType, this.isLocalDetail)
    },
  },
}
</script>

<style lang="scss" scoped>
.warehouse-type {
  width: 100%;
  height: 100%;
  position: relative;
  p {
    margin: 10px 0px;
    font-weight: bold;
  }
  .type-list {
    position: relative;
    .type-item {
      width: 90px;
      height: 90px;
      text-align: center;
      float: left;
      cursor: pointer;
      span {
        font-size: 12px;
      }
      .type-icon {
        width: 50px;
        height: 50px;
        margin: 10px auto;
        background-color: #1dd3d5;
      }
    }
    .type-item:hover,
    .type-item-active {
      background-image: linear-gradient(-30deg, #f3f5f7 0%, #d0ebf2 100%);
      border-radius: 8px;
      box-shadow: 0 1px 5px #cbcccd;
    }
  }
}
</style>

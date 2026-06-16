<template>
  <div class="search-menu">
    <div>
      <el-input
        class="search-input"
        placeholder="请输入内容"
        size="small"
        clearable
        v-model.trim="inputValSearch"
        @keyup.enter.native="searchTree"
        :prefix-icon="ElIconSearch"
      ></el-input>
      <i
        class="iconfont refresh-icon i-refresh"
        title="刷新"
        @click="refreshTree"
        >&#xe62d;</i
      >
    </div>
    <div class="menu-tab">
      <el-tabs
        v-model="tabPosition"
        @tab-click="tabChange"
        style="height: 100%"
        :stretch="true"
      >
        <el-tab-pane
          v-for="(item, index) in tabData"
          :label="item.name"
          :name="item.name"
          :key="index"
          style="height: 100%"
        >
          <el-tree
            v-if="data.length > 0"
            ref="tree"
            class="custom-tree"
            :data="data"
            :props="defaultProps"
            :highlight-current="true"
            :expand-on-click-node="true"
            :node-key="nodeKey"
            :default-expanded-keys="idArr"
            @node-click="handleNodeClick"
            @node-expand="nodeExpand"
            :clientFilter="clientFilter"
            :filter-node-method="filterNode"
            :loading="loading"
          >
            <template #default="{ node }">
              <div class="tree-content">
              <img
                v-if="node.level == 1"
                src="@/assets/image/icon-datacenter.png"
                alt=""
                class="img-icon"
              />
              <el-tooltip
                class="item"
                effect="dark"
                :content="node.label"
                placement="top"
                v-if="node.isLeaf"
              >
                <span>{{ node.label }}</span>
              </el-tooltip>
              <span v-else>{{ node.label }}</span>
              <img
                v-show="node.showIcon === 1"
                :src="config"
                alt=""
                style="margin-left: 10px"
              />
              </div>
            </template>
          </el-tree>
          <div v-else class="no-tree">
            <el-empty
              :image-size="200"
              :image="getImageUrl('@/assets/image/notree.png')"
            ></el-empty>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import SearchInput from '@/components/df-search-input'
import config from '@/assets/image/config.png'
import noconfig from '@/assets/image/noconfig.png'
export default {
  data() {
    return {
      activeName: '',
      inputValSearch: '',
      refName: '',
      config,
      noconfig,
      tabPosition: '组织',
      defaultProps: {
        children: 'children',
        label: 'label',
      },
      ElIconSearch,
    }
  },
  name: 'searchMenu',
  components: {
    SearchInput,
  },
  props: {
    data: Array,
    idArr: Array,
    tabData: Array,
    loading: {
      type: Boolean,
      default: false,
    },
    clientFilter: {
      type: Boolean,
      default: false,
    },
    nodeKey: {
      type: String,
      default: 'id',
    },
    codeName: {
      type: String,
      default: '',
    },
    classifyType: {
      type: Number,
      default: 1, //组织: 1, 来源: 2,资源: 3,
    },
  },
  methods: {
    getImageUrl,
    handleNodeClick(data) {
      if (this.codeName && data.codeName == this.codeName) {
        this.$emit('nodeClickData', { codeName: '' }, 1)

        if (this.classifyType == 1) {
          const node = this.$refs.tree[0].getNode(data.codeName)
          this.$refs.tree[0].setCurrentNode(node, false)
        } else {
          const node = this.$refs.tree[1].getNode(data.codeName)
          this.$refs.tree[1].setCurrentNode(node, false)
        }
        return
      }

      this.$emit('nodeClickData', data, 1)
    },
    nodeExpand(data) {
      this.$emit('nodeExpand', data, 0)
    },
    //往父组件传值，传点击的是哪个分类
    tabChange(tab, event) {
      this.$emit('organizationTreeType', tab.label)
    },
    // 点击刷新按钮之后的效果
    refreshTree() {
      this.$emit('treeRefreshTree')
    },
    // 搜索
    searchTree() {
      // 前端过滤
      if (this.clientFilter) {
        if (this.tabPosition == '组织') {
          this.$refs.tree[0].filter(this.inputValSearch)
        } else if (this.tabPosition == '来源') {
          this.$refs.tree[1].filter(this.inputValSearch)
        }
      }
    },
    // 触发页面显示配置的筛选
    filterNode(value, data, node) {
      // 如果什么都没填就直接返回
      if (!value) return true
      // 如果传入的value和data中的label相同说明是匹配到了
      if (data.label.toUpperCase().indexOf(value.toUpperCase()) !== -1) {
        return true
      }
      // 否则要去判断它是不是选中节点的子节点
      return this.checkBelongToChooseNode(value, data, node)
    },
    // 判断传入的节点是不是选中节点的子节点
    checkBelongToChooseNode(value, data, node) {
      const level = node.level
      // 如果传入的节点本身就是一级节点就不用校验了
      if (level === 1) {
        return false
      }
      // 先取当前节点的父节点
      let parentData = node.parent
      // 遍历当前节点的父节点
      let index = 0
      while (index < level - 1) {
        // 如果匹配到直接返回
        if (parentData.data.label.indexOf(value) !== -1) {
          return true
        }
        // 否则的话再往上一层做匹配
        parentData = parentData.parent
        index++
      }
      // 没匹配到返回false
      return false
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.search-menu {
  min-width: 230px;
  height: 100%;
  padding-top: 26px;
  background: #fafafa;
  .search-input {
    width: calc(100% - 50px);
    margin: 0 10px;
  }
  .menu-tab {
    height: calc(100% - 32px);
    position: relative;
    overflow: scroll;
  }
  .i-refresh {
    color: #909399;
    cursor: pointer;
    font-size: 18px;
    &:hover {
      color: $mainColor;
      cursor: pointer;
    }
  }
  :deep(.el-tabs__header){
    padding: 0 15px;
  }
}
.custom-tree {
  height: 100%;
  padding-top: 15px;
  overflow-y: auto;
  font-size: 14px;
}
.no-tree {
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
:deep(.el-tabs__nav-wrap::after){
  background-color: #e0e0e9;
}
</style>

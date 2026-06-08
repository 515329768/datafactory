<template>
  <div class="wrapCon">
    <div class="top-search">
      <el-input
        placeholder="请输入数据名或英文"
        size="small"
        clearable
        v-model.trim="filterText"
        @keyup.enter.native="searchVal"
        :prefix-icon="ElIconSearch"
        style="margin-right: 5px"
      ></el-input>
      <img
        src="@/assets/image/jobCanvas/refresh.png"
        alt=""
        title="刷新"
        @click="refreshClick"
        style="cursor: pointer"
      />
    </div>
    <div class="tree-container" v-if="treeData.length > 0">
      <el-tree
        ref="nodeTree"
        class="tree"
        :filter-node-method="filterNode"
        :data="treeData"
        node-key="id"
        :props="defaultProps"
        :render-after-expand="true"
        :highlight-current="true"
        :default-expanded-keys="defaultExpanded"
        :default-expand-all="expandAll"
        @node-click="nodeClick"
        @node-contextmenu="rightClickTree"
        @node-expand="nodeExpand"
        @node-collapse="nodeCollapse"
      >
        <template #default="{ node }">
        <div
          class="custom-tree-node"
          @dblclick="dbClickTree(node.data.data, node.label, 0)"
        >
          <img
            v-if="node.level == 1"
            src="@/assets/image/jobCanvas/fileIcon.png"
            alt=""
            style="margin-right: 8px"
          />
          <span
            :class="['tree-text', node.level == 2 ? 'second-text' : '']"
            onselectstart="return false"
          >
            {{ node.label }}
          </span>
        </div>
        </template>
      </el-tree>
    </div>
    <div class="tree-container nodata" v-else>
      <el-empty
        :image-size="200"
        :image="getImageUrl('@/assets/image/notree.png')"
      ></el-empty>
    </div>
    <!-- tree 右键单击 出现菜单 -->
    <div id="rightMeau_job" v-show="meauVisible">
      <div @click="meauClick('open')">打开</div>
      <div @click="meauClick('edit')">编辑</div>
      <div @click="meauClick('remove')">删除</div>
      <div @click="meauClick('export')">导出</div>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import Cookies from 'js-cookie'
import { getjobTreeData } from '@/api/dataIntegration/jobCanvas'
export default {
  data() {
    return {
      filterText: '',
      defaultProps: { label: 'name', children: 'childNodes' },
      treeData: [],
      activeKey: '',
      defaultExpanded: [],
      expandAll: false,
      meauVisible: false,
      nodeRow: {},
      ElIconSearch,
    }
  },
  // watch: {
  //   filterText(val) {
  //     this.$refs.nodeTree.filter(val);
  //   }
  // },
  created() {
    this.getTreeData()
  },
  methods: {
    getImageUrl,
    getTreeData(type) {
      return new Promise((resolve, reject) => {
        getjobTreeData({})
          .then((response) => {
            resolve(response)
            if (type && type === 'refresh') {
              this.$message.success('刷新成功')
            }
            this.treeData = response.data
            this.$bus.emit('myjobTree', this.treeData)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    dbClickTree(data, label, type) {
      console.log(data, label, type)
      if (!data || data === '') return
      this.$emit('dbClickTree', data, label, type)
    },
    searchVal() {
      this.$refs.nodeTree.filter(this.filterText)
    },
    refreshClick() {
      this.filterText = ''
      this.getTreeData('refresh')
    },
    // 打开目录
    nodeExpand(data, node, store) {
      let index = this.defaultExpanded.indexOf(data.id)
      if (index === -1) {
        this.defaultExpanded.push(data.id)
      }
    },
    //关闭目录
    nodeCollapse(data, node, store) {
      let collapseArr = data.childNodes.map((item) => item.id) || []
      collapseArr.push(data.id)
      collapseArr.forEach((item, index) => {
        this.defaultExpanded = this.defaultExpanded.filter((item2) => {
          return item != item2
        })
      })
    },
    filterNode(val, data) {
      if (!val) return true
      return (
        data.name.indexOf(val.toUpperCase()) !== -1 ||
        data.name.indexOf(val.toLowerCase()) !== -1
      )
    },
    // 单击点击事件
    nodeClick(data, node, c) {
      this.meauVisible = false
    },
    // 右键tree
    rightClickTree(event, data, node, self) {
      this.meauVisible = false
      let sidebarStatus = Cookies.get('sidebarStatus') // 左侧菜单sidebar是否展开
      // console.log(event, data, node, self)
      if (data.data == null) {
        return false
      }
      this.nodeRow = node.data
      this.meauVisible = true
      this.$nextTick(() => {
        let ele = document.getElementById('rightMeau_job')
        // 判断鼠标点击的位置(event.clientX, event.clientY)
        // console.log(event.clientX)
        let menuInfo = {
          width: document.getElementById('rightMeau_job').offsetWidth,
          height: document.getElementById('rightMeau_job').offsetHeight,
        }
        // console.log("menuInfo:", menuInfo.width)
        let windowInfo = {
          width: window.innerWidth,
          height: window.innerHeight,
        }
        // console.log("windowInfo:", windowInfo.width)
        if (event.clientY + menuInfo.height > windowInfo.height) {
          ele.style.top = windowInfo.height - menuInfo.height - 150 + 'px'
        } else {
          ele.style.top = `${event.clientY - 150}px`
        }
        if (event.clientX + menuInfo.width > windowInfo.width) {
          ele.style.left = windowInfo.width - menuInfo.width + 'px'
        } else {
          ele.style.left =
            sidebarStatus == 0
              ? `${event.clientX - 54 + 10}px`
              : `${event.clientX - 210 + 10}px`
        }
      })
      document.addEventListener('click', this.removeListener)
    },
    removeListener() {
      this.meauVisible = false
    },
    meauClick(type) {
      this.$emit('meauClick', type, this.nodeRow, 0)
    },
  },
}
</script>

<style lang="scss" scoped>
.wrapCon {
  height: 100%;
  padding: 0 4px 0 8px;
  box-sizing: border-box;
}
.top-search {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding: 10px 8px;
  .el-button {
    color: #00c2de;
    &:hover {
      opacity: 0.5;
    }
    &:active {
      opacity: 0.5;
    }
  }
}
.tree-container {
  height: calc(100% - 52px);
}
.nodata {
  display: flex;
  align-items: center;
  padding: 10px 0 0 8px;
}
.custom-tree-node {
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
}
.tree-text {
  line-height: 14px;
}
.second-text {
  padding-left: 4px;
}
// el-tree
:deep(.el-tree){
  height: 100%;
  padding-right: 4px;
  overflow: scroll;
}
:deep(.el-tree-node__content){
  height: 32px;
  color: #333333;
  margin-bottom: 4px;
  border-radius: 4px;
  &:hover {
    background-color: #7fe0ee;
    color: #ffffff;
  }
}

  .el-tree--highlight-current
  .el-tree-node.is-current
  > .el-tree-node__content {
  background-color: #7fe0ee;
  color: #ffffff;
}
:deep(.expanded.el-tree-node__expand-icon.el-icon-caret-right){
  color: #ffffff;
}
:deep(.el-tree-node__expand-icon.el-icon-caret-right:not(.is-leaf)){
  color: #ffffff;
}
:deep(.el-tree.tree > .el-tree-node > .el-tree-node__content){
  height: 36px;
  background-color: #00c2de;
  color: #ffffff;
}
:deep(.el-tree-node__expand-icon){
  position: absolute;
  right: 4%;
}
:deep(.el-icon-caret-right:before){
  content: '\E6E0';
}
:deep(.custom-tree-node){
  padding-left: 20px;
}

#rightMeau_job {
  background-color: #fff;
  z-index: 9999 !important;
  padding: 0 10px;
  border-radius: 4px;
  border: 1px solid #cccccc;
  position: absolute;
  div {
    width: 40px;
    text-align: left;
    padding-left: 4px;
    line-height: 26px;
    cursor: pointer;
    border-bottom: 1px solid #cccccc;
    &:hover {
      color: #000;
    }
    &:last-child {
      border-bottom: none;
    }
  }
}
</style>

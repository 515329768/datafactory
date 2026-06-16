<template>
  <div class="cont-menu">
    <div class="search-wrap">
      <el-input
        placeholder="请输入内容"
        size="small"
        :prefix-icon="ElIconSearch"
        v-model.trim="filterText"
        v-on:keyup.13="searchTreeData(filterText)"
      >
        <template #append><el-button
 size="small"
 class="search-btn"
 @click="searchTreeData(filterText)"
>
          搜索
        </el-button></template>
      </el-input>
    </div>
    <div class="cont-tab" style="border-right: 1px solid rgb(223, 225, 229)">
      <el-tree
        class="filter-tree"
        style="
          background: #fafbfc;
          height: 565px;
          overflow: auto;
          padding: 20px;
        "
        :data="treeData"
        node-key="id"
        :props="defaultProps"
        :default-expanded-keys="expandArr"
        :default-checked-keys="checkedArr"
        :highlight-current="true"
        :filter-node-method="filterNode"
        v-loading="loadingTree"
        :expand-on-click-node="false"
        ref="organizationTree"
        @node-click="handleNodeClick"
      >
        <template #default="{ node, data }">
          <span>
          <span style="font-size: 12px">{{ node.label }}</span
          ><!--<img style="margin-left:10px;" :src="config" alt="" />-->
          </span>
        </template>
      </el-tree>
    </div>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
import SearchInput from '@/components/df-search-input'
import config from '@/assets/image/config.png'
import noconfig from '@/assets/image/noconfig.png'

import { findAllDataResource, refreshAllDataResource } from '@/api/common'

export default {
  data() {
    return {
      filterText: '',
      config,
      noconfig,
      tabData: [
        { name: '组织', value: 'organization' },
        { name: '来源', value: 'origin' },
        //{name: '资源', value: 'resource'} //资源暂时不要
      ],
      defaultProps: {
        children: 'children',
        label: 'label',
      },
      searchList: [],
      loading: false,
      loadingTree: false,
      treeData: [],
      activeName: 'organization',
      tabType: 'organization',
      //展开
      expandArr: [],
      //选择
      checkedArr: [],
      ElIconSearch,
    }
  },
  name: 'searchMenuDataquality',
  components: {
    SearchInput,
  },
  props: {
    type: String, //本地数据或是接入数据
  },
  created() {
    setTimeout(() => {
      if (sessionStorage.getItem('levelIDkey')) {
        let levelIDkey = sessionStorage.getItem('levelIDkey')
        this.expandArr = []
        this.checkedArr = []
        this.expandArr.push(levelIDkey)
        this.checkedArr.push(levelIDkey)
        this.$refs[`${this.tabType}Tree`].setCurrentKey(levelIDkey) //高亮
      }
    }, 1000)
  },
  mounted() {
    // let _this = this
    // console.log("进入组织初始化")
    // if(sessionStorage.getItem('firstLevel')){
    //   _this.activeName = 'organization'
    //   _this.handleTab('organization' ,'','clear')
    // } else{//从store中获取本次的
    // _this.activeName = 'organization'
    // _this.handleTab('organization' ,'','clear')
    //  this.getTreeData(this.activeName);
    // }
  },
  methods: {
    init() {
      console.log('进入组织初始化')
      this.activeName = 'organization'
      this.handleTab('organization', '', 'clear')
    },
    handleNodeClick(data, node) {
      //处理组织分类下的节点动作
      this.$emit('treeTable', data, node, this.tabType) //请求父组件的treeTable
      let firstLevel = '',
        secondLevel = '',
        dataResourceName = '',
        sourceID = '',
        sourceIDkey = '',
        tabType = '',
        levelIDkey = ''

      sessionStorage.removeItem('tabType')
      sessionStorage.removeItem('firstLevel')
      sessionStorage.removeItem('secondLevel')
      sessionStorage.removeItem('dataResourceName')
      sessionStorage.removeItem('sourceID')
      sessionStorage.removeItem('sourceIDkey')
      sessionStorage.removeItem('levelIDkey')
      if (data.level === 0) {
        firstLevel = data.label
        levelIDkey = data.id
      } else if (data.level === 1) {
        firstLevel = node.data.parent
        secondLevel = data.label
        levelIDkey = data.id
      } else if (data.level === 2) {
        firstLevel = node.parent.data.parent
        secondLevel = node.data.parent
        dataResourceName = data.label
        sourceID = data.sourceID
        sourceIDkey = data.id
        levelIDkey = data.id
      }
      tabType = this.tabType
      this.$store.dispatch('getTreeData', {
        firstLevel,
        secondLevel,
        dataResourceName,
        sourceID,
        sourceIDkey,
        tabType,
        levelIDkey,
      })
      //告诉父组件，当前点击的是哪个节点
      this.$emit('getCurrentNode', node)
    },
    handleOriginNodeClick(data, node) {
      //处理来源分类下的点击动作
      let firstLevel = '',
        secondLevel = '',
        thirdLevel,
        fourthLevel = '',
        fifthLevel = '',
        dataResourceName = '',
        sourceID = '',
        sourceIDkey = '',
        tabType = '',
        levelIDkey = ''

      sessionStorage.removeItem('tabType')
      sessionStorage.removeItem('firstLevel')
      sessionStorage.removeItem('secondLevel')
      sessionStorage.removeItem('thirdLevel')
      sessionStorage.removeItem('fourthLevel')
      sessionStorage.removeItem('dataResourceName')
      sessionStorage.removeItem('sourceID')
      sessionStorage.removeItem('sourceIDkey')
      sessionStorage.removeItem('levelIDkey')

      //获取此节点下所有的sourceID
      sourceID = this.getNodeSourceID(data)
      dataResourceName = sourceID //表中文名
      sourceIDkey = data.id
      levelIDkey = data.id
      //寻找一级节点
      tabType = 'origin'
      this.$store.dispatch('getTreeData', {
        firstLevel,
        secondLevel,
        dataResourceName,
        sourceID,
        sourceIDkey,
        tabType,
        levelIDkey,
      })
    },

    getNodeSourceID(data) {
      let result = ''
      if (
        data.children.length == 0 &&
        data.sourceID != null &&
        data.sourceID != ''
      ) {
        //如果是叶节点并且sourceID不为空,拼接sourceID
        result += "'" + data.sourceID + "',"
      } else {
        //继续扫描子节点
        for (let i = 0; i < data.children.length; i++) {
          result += this.getNodeSourceID(data.children[i])
        }
      }
      return result
    },

    getOriginTableInfo(data) {
      //点击数据库名称节点,获取用户名和表名信息
      let nodeID = data.id
      let params = {
        nodeID: nodeID,
      }
      return new Promise((resolve, reject) => {
        findAllDataResource(params)
          .then((response) => {
            this.treeData = []
            _this.loadingTree = false
            _this.$emit('refreshTreeData')
            _this.treeData = _this.getTree(response.data)
            resolve(response)
          })
          .catch((error) => {
            _this.loadingTree = false
            reject(error)
          })
      })
    },

    filterNode(value, data) {
      if (!value) return true
      return data.label.indexOf(value) !== -1
    },
    getTreeData(type) {
      console.log('-----------organization-----------')
      console.log('type:' + type)
      let _this = this
      let params = {
        type: type ? type : 'organization',
      }
      _this.loadingTree = true
      return new Promise((resolve, reject) => {
        findAllDataResource(params)
          .then((response) => {
            this.treeData = []
            _this.loadingTree = false
            _this.$emit('refreshTreeData')
            _this.treeData = _this.getTree(response.data)
            resolve(response)
          })
          .catch((error) => {
            _this.loadingTree = false
            reject(error)
          })
      })
    },
    refreshTreeData() {
      let params = {
        type: this.tabType,
      }
      this.loadingTree = true
      return new Promise((resolve, reject) => {
        refreshAllDataResource(params)
          .then((response) => {
            this.treeData = []
            this.loadingTree = false
            this.treeData = this.getTree(response.data)
            sessionStorage.removeItem('firstLevel')
            sessionStorage.removeItem('secondLevel')
            sessionStorage.removeItem('dataResourceName')
            sessionStorage.removeItem('sourceID')
            sessionStorage.removeItem('sourceIDkey')
            sessionStorage.removeItem('levelIDkey')
            this.$emit('refreshTreeData')
            resolve(response)
          })
          .catch((error) => {
            this.loadingTree = false
            reject(error)
          })
      })
    },
    handleTab(tab, event, type) {
      let value = tab.label ? this.switchValue(tab.label) : tab
      this.tabType = value
      sessionStorage.setItem('tabType', value)

      if (!type) {
        sessionStorage.removeItem('firstLevel')
        sessionStorage.removeItem('secondLevel')
        sessionStorage.removeItem('dataResourceName')
        sessionStorage.removeItem('sourceID')
        sessionStorage.removeItem('sourceIDkey')
        sessionStorage.removeItem('levelIDkey')
        this.expandArr = []
        this.checkedArr = []
      }

      this.getTreeData(value)
    },
    switchValue(name) {
      return this.tabData.find((item) => item.name === name).value
    },
    searchTreeData(val) {
      this.$refs[`${this.tabType}Tree`].filter(val)
    },
    getTree(data, level = 0) {
      return data.map((item, index) =>
        item.children && item.children.length > 0
          ? {
              ...item,
              id: `${this.tabType}_${item.label}_${level}_${index}`,
              children: this.getTree(item.children, level + 1),
            }
          : {
              ...item,
              id: `${this.tabType}_${item.label}_${level}_${index}`,
            }
      )
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.cont-menu {
  width: 260px;
  /*height: 100%;*/
  padding-top: 18px;
  background: #fafbfc;
  .search-wrap {
    padding: 0 10px;
    width: 100%;
    .search-btn {
      height: 32px;
      @include transitionBg;
      border-radius: 2px;
      border-left: 0;
      &:hover {
        @include hoverTransitionBg;
      }
    }
  }
  .cont-tab {
    height: calc(100% - 40px);
    position: relative;
    background: #fafbfc;
    .i-refresh {
      position: absolute;
      top: 9px;
      right: 10px;
      color: #909399;
      cursor: pointer;
      font-size: 18px;
    }
  }
}
</style>

<style lang="scss">
.el-tabs {
  .el-tabs__content {
    height: calc(100% - 35px);
    overflow-y: auto;
  }
}
.treeIcon {
  //用于树形图的自定义图标
}
</style>

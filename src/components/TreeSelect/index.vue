<template>
  <div class="app-container" style="padding: 0px 10px">
    <el-select
      :ref="selectRef"
      v-model="selectValue"
      style="width: 100%"
      v-bind="$attrs"
      @clear="clearSelectInput"
    >
      <div class="plr-10">
        <el-input
          class="mb-m"
          placeholder="输入关键字进行过滤"
          v-model="filterText"
          clearable
          v-if="filterable"
        >
        </el-input>
        <el-option
          v-for="item in dataOptions"
          :key="item.value"
          :label="showAllLevels ? item.bakLabel : item.label"
          :value="showAllLevels ? item.bakValue : item.value"
          style="display: none"
        />
        <el-tree
          class="main-select-el-tree"
          :ref="treeRef"
          :data="dData"
          :node-key="nodeKey"
          highlight-current
          :props="nodeProps"
          @node-click="handleNodeClick"
          :current-node-key="value"
          :expand-on-click-node="true"
          default-expand-all
          :filter-node-method="filterNode"
          disabled="notLeaf"
        />
      </div>
    </el-select>
  </div>
</template>

<script>
import cloneDeep from 'lodash/cloneDeep'

export default {
  props: {
    splitStr: {
      type: String,
      default: ',',
    },
    treeRef: {
      type: String,
      default: 'selecteltree',
    },
    selectRef: {
      type: String,
      default: 'selectRef',
    },
    value: {
      type: String,
      default: '',
    },
    data: {
      type: Array,
      default: () => [],
    },
    filterable: {
      type: Boolean,
      default: false,
    },

    showAllLevels: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      filterText: '',
    }
  },
  computed: {
    selectValue() {
      return this.value
    },
    nodeKey() {
      return this.showAllLevels ? 'bakValue' : 'value'
    },
    nodeProps() {
      return {
        children: 'children',
        label: 'label',
      }

      //  this.showAllLevels ? "bakLabel" :
    },
    dData() {
      let arr = cloneDeep(this.data)
      this.deepLeafFn(arr)

      console.log(arr, 'arrr===arr')
      return arr
    },

    dataOptions() {
      let arr = this.formatData(this.data)
      return arr
    },
  },
  watch: {
    filterText(val) {
      this.$refs[this.treeRef].filter(val)
    },
  },
  methods: {
    deepLeafFn(organs) {
      const deepFn = (organs, obj) => {
        const { bakLabel, bakValue } = obj

        organs.forEach((item) => {
          const newLabel = bakLabel ? bakLabel + '/' + item.label : item.label
          const newValue = bakValue
            ? bakValue + this.splitStr + item.value
            : item.value

          item.bakLabel = newLabel
          item.bakValue = newValue

          if (item.children && item.children.length > 0) {
            item.notLeaf = true

            deepFn(item.children, { bakLabel: newLabel, bakValue: newValue })
          } else {
            item.notLeaf = false
          }
        })
      }
      const obj = { bakLabel: '', bakValue: '' }

      deepFn(organs, obj)
    },
    getNodeLabel() {
      const sItem = this.showAllLevels
        ? this.dataOptions.find((item) => item.bakValue === this.value)
        : this.dataOptions.find((item) => item.value === this.value)

      return sItem
    },
    filterNode(value, data) {
      if (!value) return true
      return data.label.indexOf(value) !== -1
    },
    // 递归遍历数据 获取select下拉框
    formatData(data) {
      const obj = { bakLabel: '', bakValue: '' }
      let options = []

      const formatDataRecursive = (data, obj) => {
        const { bakLabel, bakValue } = obj
        data.forEach((item) => {
          const newLabel = bakLabel ? bakLabel + '/' + item.label : item.label
          const newValue = bakValue
            ? bakValue + this.splitStr + item.value
            : item.value
          options.push({
            label: item.label,
            value: item.value,
            bakLabel: newLabel,
            bakValue: newValue,
          })
          if (item.children && item.children.length > 0) {
            formatDataRecursive(item.children, {
              bakLabel: newLabel,
              bakValue: newValue,
            })
          }
        })
      }
      formatDataRecursive(data, obj)

      return options
    },

    // 点击事件
    handleNodeClick(node) {
      const label = this.showAllLevels ? node.bakLabel : label
      const value = this.showAllLevels ? node.bakValue : value

      this.$emit('update:value', value, label, node)
      this.$refs[this.selectRef].blur()
    },
    // 清空事件
    clearSelectInput() {
      this.$emit('update:value', '')

      // 将当前选中的节点设置为 null
      this.$refs[this.treeRef].setCurrentKey(null)
    },
  },
}
</script>

<style scoped>
.app-container {
  width: 100%;
  box-sizing: border-box;
}

.main-select-el-tree .el-tree-node .is-current > .el-tree-node__content {
  font-weight: bold;
  color: #409eff;
}

.main-select-el-tree .el-tree-node.is-current > .el-tree-node__content {
  font-weight: bold;
  color: #409eff;
}

.plr-10 {
  padding: 0px 10px;
}
</style>

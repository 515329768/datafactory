<template>
  <div class="cpo-container" style="padding: 0px">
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
          size="small"
          placeholder="输入关键字进行过滤"
          v-model="filterText"
          clearable
          v-if="filterable"
        >
        </el-input>

        <el-option
          v-for="item in dataOptions"
          :key="item.value"
          :label="item.bakLabel"
          :value="item.value"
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
          :filter-node-method="filterNode"
        />
      </div>
    </el-select>
  </div>
</template>

<script>
import cloneDeep from 'lodash/cloneDeep'
// /**
//  * deepLeafFn  default-expand-all
//  * @param {Array} organs 机构数组
//  */

export default {
  props: {
    // checkStrictly 为true的时候 父子节点都可以选中  否则只能选子节点
    checkStrictly: {
      type: Boolean,
      default: false, //true的时候 父子节点都可以选中     false只能选子节点
    },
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
      type: Array || '',
      default: [],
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
      const isArrayValue = Array.isArray(this.value)
      let sValue = ''

      if (isArrayValue) {
        let arr = this.value.filter((item) => item)
        let len = arr.length
        sValue = len > 0 ? arr[len - 1] : ''
      } else {
        sValue = this.value
      }

      return sValue
    },
    nodeKey() {
      return this.showAllLevels ? 'bakValue' : 'value'
    },
    nodeProps() {
      return {
        children: 'children',
        label: 'label',
      }
    },
    dData() {
      let arr = cloneDeep(this.data)
      this.deepLeafFn(arr)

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
            item.disabled = !this.checkStrictly || item.disabled //true的时候 都可以选  false的时候 父节点不可以选

            deepFn(item.children, { bakLabel: newLabel, bakValue: newValue })
          } else {
            item.disabled = item.disabled || false // false的时候 只能选子节点
          }
        })
      }
      const obj = { bakLabel: '', bakValue: '' }

      deepFn(organs, obj)
    },
    getNodeLabel() {
      const sItem = this.dataOptions.find(
        (item) => item.value === this.selectValue
      )
      return sItem || { value: '' }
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
      if (node.disabled) {
        return
      }
      const label = this.showAllLevels ? node.bakLabel : node.label
      const value = node.bakValue.split(this.splitStr).filter((item) => item)

      this.$emit('change', value, label, node)
      this.$refs[this.selectRef].blur()
    },
    // 清空事件
    clearSelectInput() {
      this.$emit('change', [], '')
      // 将当前选中的节点设置为 null
      this.$refs[this.treeRef].setCurrentKey(null)
    },
  },
}
</script>

<style scoped>
.cpo-container {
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

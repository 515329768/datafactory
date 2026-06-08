<template>
  <el-dialog
    class="table-columns-dialog"
    title="节点分配"
    :model-value="dialogVisible"
    @update:model-value="$emit('update:dialogVisible', $event)"
    width="30%"
    @closed="closeDialog"
  >
    <div class="dialog-content">
      <el-tree
        :props="defaultProps"
        :data="treeData"
        :loading="loading"
        show-checkbox
        node-key="id"
        check-strictly
        ref="tree"
        @check="handleCheckChange"
      >
      </el-tree>
    </div>
    <template #footer><div class="dialog-footer">
      <el-button @click="closeDialog" size="small">取 消</el-button>
      <el-button
        type="primary"
        @click="handleSubmit"
        size="small"
        :loading="saveLoading"
        >确 定</el-button
      >
    </div></template>
  </el-dialog>
</template>

<script>
import { getOrganTree, updateOrganInfo } from '@/api/resourceManage/nodeManage'
import { deleteNullChildren } from '@/utils'

export default {
  name: 'dataCenter',
  components: {},
  props: {
    dialogVisible: {
      type: Boolean,
      default: false,
    },
    checkedRows: {
      type: Array,
      default: () => [],
    },
  },
  watch: {
    dialogVisible() {
      if (this.checkedRows.length === 1) {
        setTimeout(() => {
          this.initTree()
        }, 0)
      } else {
        this.checkedNodes = []
        this.$refs.tree && this.$refs.tree.setCheckedKeys([])
      }
    },
  },
  data() {
    return {
      defaultProps: {
        label: 'name',
        children: 'children',
      },
      loading: false,
      treeData: [],
      checkedNodes: [],
      saveLoading: false,
      nodeMgrParmas: {},
    }
  },
  created() {
    this.getOrganTreeFn()
  },
  methods: {
    initTree() {
      const { organInfo } = this.checkedRows[0]
      const checkedIds = organInfo.map((item) => item.organId)
      this.$refs.tree && this.$refs.tree.setCheckedKeys(checkedIds)
      const checkedArr = organInfo.map((item) => {
        return { id: item.organId, name: item.organName }
      })
      this.checkedNodes = checkedArr
    },
    getOrganTreeFn() {
      this.loading = true
      getOrganTree({ source: 'mh' })
        .then((res) => {
          const arr = res.data || []
          deleteNullChildren(arr)
          this.treeData = arr
        })
        .catch(() => {})
        .finally(() => {
          this.loading = false
        })
    },
    handleCheckChange(checkedNode, { checkedNodes }) {
      // check	当复选框被点击的时候触发	共两个参数，依次为：
      // 传递给 data 属性的数组中该节点所对应的对象、树目前的选中状态对象，
      // 包含 checkedNodes、checkedKeys、halfCheckedNodes、halfCheckedKeys 四个属性
      this.checkedNodes = checkedNodes
    },
    updateOrganInfoFn() {
      if (this.checkedNodes.length === 0) {
        this.$message.info('请先选择节点')
        return
      }
      this.saveLoading = true

      const checkedOrganInfo = this.checkedNodes.map((n) => {
        return {
          organId: n.id,
          organName: n.name,
        }
      })
      const nodeMgrParmas = this.checkedRows.map((item) => {
        const { organId, organName, ...retParmas } = item

        return {
          ...retParmas,
          organInfo: checkedOrganInfo,
        }
      })

      updateOrganInfo({
        nodeMgrList: nodeMgrParmas,
      })
        .then(() => {
          this.$message.success('分配节点成功')
          setTimeout(() => {
            this.$emit('sure')
          }, 200)
        })
        .catch()
        .finally(() => {
          this.saveLoading = false
        })
    },
    async handleSubmit() {
      try {
        await this.updateOrganInfoFn()
      } catch (e) {
        console.log(e)
      }
    },

    closeDialog() {
      this.$emit('close')
    },
  },
}
</script>

<style lang="scss" scoped>
.dialog-content {
  max-height: calc(100vh - 400px);
  overflow: auto;
}
</style>

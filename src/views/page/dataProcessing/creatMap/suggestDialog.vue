<template>
  <div class="promp-dialog">
    <el-dialog
      :model-value="isShow"
      width="760px"
      title="创建映射提示信息"
      @close="closeDialog"
      :close-on-click-modal="this.$store.state.dialogClose"
    >
      <div class="pro-wrapper mb-m">
        <div>
          <div class="item-content" style="display: flex">
            <div class="source-left" style="flex: 1">
              <div v-for="(item, index) in dialogObj.leftData" :key="index">
                {{ item.engName }}
              </div>
            </div>
            <span style="padding: 0 20px">-></span>
            <div class="source-right" style="flex: 1">
              <div v-for="(item, index) in dialogObj.rightData" :key="index">
                {{ item.engName }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div style="text-align: right">
        <el-button type="primary" @click="closeDialog" size="mini"
          >取 消</el-button
        >
        <el-button type="primary" @click="confirmDialog" size="mini"
          >确 定</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'prompDialog',
  props: {
    dialogVisible: {
      type: null
    },
    dialogObj: {
      type: null
    }
  },
  data() {
    return {
      isShow: false,
      type: '',
    }
  },
  watch: {
    dialogVisible(val) {
      this.isShow = val
    },
    // dialogType(val) {
    //   this.type = val;
    // },
  },
  created() {},
  mounted() {},
  methods: {
    confirmDialog() {
      this.isShow = false
      this.type = ''
      let iofGuidList = this.dialogObj.leftData.map((item1) => {
        return item1.guid
      })
      let oofGuidList = this.dialogObj.rightData.map((item1) => {
        return item1.guid
      })

      this.$parent.saveOrUpdateFieldMapping(iofGuidList, oofGuidList)
    },
    closeDialog() {
      this.isShow = false
      this.type = ''
      this.$emit('hideDialog', this.isShow)
    },
  },
}
</script>

<style lang="scss" scoped>
.pro-wrapper {
  max-height: 200px;
  overflow-y: auto;

  .item-content {
    padding-left: 10px;
    padding-bottom: 12px;
  }
}
.source-left {
  width: 45%;
  display: inline-block;
}
.source-right {
  width: 45%;
  display: inline-block;
}
</style>

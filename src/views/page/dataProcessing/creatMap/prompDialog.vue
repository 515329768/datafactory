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
        <div v-if="dialogObj.success.length > 0">
          <div class="pro-title mb-m">创建成功：</div>
          <div
            v-for="(item, index) in dialogObj.success"
            :key="index"
            class="item-content"
          >
            <span class="source-left">{{ item.sourceName }}</span>
            <span style="padding: 0 20px">-></span>
            <span class="source-right">{{ item.resourceName }}</span>
          </div>
        </div>
        <div v-if="dialogObj.error.length > 0">
          <div class="pro-title mb-m">创建失败：</div>
          <div
            v-for="(item, index) in dialogObj.error"
            :key="index"
            class="item-content"
          >
            <span class="source-left">{{ item.sourceName }}</span>
            <span style="padding: 0 20px">-></span>
            <span class="source-right">{{ item.resourceName }}</span>
          </div>
        </div>
        <div v-if="dialogObj.existed.length > 0">
          <div class="pro-title mb-m">已存在：</div>
          <div
            v-for="(item, index) in dialogObj.existed"
            :key="index"
            class="item-content"
          >
            <span class="source-left">{{ item.sourceName }}</span>
            <span style="padding: 0 20px">-></span>
            <span class="source-right">{{ item.resourceName }}</span>
          </div>
        </div>
        <div
          v-if="
            dialogObj.existed.length < 1 &&
            dialogObj.error.length < 1 &&
            dialogObj.success.length < 1
          "
        >
          <div>创建成功：0</div>
          <div style="padding: 5px 0">创建失败：0</div>
          <div>已存在：0</div>
        </div>
      </div>
      <div style="margin-top: 10px" v-if="type == 'mind'">
        注：对源、目标协议中相同数据元内部标识符的字段进行智能映射。
      </div>
      <template #footer><span class="dialog-footer">
        <!-- <el-button type="primary" @click="closeDialog">确 定</el-button> -->
        <el-button type="primary" @click="closeDialog">确 定</el-button>
      </span></template>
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
    },
    dialogType: {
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
    dialogType(val) {
      this.type = val
    },
  },
  created() {},
  mounted() {},
  methods: {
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
  .pro-title {
    color: #303133;
    font-size: 14px;
    font-weight: bold;
  }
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

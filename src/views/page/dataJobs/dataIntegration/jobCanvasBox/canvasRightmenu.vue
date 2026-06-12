<template>
  <div>
    <ul class="canvas-right-menu">
      <!-- <li @click="canvasMenuHandler('refresh')"><i class='el-icon-refresh'></i>刷新</li>
        <li class='line'></li> -->
      <li @click="canvasMenuHandler('edit')">
        <el-icon><el-icon-edit-outline /></el-icon>编辑
      </li>
      <li @click="canvasMenuHandler('save')">
        <el-icon><el-icon-collection /></el-icon>保存
      </li>
      <li v-if="taskTypeValue === 0" @click="canvasMenuHandler('check')">
        <el-icon><el-icon-circle-check /></el-icon>校验
      </li>
      <li class="line"></li>
      <li @click="canvasMenuHandler('paste')">
        <el-icon><el-icon-copy-document /></el-icon>粘贴
      </li>
      <li @click="canvasMenuHandler('multiselect')">
        <el-icon><el-icon-crop /></el-icon>框选
      </li>
      <li @click="canvasMenuHandler('clear')">
        <el-icon><el-icon-delete /></el-icon>清空
      </li>
      <li class="line"></li>
      <li @click="canvasMenuHandler('saveImg')">
        <el-icon><el-icon-picture-outline /></el-icon>另存为图片
      </li>
      <li v-if="taskTypeValue === 0" @click="canvasMenuHandler('template')">
        <el-icon><el-icon-edit /></el-icon>设为模板
      </li>
    </ul>
  </div>
</template>

<script>
import {
  Edit as ElIconEditOutline,
  Collection as ElIconCollection,
  CircleCheck as ElIconCircleCheck,
  CopyDocument as ElIconCopyDocument,
  Crop as ElIconCrop,
  Delete as ElIconDelete,
  Picture as ElIconPictureOutline,
  Edit as ElIconEdit,
} from '@element-plus/icons'
export default {
  components: {
    ElIconEditOutline,
    ElIconCollection,
    ElIconCircleCheck,
    ElIconCopyDocument,
    ElIconCrop,
    ElIconDelete,
    ElIconPictureOutline,
    ElIconEdit,
  },
  props: {
    taskType: {
      type: null
    }
  },
  data() {
    return {}
  },
  computed: {
    taskTypeValue() {
      return this.taskType
    },
  },
  methods: {
    canvasMenuHandler(val) {
      this.$emit('canvasMenuHandler', val)
    },
  },
}
</script>

<style lang="scss" scoped>
.canvas-right-menu {
  border: 1px solid #e2e2e2;
  border-radius: 4px;
  color: #545454;
  font-size: 12px;
  background-color: rgba(255, 255, 255, 0.9);
  padding: 10px 8px;
  box-shadow: rgb(174, 174, 174) 0px 0px 10px;
  li {
    width: 90px;
    height: 30px;
    padding-left: 5px;
    line-height: 30px;
    background-color: rgba(255, 255, 255, 0.9) !important;
    list-style: none;
    user-select: none;
    cursor: pointer;
    &.line {
      height: 1px;
      margin: 5px 0;
      background-color: #ccc !important;
    }
    i {
      margin-right: 5px;
    }
  }
}
</style>

<template>
  <div class="tool-left">
    <div class="graph-ops">
      <div
        v-if="taskTypeValue === 0"
        class="runPic"
        :class="jobStatusValue === 0 ? '' : 'disablePic'"
        @click="handleClick('run')"
      >
        <i></i>
        <span>运行</span>
      </div>
      <div
        v-if="taskTypeValue === 0"
        class="stopPic"
        :class="jobStatusValue === 1 ? '' : 'disablePic'"
        @click="handleClick('stop')"
      >
        <i></i>
        <span>终止</span>
      </div>
      <!-- <i style="font-size: 16px;" title="测试日志" @click="parentDom.testlogHandler">
          <img :src="getImageUrl('@/assets/image/jobCanvas/testlog.png')" alt="">
        </i> -->
      <i v-if="taskTypeValue === 0" class="separator"></i>
      <div
        class="undoPic"
        :class="isUndo ? '' : 'disablePic'"
        @click="handleClick('undo')"
      >
        <i></i>
        <span>撤销</span>
      </div>
      <div
        class="redoPic"
        :class="isRedo ? '' : 'disablePic'"
        @click="handleClick('redo')"
      >
        <i></i>
        <span>恢复</span>
      </div>
      <i class="separator"></i>
      <div class="selectPic" @click="handleClick('select')">
        <i></i>
        <span>框选</span>
      </div>
      <div class="deletePic" @click="handleClick('delete')">
        <i></i>
        <span>删除</span>
      </div>
      <!-- <div class="refreshPic" @click="handleClick('refresh')">
          <i></i>
          <span>刷新</span>
        </div> -->
      <span class="separator"></span>
      <div class="zoominPic" @click="handleClick('zoomin')">
        <i></i>
        <span>放大</span>
      </div>
      <div class="zoomoutPic" @click="handleClick('zoomout')">
        <i></i>
        <span>缩小</span>
      </div>
      <el-dropdown @command="parentDom.formatHandler">
        <div class="formatPic">
          <i></i>
          <span>布局</span>
        </div>
        <template #dropdown><el-dropdown-menu>
          <el-dropdown-item
            v-for="layoutType in parentDom.layoutTypeList"
            :command="layoutType"
            :key="layoutType.guid"
          >
            <!-- <svg class="icon" aria-hidden="true">
                <use :xlink:href="layoutType.icon"></use>
              </svg>&nbsp; -->
            {{ layoutType.label }}
          </el-dropdown-item>
        </el-dropdown-menu></template>
      </el-dropdown>
      <span class="separator"></span>
      <div class="savePic" @click="handleClick('save')">
        <i></i>
        <span>保存</span>
      </div>
      <div
        v-if="taskTypeValue === 0"
        class="templatePic"
        @click="handleClick('template')"
      >
        <i></i>
        <span>模板</span>
      </div>
      <div class="imgPic" @click="handleClick('pic')">
        <i></i>
        <span>图片</span>
      </div>
      <span class="separator"></span>
      <div class="editPic" @click="handleClick('edit')">
        <i></i>
        <span>编辑</span>
      </div>
      <div
        v-if="taskTypeValue === 0"
        class="checkPic"
        :class="nodesCount.length > 0 ? '' : 'disablePic'"
        @click="handleClick('check')"
      >
        <i></i>
        <span>校验</span>
      </div>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
export default {
  name: 'ToolbarEdit',
  props: {
    jobStatus: {
      type: null
    },
    taskType: {
      type: null
    }
  },
  data() {
    return {}
  },
  computed: {
    jobStatusValue() {
      return this.jobStatus
    },
    taskTypeValue() {
      return this.taskType
    },
    parentDom() {
      return this.$parent.$parent.$parent.$parent
    },
    isUndo() {
      return (
        this.parentDom.jobGraphHistory[this.parentDom.activeTab].historyIndex >
          0 &&
        this.parentDom.jobGraphHistory[this.parentDom.activeTab].historyIndex -
          (this.parentDom.jobGraphHistory[this.parentDom.activeTab].undoCount +
            1) >=
          0
      )
    },
    isRedo() {
      return (
        this.parentDom.jobGraphHistory[this.parentDom.activeTab].undoCount > 0
      )
    },
    nodesCount() {
      let { nodes } = this.$parent.$parent.$parent.$parent.getGraphData()
      return nodes
    },
  },
  created() {},
  methods: {
    getImageUrl,
    handleClick(type) {
      switch (type) {
        case 'run':
          if (this.jobStatusValue == 0) {
            this.$parent.$parent.$parent.$parent.testrunHandler()
          }
          break
        case 'stop':
          if (this.jobStatusValue == 1) {
            this.$parent.$parent.$parent.$parent.teststopHandler()
          }
          break
        case 'undo':
          this.$parent.$parent.$parent.$parent.undoHandler()
          break
        case 'redo':
          this.$parent.$parent.$parent.$parent.redoHandler()
          break
        case 'select':
          this.$parent.$parent.$parent.$parent.multiselectHandler()
          break
        case 'delete':
          this.$parent.$parent.$parent.$parent.deleteHandler()
          break
        case 'refresh':
          this.$parent.$parent.$parent.$parent.refreshHandler()
          break
        case 'zoomin':
          this.$parent.$parent.$parent.$parent.zoominHandler()
          break
        case 'zoomout':
          this.$parent.$parent.$parent.$parent.zoomoutHandler()
          break
        case 'save':
          this.$parent.$parent.$parent.$parent.saveHandler()
          break
        case 'template':
          this.$parent.$parent.$parent.$parent.settotemplateHandler()
          break
        case 'pic':
          this.$parent.$parent.$parent.$parent.savetoimageHandler()
          break
        case 'edit':
          this.$parent.$parent.$parent.$parent.editHandler()
          break
        case 'check':
          if (this.nodesCount.length > 0) {
            this.$parent.$parent.$parent.$parent.jobCheckHandler()
          }
          break
        default:
          break
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.icon {
  width: 15px;
  height: 15px;
  vertical-align: -0.15em;
  fill: currentColor;
  overflow: hidden;
}
.tool-left {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  margin: auto;
  background-color: #f0f2f8;
  box-shadow: 0px 0px 20px 0px rgba(0, 0, 0, 0.2);
  border-radius: 4px;
  user-select: none;
  z-index: 6;
  box-sizing: border-box;
  .graph-ops {
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    vertical-align: middle;
    padding: 0 10px 0 6px;
    & > div {
      margin-right: 5px;
      text-align: center;
      font-size: 12px;
      color: #606d8b;
      i {
        width: 20px;
        height: 20px;
        display: inline-block;
        vertical-align: middle;
        margin-left: 5px;
      }
      span {
        display: inline-block;
        height: 20px;
        line-height: 20px;
        vertical-align: middle;
        margin-left: 5px;
      }
      &:hover {
        color: #00c2de;
        cursor: pointer;
      }
    }
    .separator {
      height: 16px;
      margin: 0 10px;
      border-left: 1px solid #ffffff;
      border-right: 1px solid #9aabca;
      vertical-align: middle;
    }
  }
}
.runPic {
  i {
    background: url(@/assets/image/jobCanvas/run1.png) no-repeat center;
    background-size: 100% 100%;
  }
  &:hover i {
    background: url(@/assets/image/jobCanvas/run2.png) no-repeat center;
  }
}
.stopPic {
  i {
    background: url(@/assets/image/jobCanvas/stop1.png) no-repeat center;
    background-size: 100% 100%;
  }
  &:hover i {
    background: url(@/assets/image/jobCanvas/stop2.png) no-repeat center;
  }
}
.undoPic {
  i {
    background: url(@/assets/image/jobCanvas/undo1.png) no-repeat center;
    background-size: 100% 100%;
    height: 17px !important;
  }
  &:hover i {
    background: url(@/assets/image/jobCanvas/undo2.png) no-repeat center;
  }
}
.redoPic {
  i {
    background: url(@/assets/image/jobCanvas/redo1.png) no-repeat center;
    background-size: 100% 100%;
    height: 17px !important;
  }
  &:hover i {
    background: url(@/assets/image/jobCanvas/redo2.png) no-repeat center;
  }
}
.selectPic {
  i {
    background: url(@/assets/image/jobCanvas/select1.png) no-repeat center;
    background-size: 100% 100%;
    height: 16px !important;
  }
  &:hover i {
    background: url(@/assets/image/jobCanvas/select2.png) no-repeat center;
  }
}
.deletePic {
  i {
    background: url(@/assets/image/jobCanvas/delete1.png) no-repeat center;
    background-size: 100% 100%;
    height: 18px !important;
  }
  &:hover i {
    background: url(@/assets/image/jobCanvas/delete2.png) no-repeat center;
  }
}
.refreshPic {
  i {
    background: url(@/assets/image/jobCanvas/refresh1.png) no-repeat center;
    background-size: 100% 100%;
    width: 15px !important;
    height: 17px !important;
  }
  &:hover i {
    background: url(@/assets/image/jobCanvas/refresh2.png) no-repeat center;
  }
}
.zoominPic {
  i {
    background: url(@/assets/image/jobCanvas/zoomin1.png) no-repeat center;
    background-size: 100% 100%;
    width: 17px !important;
    height: 18px !important;
  }
  &:hover i {
    background: url(@/assets/image/jobCanvas/zoomin2.png) no-repeat center;
  }
}
.zoomoutPic {
  i {
    background: url(@/assets/image/jobCanvas/zoomout1.png) no-repeat center;
    background-size: 100% 100%;
    width: 17px !important;
    height: 18px !important;
  }
  &:hover i {
    background: url(@/assets/image/jobCanvas/zoomout2.png) no-repeat center;
  }
}
.formatPic {
  i {
    background: url(@/assets/image/jobCanvas/format1.png) no-repeat center;
    background-size: 100% 100%;
  }
  &:hover i {
    background: url(@/assets/image/jobCanvas/format2.png) no-repeat center;
  }
}
.savePic {
  i {
    background: url(@/assets/image/jobCanvas/save1.png) no-repeat center;
    background-size: 100% 100%;
  }
  &:hover i {
    background: url(@/assets/image/jobCanvas/save2.png) no-repeat center;
  }
}
.templatePic {
  i {
    background: url(@/assets/image/jobCanvas/template1.png) no-repeat center;
    background-size: 100% 100%;
  }
  &:hover i {
    background: url(@/assets/image/jobCanvas/template2.png) no-repeat center;
  }
}
.imgPic {
  i {
    background: url(@/assets/image/jobCanvas/pic1.png) no-repeat center;
    background-size: 100% 100%;
  }
  &:hover i {
    background: url(@/assets/image/jobCanvas/pic2.png) no-repeat center;
  }
}
.editPic {
  i {
    background: url(@/assets/image/jobCanvas/edit1.png) no-repeat center;
    background-size: 100% 100%;
  }
  &:hover i {
    background: url(@/assets/image/jobCanvas/edit2.png) no-repeat center;
  }
}
.checkPic {
  i {
    background: url(@/assets/image/jobCanvas/check1.png) no-repeat center;
    background-size: 100% 100%;
  }
  &:hover i {
    background: url(@/assets/image/jobCanvas/check2.png) no-repeat center;
  }
}
.runPic.disablePic i {
  background: url(@/assets/image/jobCanvas/run3.png) no-repeat center;
}
.stopPic.disablePic i {
  background: url(@/assets/image/jobCanvas/stop3.png) no-repeat center;
}
.undoPic.disablePic i {
  background: url(@/assets/image/jobCanvas/undo3.png) no-repeat center;
}
.redoPic.disablePic i {
  background: url(@/assets/image/jobCanvas/redo3.png) no-repeat center;
}
.checkPic.disablePic i {
  background: url(@/assets/image/jobCanvas/check3.png) no-repeat center;
}
.disablePic {
  cursor: not-allowed !important;
  color: #c7cbd8 !important;
  border-color: transparent !important;
}
</style>

<template>
  <div class="page">
    <div class="tree-bar">
      <div class="top-search">
        <el-input
          placeholder="请输入关键字搜索"
          size="small"
          clearable
          v-model.trim="filterText"
          @keyup.enter.native="searchVal"
          :prefix-icon="ElIconSearch"
          style="width: 210px"
        ></el-input>
      </div>
      <el-tree
        v-loading="loadingTree"
        ref="nodeTree"
        class="custom-tree"
        :data="treeData"
        :highlight-current="true"
        :props="defaultProps"
        node-key="value"
        @node-click="handleNodeClick"
        default-expand-all
        :check-strictly="true"
        :check-on-click-node="true"
        :expand-on-click-node="false"
        :filter-node-method="filterNode"
      >
        <template #default="{ node }">
          <div class="tree-content">
          <img
            v-if="node.level == 1"
            src="@/assets/image/icon-datacenter.png"
            alt
            class="img-icon"
          />
          <span :class="['tree-text', node.level == 2 ? 'second-text' : '']">{{
            node.label
          }}</span>
          </div>
        </template>
      </el-tree>
    </div>
    <div class="contain">
      <div class="main-content">
        <div>
          <div class="form-title">启用环节</div>
          <el-checkbox-group v-model="form.settingTache" class="have-checkbox">
            <el-checkbox label="dataAccess">数据接入</el-checkbox>
            <el-checkbox label="standardization">数据处理</el-checkbox>
            <el-checkbox label="dataStorage">数据入库</el-checkbox>
          </el-checkbox-group>
        </div>
        <div>
          <div class="form-title">告警阈值</div>
          <div class="have-checkbox lineheight32">
            <el-checkbox v-model="form.acceptCheck"></el-checkbox
            >&nbsp;异常数据告警阈值
          </div>
          <div class="no-checkbox lineheight32">
            数据异常量达到
            <el-input
              oninput="value=value.replace(/[^\d.]/g, '')"
              v-model="form.acceptErrorRate"
              :disabled="!form.acceptCheck"
              style="width: 60px"
              size="mini"
            ></el-input
            >&nbsp;条，则告警
          </div>
          <div class="no-checkbox lineheight32">
            警告级别
            <el-select
              v-model="form.acceptErrorAlarmLevel"
              style="width: 100px; margin: 0 10px"
              :disabled="!form.acceptCheck"
              size="mini"
            >
              <el-option
                v-for="item in alarmLevelList"
                :key="item.value"
                :label="item.value"
                :value="item.value"
              ></el-option>
            </el-select>
          </div>

          <div class="have-checkbox lineheight32">
            <el-checkbox v-model="form.acceptCheck"></el-checkbox
            >&nbsp;数据抖动告警阈值&nbsp;
            <el-popover placement="right" width="200" trigger="hover">
              <div class="popover-text">对于增量更新相对稳定的数据设置。</div>
              <el-icon><el-icon-question /></el-icon>
            </el-popover>
          </div>
          <div class="no-checkbox lineheight32">
            一般：上下
            <el-input
              oninput="value=value.replace(/[^\d.]/g, '')"
              :disabled="!form.standardCheck"
              v-model="form.standardErrorRate"
              style="width: 60px"
              size="mini"
            ></el-input
            >&nbsp;%
          </div>
          <div class="no-checkbox lineheight32">
            警告：上下
            <el-input
              oninput="value=value.replace(/[^\d.]/g, '')"
              :disabled="!form.standardCheck"
              v-model="form.standardErrorRate"
              style="width: 60px"
              size="mini"
            ></el-input
            >&nbsp;%
          </div>
          <div class="no-checkbox lineheight32">
            严重：上下
            <el-input
              oninput="value=value.replace(/[^\d.]/g, '')"
              :disabled="!form.standardCheck"
              v-model="form.standardErrorRate"
              style="width: 60px"
              size="mini"
            ></el-input
            >&nbsp;%
          </div>

          <div class="have-checkbox lineheight32">
            <el-checkbox v-model="form.acceptCheck"></el-checkbox
            >&nbsp;数据流量告警阈值&nbsp;
          </div>
          <div class="no-checkbox lineheight32">
            最近
            <el-input
              oninput="value=value.replace(/[^\d.]/g, '')"
              :disabled="!form.standardCheck"
              v-model="form.standardErrorRate"
              style="width: 60px"
              size="mini"
            ></el-input
            >&nbsp;小时，数据流量未达到
            <el-input
              oninput="value=value.replace(/[^\d.]/g, '')"
              :disabled="!form.standardCheck"
              v-model="form.standardErrorRate"
              style="width: 60px"
              size="mini"
            ></el-input
            >&nbsp;条，则告警
          </div>
          <div class="no-checkbox lineheight32">
            警告级别
            <el-select
              v-model="form.acceptErrorAlarmLevel"
              style="width: 100px; margin: 0 10px"
              :disabled="!form.acceptCheck"
              size="mini"
            >
              <el-option
                v-for="item in alarmLevelList"
                :key="item.value"
                :label="item.value"
                :value="item.value"
              ></el-option>
            </el-select>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  QuestionFilled as ElIconQuestion,
  Search as ElIconSearch,
} from '@element-plus/icons'
export default {
  data() {
    return {
      loadingTree: false,
      filterText: '',
      treeData: [],
      currentNode: '',
      defaultProps: {
        children: 'children',
        label: 'label',
      },
      alarmLevelList: [
        {
          value: '一般',
          key: 1,
        },
        {
          value: '警告',
          key: 2,
        },
        {
          value: '严重',
          key: 3,
        },
      ],
      form: {
        acceptError: '',
        acceptErrorAlarmLevel: '',
        acceptErrorRate: '',
        standardError: '',
        standardErrorAlarmLevel: '',
        standardErrorRate: '',
        storageError: '',
        storageErrorAlarmLevel: '',
        storageErrorRate: '',
        alarmExpireDay: '',
        errorExpireDay: '',
        billExpireDay: '',
        autoOffDay: '',
        settingTache: [],
        acceptCheck: false,
        standardCheck: false,
        storageCheck: false,
      },
      ElIconSearch,
    }
  },
  components: {
    ElIconQuestion,
  },
  name: 'dataNumMonitoring',
  methods: {
    // 左侧树搜索
    filterNode(val, data) {
      if (!val) return true
      return (
        data.label.indexOf(val.toUpperCase()) !== -1 ||
        data.label.indexOf(val.toLowerCase()) !== -1
      )
    },
    searchVal() {
      this.$refs.nodeTree.filter(this.filterText)
    },
    handleNodeClick(data) {
      this.currentNode = data.tableId
      // this.getChartData()
    },
  },
}
</script>

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';
.page {
  height: 100%;
  display: flex;
  font-size: 12px;
  background-color: #ebeef7;
  .contain {
    width: calc(100% - 230px);
    padding: 15px;
    border-radius: 3px;
    border: 1px solid #eee;
    height: 100%;
  }
  .main-content {
    background-color: #fafafa;
    overflow: hidden;
    height: 100%;
    .form-title {
      height: 32px;
      line-height: 32px;
      color: #141736;
      font-size: 16px;
      font-weight: bold;
      vertical-align: middle;
      margin-left: 24px;
      margin-top: 15px;
      &::before {
        content: '';
        width: 3px;
        height: 16px;
        background-color: #00c2de;
        display: inline-block;
        vertical-align: middle;
        margin-right: 8px;
      }
    }
    .form-label {
      font-size: 14px;
      height: 32px;
      line-height: 32px;
      color: #141736;
      font-weight: bold;
      vertical-align: middle;
    }
    .have-checkbox {
      margin-left: 30px;
    }
    .no-checkbox {
      margin-left: 50px;
    }
    .form-value {
      font-size: 14px;
      margin-left: 64px;
      height: 48px;
      line-height: 48px;
    }
    .lineheight32 {
      font-size: 14px;
      height: 32px;
      line-height: 32px;
    }
    .el-input__inner {
      height: 24px;
      padding: 10px;
    }

    :deep(.el-form-item__error){
      top: 90%;
      padding-top: 0px;
      white-space: nowrap;
    }
  }
  .tree-bar {
    width: 230px;
    height: 100%;
    padding-top: 26px;
    background-color: #fafafa;
    font-size: 14px;
    .top-search {
      margin: 0 10px 10px 10px;
    }
    .custom-tree {
      height: calc(100% - 42px);
    }
  }
}

.saveSetting {
  height: 32px;
  line-height: 22px;
  padding: 5px 20px;
  position: absolute;
  right: 20px;
}
</style>

<template>
  <div class="basic-configuration">
    <div class="basic-configuration-inner">
      <el-tabs class="basic-configuration-tabs" v-model="activeName">
        <el-tab-pane name="BillCollectionStrategy">
          <template #label><span>
            账单采集策略
            <df-tool-tip
              content="实时监听配置中的账单位置，采集不同类型的账单（流水），入库到相应的账单库中。"
            ></df-tool-tip>
          </span></template>
          <bill-collection-strategy
            class="basic-box"
            :base-data="baseData"
            @updateValue="handleUpdateValue"
          />
        </el-tab-pane>
        <el-tab-pane label="账单合并、存储策略" name="BillMergeStrategy">
          <bill-merge-strategy
            class="basic-box"
            :base-data="baseData"
            @updateValue="handleUpdateValue"
          />
        </el-tab-pane>
        <el-tab-pane
          label="数据对账、销账策略"
          name="DataReonciliationStrategy"
        >
          <data-reonciliation-strategy
            class="basic-box"
            :base-data="baseData"
            @updateValue="handleUpdateValue"
          />
        </el-tab-pane>
        <el-tab-pane name="BillPushStrategy">
          <template #label><span>
            账单推送策略
            <df-tool-tip
              content="将不同类型的对账单，推送到外部系统的指定位置。"
            ></df-tool-tip>
          </span></template>
          <bill-push-strategy
            class="basic-box"
            :base-data="baseData"
            @updateValue="handleUpdateValue"
          />
        </el-tab-pane>
        <el-tab-pane label="对账告警策略" name="ReconciliationAlarmStrategy">
          <reconciliation-alarm-strategy
            class="basic-box"
            :base-data="baseData"
            @updateValue="handleUpdateValue"
          />
        </el-tab-pane>
      </el-tabs>
    </div>
    <el-button
      class="basic-configuration-submit"
      type="primary"
      size="small"
      @click="_saveOrUpdateBaseConfig"
      >保存</el-button
    >
  </div>
</template>

<script>
import { DfToolTip } from '@/components/df-tool-tip'
import {
  BillCollectionStrategy,
  BillMergeStrategy,
  DataReonciliationStrategy,
  BillPushStrategy,
  ReconciliationAlarmStrategy,
} from './components/index.js'
import {
  getBaseConfigs,
  saveOrUpdateBaseConfig,
} from '@/api/dataJob/dataReconciliation'
import commonMessage from '@/mixins/common-message'
export default {
  name: 'basicConfiguration',
  components: {
    DfToolTip,
    BillCollectionStrategy,
    BillMergeStrategy,
    DataReonciliationStrategy,
    BillPushStrategy,
    ReconciliationAlarmStrategy,
  },
  mixins: [commonMessage],
  data() {
    return {
      activeName: 'BillCollectionStrategy',
      baseData: [],
    }
  },
  created() {
    this._getBaseConfigs()
  },
  methods: {
    handleUpdateValue(thresholdValue, typeName) {
      let flag = true
      const dataType = Object.prototype.toString.call(thresholdValue)
      if (dataType === '[object Object]' || dataType === '[object Array]') {
        thresholdValue = JSON.stringify(thresholdValue)
      }
      this.baseData.find((item) => {
        if (item.name === typeName) {
          flag = false
          item.thresholdValue = thresholdValue
        }
      })
      if (flag) {
        const data = {
          isActive: '1',
          logicalJudgment: '大于等于',
          name: typeName,
          parentId: 'dataReconciliation',
          thresholdValue: thresholdValue,
          treeType: '3',
        }
        this.baseData.push(data)
      }
    },
    /**
     * @description 获取配置数据
     */
    async _getBaseConfigs() {
      try {
        const params = { thresholdConfigId: '' }
        const res = await getBaseConfigs(params)
        console.log(res, '_getBaseConfigs')
        this.baseData = res.data || []
      } catch (error) {}
    },
    /**
     * @description 获取配置数据
     */
    _saveOrUpdateBaseConfig() {
      const params = [...this.baseData]
      saveOrUpdateBaseConfig(params)
        .then((res) => {
          if (res.success) {
            this._getBaseConfigs()
            this._showMessage('保存成功！')
          }
        })
        .catch((err) => {})
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/main-content.scss';
.basic-configuration {
  @include content;
  position: relative;
  &-inner {
    @include contentInner;
    .mt-10 {
      margin-top: 10px;
    }
    .basic-box {
      padding: 10px 0;
    }
  }
  // tabs 样式
  :deep(.el-tabs__header){
    padding: 0 !important;
  }
  .basic-configuration-submit {
    position: absolute;
    top: 25px;
    right: 30px;
  }
}
</style>

<template>
  <df-base-dialog
    :title="dialogConfig.title"
    :width="dialogConfig.width"
    :visible="visible"
    :hide-foot="true"
    @close="handleClose"
  >
    <div class="billing-detail">
      <!-- <df-sub-title class="sub-title" :title="dialogConfig.subTitle"></df-sub-title> -->
      <div class="detail-list">
        <ul class="detail-list-ul">
          <li
            class="detail-list-li"
            :key="index"
            v-for="(item, index) in listData"
          >
            <span class="detail-list-item item-label">{{ item.label }}:</span>
            <span class="detail-list-item item-value" :title="item.title">{{
              item.value
            }}</span>
          </li>
        </ul>
      </div>
    </div>
  </df-base-dialog>
</template>

<script>
import { DfSubTitle } from '@/components/df-sub-title'
import {
  getAccessBillById,
  getProviderBillById,
} from '@/api/dataJob/dataReconciliation'
import { objectFreeze } from '@/utils/index'
import {
  AccTypeOptions,
  AccMethodOptions,
  AccFromOptions,
  // DateOptions,
  // TimeOptions,
} from '../config'
import { DfBaseDialog } from '@/components/df-base-dialog'
import cloneDeep from 'lodash/cloneDeep'
import commonMessage from '@/mixins/common-message'
import { AcceptorDetails, ProviderDetails } from './detail-config'

export default {
  name: 'ConfimSetting',
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    dialogConfig: {
      type: Object,
      default: () => ({}),
    },
    detailData: {
      type: Object,
      default: () => ({}),
    },
  },
  components: {
    DfSubTitle,
    DfBaseDialog,
  },
  mixins: [commonMessage],
  computed: {},
  watch: {
    visible(val) {
      if (val) this.initData()
    },
  },
  data() {
    return {
      dialogVisible: false,
      listData: [],
    }
  },
  methods: {
    getList(dialogConfig) {},
    initData() {
      const { detailData, dialogConfig } = this
      const list =
        dialogConfig.type === 'acceptor' ? AcceptorDetails : ProviderDetails
      list.forEach((item) => {
        const value = detailData[item.prop]
        if (!value && value !== 0) {
          item.value = '-'
        } else {
          const _value = item.propMethod ? item.propMethod(value) : value
          item.value = _value
          item.title = _value
        }
      })
      this.listData = list
    },
    handleClose() {
      this.$emit('close')
    },
  },
}
</script>

<style lang="scss" scoped>
$boderColor: #ebeef5;
.billing-detail {
  padding-top: 10px;
  .billing-detail-table {
    margin-top: 15px;
  }
  .detail-list {
    width: 100%;
    //margin-top: 15px;
    padding-bottom: 15px;
    max-height: 600px;
    overflow-x: hidden;
    overflow-y: auto;
    &-ul {
      border: 1px solid $boderColor;
      border-radius: 3px;
      list-style: none;
      .detail-list-li {
        list-style: none;
        height: 32px;
        line-height: 32px;
        border-bottom: 1px solid $boderColor;
        display: flex;
        align-items: center;
        &:last-child {
          border: 0;
        }
        &:nth-child(2n) {
          background: #f5f7fa;
        }
        .detail-list-item {
          flex: 1;
          height: 100%;
        }
        .item-label {
          border-right: 1px solid $boderColor;
          text-align: right;
          padding-right: 10px;
        }
        .item-value {
          padding-left: 10px;
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;
        }
      }
    }
  }
}
</style>

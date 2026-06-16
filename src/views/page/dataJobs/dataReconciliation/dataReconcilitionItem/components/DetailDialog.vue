<template>
  <df-base-dialog
    title="对账详情"
    width="1200px"
    top="25px"
    :visible="visible"
    :hide-foot="true"
    @close="handleClose"
  >
    <div class="dialog-detail">
      <div class="dialog-detail-item">
        <df-sub-title class="sub-title" title="数据提供方账单"></df-sub-title>
        <df-detail-list
          v-if="providerData.length"
          :list-data="providerData"
        ></df-detail-list>
        <el-empty v-else :image-size="300" :image="emptyImage"></el-empty>
      </div>
      <div class="dialog-detail-item dialog-detail-item-right">
        <df-sub-title class="sub-title" title="数据接入方对账单"></df-sub-title>
        <df-detail-list
          v-if="accessData.length"
          :list-data="accessData"
        ></df-detail-list>
        <el-empty v-else :image-size="300" :image="emptyImage"></el-empty>
      </div>
    </div>
  </df-base-dialog>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { enablePolicy, deleteFn } from '@/api/dataJob/dataReconciliation'
import { DfBaseDialog } from '@/components/df-base-dialog'
import { DfDetailList } from '@/components/df-detail-list'
import { DfSubTitle } from '@/components/df-sub-title'
import commonMessage from '@/mixins/common-message'
import {
  getAccessBillById,
  getProviderBillById,
} from '@/api/dataJob/dataReconciliation'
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
    currentRow: {
      type: Object,
      default: () => ({}),
    },
  },
  components: {
    DfSubTitle,
    DfBaseDialog,
    DfDetailList,
  },
  mixins: [commonMessage],
  computed: {},
  watch: {
    visible(val) {
      this.accessData = []
      this.providerData = []
      if (val) this.initData()
    },
  },
  data() {
    return {
      dialogVisible: false,
      accessData: [],
      providerData: [],
      emptyImage: getImageUrl('@/assets/image/nodata.png'),
    }
  },
  methods: {
    getList(list, detailData) {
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
      return list
    },
    initData() {
      this._getAccessBillById()
      this._getProviderBillById()
    },
    handleClose() {
      this.$emit('close')
    },
    getPolicyIds() {
      const ids = []
      this.selectionData.forEach((item) => {
        ids.push(item.policyId)
      })
      return ids.join(',')
    },
    /**
     * @description 获取提供方数据
     */
    async _getAccessBillById() {
      try {
        const { acceptorBillNo } = this.currentRow
        const res = await getAccessBillById({ zdbh: acceptorBillNo })
        if (res.success && res.data)
          this.accessData = this.getList(AcceptorDetails, res.data)
      } catch (error) {}
    },
    /**
     * @description 获取提供方数据
     */
    async _getProviderBillById() {
      try {
        const { providerBillNo } = this.currentRow
        const res = await getProviderBillById({ zdbh: providerBillNo })
        if (res.success && res.data)
          this.providerData = this.getList(ProviderDetails, res.data)
      } catch (error) {}
    },
  },
}
</script>

<style lang="scss" scoped>
.dialog-detail {
  display: flex;
  justify-content: center;
  min-height: 600px;
  max-height: 800px;
  .dialog-detail-item {
    flex: 1;
    &-right {
      margin-left: -1px;
    }
  }
  padding-bottom: 10px;
}
</style>

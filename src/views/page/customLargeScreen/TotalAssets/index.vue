<template>
  <div class="total-assets">
    <DataAssets :bigScreenData="bigScreenData" />
    <StorageStatus :bigScreenData="bigScreenData" />
    <StorageRank :bigScreenData="bigScreenData" />
  </div>
</template>

<script>
import StorageRank from './components/StorageRank'
import DataAssets from './components/DataAssets'
import StorageStatus from './components/StorageStatus'
export default {
  name: 'TotalAssets',
  props: {
    bigScreenData: Object,
  },
  components: {
    StorageRank,
    DataAssets,
    StorageStatus,
  },
  data() {
    return {}
  },
  watch: {},
  mounted() {},
  methods: {},
}
</script>

<style lang="scss" scoped>
.total-assets {
  width: 100%;
  height: 100%;
  padding-top: 0.625rem;
}
</style>

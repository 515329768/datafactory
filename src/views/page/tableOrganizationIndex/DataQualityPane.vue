<template>
  <div class="cont-container" :tableId="tableId">
    <iframe
      v-if="tableId"
      :src="iframeUrl"
      width="100%"
      :height="iframeHeight"
      frameborder="0"
      allowtransparency="true"
    ></iframe>
    <div v-else class="no-data">
      <el-empty
        description="暂无报告"
        :image-size="300"
        :image="getImageUrl('@/assets/image/nodata.png')"
      ></el-empty>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
export default {
  name: 'DataQualityPane',
  props: {
    tableId: String,
    tableNameEn: String,
  },
  data() {
    return {
      iframeUrl: '',
    }
  },
  watch: {
    tableId(val) {
      if (this.tableId) {
        this.iframeUrl =
          window.dataQualitySummaryDict.dataQualityReport +
          '?jumpUrl=tableResource&taskType=OFFLINE&tableNameEn=' +
          this.tableNameEn
      }
    },
  },
  mounted() {
    if (this.tableId) {
      console.log(
        window.dataQualitySummaryDict.dataQualityReport,
        'window.dataQualitySummaryDict.dataQualityReport'
      )
      this.iframeUrl =
        window.dataQualitySummaryDict.dataQualityReport +
        '?jumpUrl=tableResource&taskType=OFFLINE&tableNameEn=' +
        this.tableNameEn
    }
  },
  methods: {
    getImageUrl,},
  computed: {
    iframeHeight: function () {
      return window.innerHeight - 150
    },
  },
}
</script>

<style scoped>
.no-data {
  height: calc(100vh - 150px);
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>

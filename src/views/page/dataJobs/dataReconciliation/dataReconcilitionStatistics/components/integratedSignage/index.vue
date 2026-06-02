<template>
  <div class="integrated-signage">
    <div class="ovh">
      <data-form
        :default-data="defaultFormData"
        @updateValue="updateValueByForm"
      >
      </data-form>
    </div>
    <service-indicator-list
      class="mb-20"
      :data-props="data"
    ></service-indicator-list>
    <el-row :gutter="12" class="mb-20">
      <el-col :span="8">
        <service-indicator :data-props="data"></service-indicator>
      </el-col>
      <el-col :span="16">
        <trend-analysis :data-props="data"></trend-analysis>
      </el-col>
    </el-row>
    <el-row :gutter="12" style="display: flex">
      <el-col :span="12">
        <index-ranking :data-props="data"></index-ranking>
      </el-col>
      <el-col :span="12">
        <notification-message :data-props="data"></notification-message>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import {
  ServiceIndicator,
  ServiceIndicatorList,
  DataForm,
  TrendAnalysis,
  IndexRanking,
  NotificationMessage,
} from './components'

const end = new Date()
const start = new Date()
start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)

const formateDate = (date) => {
  const y = date.getFullYear()
  let m = date.getMonth() + 1
  m = m < 10 ? '0' + m : m
  let d = date.getDate()
  d = d < 10 ? '0' + d : d
  return y + '-' + m + '-' + d
}

export default {
  name: 'DataForm',
  components: {
    'service-indicator': ServiceIndicator,
    'service-indicator-list': ServiceIndicatorList,
    'data-form': DataForm,
    'trend-analysis': TrendAnalysis,
    'index-ranking': IndexRanking,
    'notification-message': NotificationMessage,
  },
  props: {
    analysisObj: {
      type: Object,
      default: () => {
        return {
          dataResourceId: '',
          dataOrg: '',
          timeStr: '',
        }
      },
    },
  },
  computed: {},
  watch: {
    analysisObj: {
      handler(val) {
        if (!val) {
          this.defaultFormData = {
            beginTime: formateDate(start),
            endTime: formateDate(end),
            dataResources: [],
            dataOrgs: [],
          }
          return
        }
        const { dataResourceId, dataOrg, timeStr } = val
        if (!dataResourceId && !dataOrg && !timeStr) {
          this.defaultFormData = {
            beginTime: formateDate(start),
            endTime: formateDate(end),
            dataResources: [],
            dataOrgs: [],
          }
          return
        }
        this.data = {
          beginTime: timeStr,
          endTime: timeStr,
          dataResources: dataResourceId,
          dataOrgs: dataOrg,
        }
        this.defaultFormData = {
          beginTime: timeStr,
          endTime: timeStr,
          dataResources: [dataResourceId],
          dataOrgs: [dataOrg],
        }
      },
      deep: true,
      immediate: true,
    },
  },
  data() {
    return {
      defaultFormData: {
        beginTime: formateDate(start),
        endTime: formateDate(end),
        dataResources: [],
        dataOrgs: [],
      },
      data: {
        dataResources: '',
        dataOrgs: '',
        beginTime: formateDate(start), // 开始日期
        endTime: formateDate(end), // 结束日期
      },
    }
  },
  created() {},
  methods: {
    updateValueByForm(data) {
      const { dataResources, dataOrgs } = data
      this.data = {
        ...data,
        dataResources: dataResources.join(','),
        dataOrgs: dataOrgs.join(','),
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.integrated-signage {
  height: 100%;
}

.mb-20 {
  margin-bottom: 20px;
}
.ovh {
  overflow: hidden;
}
.h-400 {
  height: 400px;
}
</style>

<template>
  <el-card
    class="box-card cardClass"
    shadow="never"
    body-style="padding:10px 20px;"
  >
    <detection-exception-setting></detection-exception-setting>
  </el-card>
</template>

<script>
import {
  saveOrUpdateDataAlarmSetting,
  getDataAlarmSetting,
} from '@/api/detectionException'
import { ElMessage as Message } from 'element-plus'
import { checkInt, check02n } from '@/utils/validate'
import detectionExceptionSetting from '@/views/page/detectionException/detectionExceptionSetting'
export default {
  name: 'detectionExceptionAlarmSetting',
  components: {
    detectionExceptionSetting: detectionExceptionSetting,
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 40 + 'px'
    },
  },
}
</script>

<style lang="scss">
.cardClass {
  padding: 15px 15px;
  border: 0;
  border-radius: 0;
  margin: 0;
  .el-card__body {
    padding: 0 !important;
  }
}
</style>

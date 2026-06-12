<template>
  <div class="base-info">
    <el-form
      :model="info"
      label-width="150px"
      v-if="info && Object.keys(info).length > 0"
    >
      <el-row>
        <el-col :span="24">
          <el-form-item label="作业名称：">{{ info.jobName }}</el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="作业类别：">{{
            info.rootPathName
          }}</el-form-item>
          <el-form-item label="调度类型：">{{
            info.controlInfoVO && controlMap[info.controlInfoVO.controlType]
          }}</el-form-item>
          <el-form-item label="生效日期：">{{ info.startTime }}</el-form-item>
          <el-form-item label="作业并发数：">{{
            info.parallelism
          }}</el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="项目标签：">{{ info.subPathName }}</el-form-item>
          <el-form-item label="调度策略：">{{ controlValue }}</el-form-item>
          <el-form-item label="失效日期：">{{ info.endTime }}</el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="作业描述：">{{ info.desc }}</el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="创建人员：">{{ creator }}</el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="创建时间：">{{ info.createDate }}</el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="更新时间：">{{ info.updateTime }}</el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div v-else>
      <el-empty
        :image-size="200"
        :image="getImageUrl('@/assets/image/nodata.png')"
      ></el-empty>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Decrypt } from '@/plugins/crypopjs'
export default {
  props: {
    jobInfo: {
      type: null
    }
  },
  methods: {
    getImageUrl,
  },
  computed: {
    info() {
      return this.jobInfo
    },
    creator() {
      try {
        return (
          (this.jobInfo &&
            this.jobInfo.creator &&
            Decrypt(decodeURIComponent(this.jobInfo.creator))) ||
          ''
        )
      } catch (err) {
        return this.jobInfo.creator
      }
    },
    controlValue() {
      if (!(this.info && this.info.controlInfoVO)) return
      let controlDesc = '',
        month = '',
        week = ''
      if (this.info.controlInfoVO.controlType === 2) {
        if (
          this.info.controlInfoVO.cron[3] === '*' &&
          this.info.controlInfoVO.cron[4] !== '*' &&
          this.info.controlInfoVO.cron[5] === '*'
        ) {
          controlDesc = `每${this.info.controlInfoVO.cron[4]}天`
        } else if (
          this.info.controlInfoVO.cron[3] !== '*' &&
          this.info.controlInfoVO.cron[4] !== '*' &&
          this.info.controlInfoVO.cron[5] === '*'
        ) {
          week =
            this.info.controlInfoVO.cron[3] == 1
              ? ''
              : this.info.controlInfoVO.cron[3]
          controlDesc = `每${week}周第${this.info.controlInfoVO.cron[4]}天`
        } else if (
          this.info.controlInfoVO.cron[3] === '*' &&
          this.info.controlInfoVO.cron[4] !== '*' &&
          this.info.controlInfoVO.cron[5] !== '*'
        ) {
          month =
            this.info.controlInfoVO.cron[5] == 1
              ? ''
              : this.info.controlInfoVO.cron[5]
          controlDesc = `每${month}月第${this.info.controlInfoVO.cron[4]}天`
        }
        return (
          controlDesc +
          `${this.info.controlInfoVO.cron[2]}时${this.info.controlInfoVO.cron[1]}分 调度一次`
        )
      } else if (this.info.controlInfoVO.controlType === 3) {
        return `每${this.info.controlInfoVO.interval}${
          this.intervalMap[this.info.controlInfoVO.timeUnit]
        } 调度一次`
      } else {
        return this.controlMap[this.info.controlInfoVO.controlType]
      }
    },
  },
  data() {
    return {
      controlMap: {
        0: '一次调度',
        1: '实时调度',
        2: '定时周期调度',
        3: '间隔周期调度',
      },
      intervalMap: {
        2: '时',
        1: '分',
        0: '秒',
      },
    }
  },
}
</script>

<style lang="scss" scoped>
.base-info {
  padding-top: 10px;
}
:deep(.el-form-item){
  .el-form-item__label,
  .el-form-item__content {
    line-height: 24px;
  }
}
</style>

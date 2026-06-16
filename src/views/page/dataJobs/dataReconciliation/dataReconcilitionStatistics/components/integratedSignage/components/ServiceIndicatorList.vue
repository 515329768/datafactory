<template>
  <div>
    <df-sub-title class="sub-title mb-14" title="关键业务指标"></df-sub-title>
    <el-row :gutter="12" class="mb-10 service-wrap">
      <el-col :span="3">
        <el-card class="custom-card">
          <card-item :card-item="customObj"></card-item>
        </el-card>
      </el-col>
      <el-col :span="11">
        <el-card>
          <div class="card-wrap">
            <card-item
              :card-item="item"
              :key="item.type"
              v-for="item in countArr"
              name="countArr"
            ></card-item>
          </div>
        </el-card>
      </el-col>
      <el-col :span="10">
        <el-card>
          <div class="card-wrap">
            <card-item
              :card-item="item"
              :key="item.type"
              v-for="item in rankArr"
              name="rankArr"
            ></card-item>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { DfSubTitle } from '@/components/df-sub-title'
import CardItem from './CardItem.vue'
import { getTotalInfo } from '@/api/dataJob/dataReconciliation'
import { countObj, rankObj } from '../config'

export default {
  name: 'ConfimSetting',
  props: {
    dataProps: {
      type: Object,
      default: () => ({}),
    },
  },
  components: {
    DfSubTitle,
    CardItem,
  },
  computed: {
    rankArr() {
      let arr = []
      Object.keys(rankObj).forEach((key) => {
        let str = this.keyObj[key] || 0
        let obj = {
          type: key,
          title: rankObj[key],
          num: str + '%',
          ratio: str ? (str / 100).toFixed(2) : str,
        }
        arr.push(obj)
      })
      return arr
    },
    countArr() {
      let arr = []
      Object.keys(countObj).forEach((key) => {
        let obj = {
          type: key,
          title: countObj[key],
          num: this.keyObj[key] || 0,
        }
        arr.push(obj)
      })
      return arr
    },
  },
  watch: {
    dataProps: {
      handler(val) {
        this.getTotalInfoFn(val)
      },
      deep: true,
      immediate: true,
    },
  },
  data() {
    return {
      customObj: {
        num: 0,
        title: '数据资源(表)',
        type: 'dataResourceCount',
      },
      keyObj: {},
    }
  },
  methods: {
    getTotalInfoFn(val) {
      getTotalInfo(val).then((res) => {
        const { dataResourceCount } = (res && res.data) || {
          dataResourceCount: 0,
        }
        this.customObj.num = dataResourceCount
        this.keyObj = (res && res.data) || {}
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.service-wrap {
  color: #333;
}
.mb-14 {
  margin-bottom: 14px;
}
.custom-card {
  background-image: linear-gradient(0deg, #00c2de 0%, #0083de 100%);
  color: #fff;
}

.card-wrap {
  display: flex;
  justify-content: space-around;
}
</style>

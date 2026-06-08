<template>
  <div class="card-item">
    <div class="img" v-if="imgSrc">
      <img :src="imgSrc" />
    </div>
    <div class="module" v-else>
      <conic-mask
        :rate="rate"
        :config="{ showEyes: false, eyesSize: '6px', circleSize: '8px' }"
      >
      </conic-mask>
    </div>

    <div class="text">
      <div class="text-main">{{ cardItem.title }}</div>
      <div class="text-num">{{ cardItem.num }}</div>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import ConicMask from './ConicMask'

const CardImgObj = {
  dataResourceCount: getImageUrl('@/assets/image/integrated/icon_data.png'),
  prdCountStr: getImageUrl('@/assets/image/integrated/icon_re_pro.png'),
  acpCountStr: getImageUrl('@/assets/image/integrated/icon_re_recive.png'),
  reReportSuccessCountStr: getImageUrl('@/assets/image/integrated/icon_re_suc.png'),
  loseCountStr: getImageUrl('@/assets/image/integrated/icon_re_deficiency.png'),
}

export default {
  name: 'DataForm',
  props: {
    cardItem: {
      type: Object,
      default: () => ({}),
    },
    name: {
      type: String,
      default: '',
    },
  },
  components: {
    ConicMask,
  },
  computed: {
    imgSrc() {
      return CardImgObj[this.cardItem.type]
    },
    rate() {
      return Number(this.cardItem.ratio)
    },
  },
  data() {
    return {}
  },
  created() {},
  methods: {},
}
</script>

<style lang="scss">
.card-item {
  display: flex;
  align-items: center;
  justify-content: center;
  .img {
    display: flex;
    width: 5em;
    height: 5em;
    margin-right: 0.8em;
    img {
      display: block;
      width: 100%;
      height: 100%;
    }
  }

  .text {
    font-family: 'MicrosoftYaHei';
    line-height: 22px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-around;
    &-main {
      // font-size: 14px;
      font-size: 1em;
    }
    &-num {
      // font-size: 20px;
      font-size: 1.6em;
    }
  }
}

.module {
  width: 5em;
  height: 5em;
  box-sizing: border-box;
  margin-right: 0.8em;
}
.slot-font1 {
  color: #009d84;
  font-size: 10px;
  font-weight: bold;
}

.el-card__body {
  padding: 1em;
}
</style>

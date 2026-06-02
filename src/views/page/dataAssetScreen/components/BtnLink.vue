<template>
  <div class="btn-link-wrap">
    <div
      class="btn-item"
      :key="index"
      v-for="(item, index) in data"
      @click="goPage(item.url)"
    >
      <div :class="['btn-icon', 'btn-icon-' + (index + 1)]"></div>
      <div class="btn-bottom">
        <span class="label">{{ item.name }}</span>
        <div class="bg"></div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TopLink',
  components: {},
  props: {
    data: {
      type: Array,
      default: () => [],
    },
  },
  watch: {},
  data() {
    return {}
  },
  created() {},
  methods: {
    goPage(url) {
      if (url) {
        window.open(url)
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.btn-link-wrap {
  width: 100%;
  .btn-item {
    width: 84px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    font-family: PangMenZhengDao;
    font-size: 18px;
    font-weight: normal;
    font-stretch: normal;
    letter-spacing: 0px;
    color: #ffffff;
    .btn-icon {
      width: 70px;
      height: 70px;
      &:hover {
        cursor: pointer;
      }
    }
    .btn-icon-1 {
      background: url('~@/assets/dataAssetScreen/images/btn1.png') no-repeat;
    }
    .btn-icon-2 {
      background: url('~@/assets/dataAssetScreen/images/btn2.png') no-repeat;
    }
    .btn-icon-3 {
      background: url('~@/assets/dataAssetScreen/images/btn3.png') no-repeat;
    }
    .btn-bottom {
      width: 89px;
      margin-top: 12px;
      font-family: 'PangMenZhengDao';
      font-size: 18px;
      font-weight: normal;
      font-stretch: normal;
      letter-spacing: 0;
      color: #fff;
      .label {
        height: 18px;
        line-height: 18px;
      }
      .bg {
        width: 89px;
        height: 25px;
        background: url('~@/assets/dataAssetScreen/images/btnBg.png') no-repeat
          center bottom;
        margin-top: -10px;
      }
    }

    &:hover {
      .btn-icon-1 {
        background: url('~@/assets/dataAssetScreen/images/btnActive1.png')
          no-repeat;
      }
      .btn-icon-2 {
        background: url('~@/assets/dataAssetScreen/images/btnActive2.png')
          no-repeat;
      }
      .btn-icon-3 {
        background: url('~@/assets/dataAssetScreen/images/btnActive3.png')
          no-repeat;
      }
      .bg {
        background: url('~@/assets/dataAssetScreen/images/btnBgActive.png')
          no-repeat center bottom;
      }
    }
  }
}
</style>

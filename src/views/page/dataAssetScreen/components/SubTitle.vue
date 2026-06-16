<template>
  <div :class="['sub-title', { link: link }]" @click="goPage(link)">
    <!-- <span class="count"></span> -->
    {{ title }}
    <span class="sub-title-py" v-if="pyTitle">
      <i class="before">//</i>{{ pyTitle }}
    </span>
  </div>
</template>

<script>
export default {
  name: 'df-sub-title',
  components: {},
  props: {
    title: {
      type: String,
      default: '',
    },
    pyTitle: {
      type: String,
      default: '',
    },
    link: {
      type: String,
      default: '',
    },
  },
  watch: {},
  data() {
    return {}
  },
  created() {},
  methods: {
    goPage(link) {
      if (link) window.open(link)
    },
  },
}
</script>

<style lang="scss" scoped>
.sub-title {
  display: flex;
  width: 26rem;
  height: 2.125rem;
  background: url('@/assets/dataAssetScreen/images/titleBg.png') no-repeat;
  color: #fff;
  font-family: PangMenZhengDao;
  font-size: 1.375rem;
  font-weight: normal;
  font-stretch: normal;
  line-height: 2rem;
  letter-spacing: 0.125rem;
  color: #ffffff;
  text-indent: 2rem;
  position: relative;
  z-index: 3;
  &.link {
    cursor: pointer;
  }
  &-py {
    font-family: PangMenZhengDao;
    font-size: 0.5rem;
    font-weight: normal;
    font-stretch: normal;
    letter-spacing: 0;
    color: rgba(230, 241, 255, 0.5);
    text-indent: 0;
    padding-left: 1rem;
    display: flex;
    .before {
      font-size: 0.6875rem;
      font-style: normal;
      font-weight: normal;
      letter-spacing: 0.0625rem;
      padding-right: 0.1875rem;
      text-indent: 0;
    }
  }
}
</style>

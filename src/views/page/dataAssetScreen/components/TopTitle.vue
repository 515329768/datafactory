<template>
  <div class="top-title">{{ title }}</div>
</template>

<script>
export default {
  name: 'TopTitle',
  components: {},
  props: {
    title: {
      type: String,
      default: '',
    },
  },
  watch: {},
  data() {
    return {
      dialogVisible: false,
    }
  },
  created() {},
  methods: {},
}
</script>

<style lang="scss" scoped>
.top-title {
  display: flex;
  width: 100%;
  height: 7.6875rem;
  background: url('~@/assets/dataAssetScreen/images/topBg.png') no-repeat center
    top;
  justify-content: center;
  font-family: 'ZhengKuChaoJiHei';
  font-size: 2.4375rem;
  font-weight: normal;
  font-stretch: normal;
  line-height: 8.325rem;
  letter-spacing: 0.5rem;
  color: #fff;
}
</style>

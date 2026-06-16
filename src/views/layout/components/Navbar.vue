<template>
  <div class="navbar">
    <!-- <df-hamburger v-if="!sidebar.hide" :is-active="sidebar.opened" class="hamburger-container" @toggleClick="toggleSideBar" /> -->
    <df-breadcrumb class="breadcrumb-container" />
    <!-- <span class="main-title"> {{ $store.state.common.mainTitle }}</span> -->
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import Breadcrumb from '@/components/df-breadcrumb'
// import Hamburger from '@/components/df-hamburger'

export default {
  components: {
    Breadcrumb,
    // Hamburger
  },
  computed: {
    ...mapGetters(['sidebar']),
    mainTitle() {
      return this.$store.state.common.mainTitle
    },
  },
  mounted() {},
  methods: {
    toggleSideBar() {
      this.$store.dispatch('app/toggleSideBar')
    },
  },
}
</script>

<style lang="scss" scoped>
.navbar {
  height: 50px;
  overflow: hidden;
  position: relative;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);

  .hamburger-container {
    line-height: 46px;
    height: 100%;
    float: left;
    cursor: pointer;
    transition: background 0.3s;
    -webkit-tap-highlight-color: transparent;

    &:hover {
      background: rgba(0, 0, 0, 0.025);
    }
  }

  .breadcrumb-container {
    float: left;
  }
  .main-title {
    color: #141736;
    font-size: 18px;
    line-height: 50px;
    padding-left: 10px;
  }
}
</style>

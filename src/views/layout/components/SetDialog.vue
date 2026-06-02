<template>
  <div class="my-diolog set-dialog-box" :height="scrollerHeight">
    <el-dialog
      class="tableRegisterDialog"
      :title="dialogTitle"
      :visible.sync="$store.state.common.dialogSetVisible"
      @close="closeDialog"
      :close-on-click-modal="true"
      width="80%"
    >
      <div class="set-nav">
        <div
          v-for="(item, index) in setnavData"
          :key="index"
          :class="{ dialogactive: dialogcurrent == index }"
          @click="dialogClick(index)"
        >
          <span>{{ item.name }}</span>
        </div>
      </div>
      <div
        class="content-diolog"
        v-for="(item, i) in setnavData"
        :key="i"
        height="100%"
      >
        <iframe
          v-if="dialogcurrent == i"
          :src="item.page_url + '?parentId=' + item.id"
          frameborder="0"
          scrolling="no"
          id="dialogIframeId"
          width="100%"
          :height="dgscrollerHeight"
        ></iframe>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getSetData } from '@/api/navAllData'
export default {
  name: 'SetDialog',
  data() {
    return {
      dialogcurrent: 0,
      dialogTitle: '设置',
      setnavData: '',
    }
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 112 + 'px'
    },
    dgscrollerHeight: function () {
      return window.innerHeight - 300 + 'px'
    },
  },
  methods: {
    getSetAllData() {
      return new Promise((resolve, reject) => {
        getSetData()
          .then((response) => {
            resolve(response)
            this.setnavData = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    closeDialog() {
      this.$store.dispatch('setdialogSetVisible', false)
      this.dialogcurrent = 0
    },
    dialogClick(index, url) {
      this.dialogcurrent = index
    },
  },
  mounted() {
    this.getSetAllData()
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.set-nav {
  float: left;
  width: 13%;
}

.set-nav div {
  width: 90px;
  height: 34px;
  text-align: center;
  line-height: 34px;
  border: 1px solid $mainColor;
  border-radius: 4px;
  margin: 20px;
  font-size: 14px;
  color: $mainColor;
}
.set-nav div:hover {
  cursor: pointer;
  color: #fff;
  background: linear-gradient(-90deg, #5c88f7 0%, #0eb0f4 100%),
    linear-gradient(#1698f3, #1698f3);
}
.set-nav div.dialogactive {
  color: #fff;
  background: linear-gradient(-90deg, #5c88f7 0%, #0eb0f4 100%),
    linear-gradient(#1698f3, #1698f3);
}
.content-diolog {
  float: right;
  width: 87%;
  position: relative;
  top: 0;
}
</style>

<style lang="scss">
.set-dialog-box {
  .el-dialog__body {
    overflow: hidden;
  }
}
</style>

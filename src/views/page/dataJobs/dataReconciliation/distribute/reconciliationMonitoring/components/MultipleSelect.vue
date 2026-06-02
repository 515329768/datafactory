<template>
  <el-select
    v-if="rendering"
    v-model="selected"
    multiple
    size="small"
    collapse-tags
    :style="{ width: width + 'px' }"
    :placeholder="placeholder"
    @remove-tag="removeTag"
    @change="changeSelected"
  >
    <!-- <el-option label="all" value="all" @click.native="selectAll"></el-option> -->
    <!-- <el-checkbox class="select-all" v-model="checked" @change="selectAll">全选</el-checkbox> -->
    <el-option
      v-for="(item, index) in options"
      :key="item.value + index"
      :label="item.label"
      :value="item.value"
    ></el-option>
  </el-select>
  <div v-else></div>
</template>

<script>
export default {
  name: 'multipleSelect',
  props: {
    options: {
      type: Array,
      default: () => [],
    },
    width: {
      type: String,
      default: '200',
    },
    placeholder: {
      type: String,
      default: '请选择',
    },
  },
  data() {
    return {
      selected: [], // 数据
      checked: false,
      rendering: false,
    }
  },
  created() {
    this.initSelected()
  },
  methods: {
    /**
     * @description 默认选中数据
     */
    initSelected() {
      if (this.options.length) {
        this.selected = this.options.map((item) => item.value)
      }
      // console.log(this.selected, "selected");
      // this.$emit("change", this.selected);
      this.rendering = true
    },
    /**
     * @description 改变是否全选
     */
    changeSelected(val) {
      this.checked = val.length === this.options.length
      this.$emit('change', val)
    },
    /**
     * @description 去除全部
     */
    removeTag() {
      this.selected = []
    },
    /**
     * @description all
     */
    selectAll() {
      this.selected = []
      if (this.checked) {
        this.selected = this.options.map((item) => item.value)
      } else {
        this.selected = []
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.select-all {
  //text-align: right;
  width: 100%;
  padding-left: 20px;
}
</style>

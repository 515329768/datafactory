<template>
  <div class="edit-row">
    <span @click="openEdit" v-if="isText">{{ row.fieldName || '请选择' }}</span>
    <el-select
      v-else
      v-model="row.fieldName"
      @change="changeFn"
      clearable
      size="mini"
      placeholder="请选择"
      style="width: 100%"
    >
      <el-option
        :label="item.text"
        :value="item.value"
        :disabled="writeFieldDisabled(item.value)"
        :key="item.value"
        v-for="item in options"
      ></el-option>
    </el-select>
  </div>
</template>

<script>
export default {
  name: 'edit-row',
  props: {
    options: {
      type: Array,
      default: () => [],
    },
    fields: {
      type: Array,
      default: () => [],
    },
    row: {
      type: Object,
      default: () => {
        return {
          fieldName: '',
        }
      },
    },
    sIndex: {
      type: Number,
      default: 1,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  components: {},
  data() {
    return {
      isText: true,
    }
  },
  computed: {},
  created() {},
  methods: {
    openEdit() {
      this.isText = false
    },
    changeFn(val) {
      this.$emit('change', val, this.row, this.sIndex)
      this.isText = true
    },
    writeFieldDisabled(val) {
      return this.fields.some((item) => item == val)
    },
  },
}
</script>

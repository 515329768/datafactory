<template>
  <div class="w-100px">
    <df-tree-select
      placeholder="请选择管理单位名称"
      clearable
      :value.sync="selectedValue"
      :data="data"
      @update:value="change"
    ></df-tree-select>
  </div>
</template>

<script>
import TreeSelect from '@/components/df-tree-select/index.vue'
export default {
  components: {
    'tree-select': TreeSelect,
  },
  data() {
    return {
      data: [
        {
          id: 1,
          label: '云南',
          children: [
            {
              id: 2,
              label: '昆明',
              children: [
                {
                  id: 3,
                  label: '五华区',
                  children: [
                    {
                      id: 8,
                      label: 'xx街道',
                      children: [
                        {
                          id: 81,
                          label: 'yy社区',
                          children: [{ id: 82, label: '北辰小区' }],
                        },
                      ],
                    },
                  ],
                },
                { id: 4, label: '盘龙区' },
              ],
            },
          ],
        },
        {
          id: 5,
          label: '湖南',
          children: [
            { id: 6, label: '长沙' },
            { id: 7, label: '永州' },
          ],
        },
        {
          id: 12,
          label: '重庆',
          children: [
            { id: 10, label: '渝北' },
            { id: 9, label: '合川' },
          ],
        },
        {
          id: 13,
          label: '江苏',
          children: [{ id: 14, label: '盐城' }],
        },
      ],

      selectedValue: '',
    }
  },
  computed: {
    todoIsTotal() {
      return this.selectedValue === ''
    },
  },
  methods: {
    change(value) {
      console.log(value, 'value===value')
    },
  },
}
</script>

<style>
.w-100px {
  width: 600px;
}
</style>

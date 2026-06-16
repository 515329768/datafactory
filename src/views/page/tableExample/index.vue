<template>
  <div class="content-wrap">
    <df-base-table
      :columns="columns"
      :data="testData"
      :pager="pager"
      :loading="loading"
      :isIndex="true"
      :maxHeight="tableHeight"
      @handleSizeChange="handleSizeChange"
      @handleCurrentChange="handleCurrentChange"
      @filterChange="filterChange"
      @sortChangeTable="sortChangeTable"
      @selectChange="selectChange"
      @textClickHandle="textClickHandle"
    >
    </df-base-table>
  </div>
</template>

<script>
import baseTable from '@/components/df-base-table/index'

export default {
  name: 'tableExample',
  components: {
    baseTable: baseTable,
  },
  data() {
    return {
      columns: [
        {
          show: true,
          prop: 'tableNameEn',
          label: '表英文名',
          sortable: true,
        },
        {
          show: true,
          prop: 'tableNameZh',
          label: '表中文名',
        },
        {
          show: true,
          prop: 'sourceId',
          label: '协议编码',
          filters: [
            { text: 'JZ_RESOURCE_0847', value: 'JZ_RESOURCE_0847' },
            { text: 'JZ2', value: 'JZ2' },
          ],
          columnKey: 'sourceId',
        },
        {
          show: true,
          prop: 'src',
          label: '表来源',
        },
        {
          show: true,
          prop: 'advice',
          label: '处理建议',
          type: 'select',
          selectOptions: [
            { label: '需要治理', value: '需要治理' },
            { label: '未确认', value: '未确认' },
            { label: '无需治理', value: '无需治理' },
          ],
        },
        {
          show: true,
          prop: 'content',
          label: '内容',
          type: 'input',
        },
        {
          show: true,
          prop: 'comb',
          label: '属性唯一性',
          selectAll: false,
          type: 'checkbox',
        },
        {
          show: true,
          prop: 'reet',
          label: '格式有效性',
          selectAll: false,
          type: 'checkbox',
        },
        {
          show: true,
          prop: 'config',
          label: '配置',
          type: 'click',
        },
        {
          show: true,
          prop: 'process',
          label: '治理流程',
          type: 'click',
          templet: function (d) {
            if (d.advice == '需要治理') {
              return true
            } else {
              return false
            }
          },
        },
      ],
      testData: [
        {
          tableNameEn: 'nb_tab_mee1',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '需要治理',
          content: '不知道',
          comb: true,
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_mee2',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '需要治理',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_mee3',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '需要治理',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_mee4',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0845',
          src: 114,
          advice: '未确认',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_mee5',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '未确认',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_mee6',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '未确认',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_mee7',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '未确认',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_mee8',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '需要治理',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_mee9',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '需要治理',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_mee10',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '需要治理',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_mee11',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '需要治理',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_mee12',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '需要治理',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_mee13',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '需要治理',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_mee14',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '需要治理',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_mee15',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '需要治理',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_mee16',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '需要治理',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_43',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '需要治理',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_meea',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '需要治理',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_meea',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '需要治理',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_meea',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '需要治理',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_meea',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '需要治理',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_meea',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '需要治理',
          config: '配置',
          process: '治理',
        },
        {
          tableNameEn: 'nb_tab_meea',
          tableNameZh: '电围电查',
          sourceId: 'JZ_RESOURCE_0847',
          src: 114,
          advice: '未确认',
          config: '配置',
          process: '治理',
        },
      ],
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      loading: false,
    }
  },
  mounted() {},
  methods: {
    filterChange(filters) {
      console.log('filterChange:', filters)
      console.log('sourceId:', filters.sourceId)
    },

    sortChangeTable(data) {
      console.log('sortChangeTable:', data)
    },

    updateTable() {
      console.log('updateTable:')
    },
    //点击下一页或者选择页数 val为点击后的第几页
    handleCurrentChange(val) {
      console.log('点击的页数:' + val)
    },
    //每页几条的change size为点击选择后的pageSize
    handleSizeChange(size) {
      console.log('...handleSizeChange...size:' + size)
    },
    selectChange(row) {
      console.log(row)
    },
    textClickHandle(column, row, prop) {
      console.log(column)
      console.log(row)
      console.log(prop)
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 200
    },
  },
}
</script>

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';
.content-wrap {
  padding: 15px;
}
</style>

<template>
  <div class="page-dealwrapper">
    <div class="page-title">
      <div>协议{{ this.$route.query.resourceChiName }}的清洗规则</div>
    </div>
    <div class="page-content">
      <div class="extract-rules-gro">
        <filter-table
          :mapId="this.$route.query.mapId"
          :resourceId="this.$route.query.resourceId"
        ></filter-table>
        <grid-table
          :mapId="this.$route.query.mapId"
          :resourceId="this.$route.query.resourceId"
        ></grid-table>
        <verify-table
          :mapId="this.$route.query.mapId"
          :resourceId="this.$route.query.resourceId"
        ></verify-table>
        <dedup-table
          :mapId="this.$route.query.mapId"
          :resourceId="this.$route.query.resourceId"
        ></dedup-table>
      </div>
    </div>
  </div>
</template>

<script>
import filterTable from './filterTable.vue'
import gridTable from './gridTable.vue'
import verifyTable from './verifyTable.vue'
import dedupTable from './dedupTable.vue'
export default {
  components: { filterTable, gridTable, verifyTable, dedupTable },
  name: 'cleanRule',
  data() {
    return {}
  },
  watch: {},
  created() {
    console.log(this.$route.query)
  },
  mounted() {},
  methods: {},
}
</script>

<style lang="scss" scoped>
.extract-rules-gro {
  padding: 20px;
}
.title-grop {
  padding: 10px 0;
  font-size: 14px;
  color: #303133;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-pack: justify;
  justify-content: space-between;
}
</style>

<template>
  <div class="detail-list">
    <ul class="detail-list-ul">
      <li class="detail-list-li" :key="index" v-for="(item, index) in listData">
        <span class="detail-list-item item-label">{{ item.label }}:</span>
        <span class="detail-list-item item-value" :title="item.title">{{
          item.value
        }}</span>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: 'df-detail-list',
  props: {
    listData: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {}
  },
}
</script>

<style lang="scss" scoped>
$boderColor: #ebeef5;
.detail-list {
  width: 100%;
  margin-top: 15px;
  max-height: 800px;
  overflow-x: hidden;
  overflow-y: auto;
  &-ul {
    border: 1px solid $boderColor;
    border-radius: 3px;
    list-style: none;
    .detail-list-li {
      list-style: none;
      height: 32px;
      line-height: 32px;
      border-bottom: 1px solid $boderColor;
      display: flex;
      align-items: center;
      &:last-child {
        border: 0;
      }
      &:nth-child(2n) {
        background: #f5f7fa;
      }
      .detail-list-item {
        flex: 1;
        height: 100%;
      }
      .item-label {
        border-right: 1px solid $boderColor;
        text-align: right;
        padding-right: 10px;
      }
      .item-value {
        padding-left: 10px;
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
      }
    }
  }
}
</style>

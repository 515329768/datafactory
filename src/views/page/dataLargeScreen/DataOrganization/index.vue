<template>
  <div class="content-box">
    <div class="title-text">数据组织</div>
    <div class="panel-box">
      <div class="panel-item">
        <h2>数据组织一级分类</h2>
        <OrganizationTopCategory v-bind="$attrs" />
        <div class="arrow">
          <img src="~@/assets/bigscreen_images/arrow.png" alt />
        </div>
      </div>
      <div class="panel-item">
        <h2>数据组织二级分类</h2>
        <OrganizationSecondCategory v-bind="$attrs" />
        <div class="arrow">
          <img src="~@/assets/bigscreen_images/arrow.png" alt />
        </div>
      </div>
      <div class="panel-item">
        <h2>数据组织三级分类</h2>
        <OrganizationThirdCategory v-bind="$attrs" />
      </div>
    </div>
  </div>
</template>

<script>
import OrganizationTopCategory from './components/OrganizationTopCategory'
import OrganizationSecondCategory from './components/OrganizationSecondCategory'
import OrganizationThirdCategory from './components/OrganizationThirdCategory'
export default {
  name: 'DataOrganization',
  components: {
    OrganizationTopCategory,
    OrganizationSecondCategory,
    OrganizationThirdCategory,
  },
}
</script>

<style lang="scss" scoped>
.content-box {
  width: 100%;
  height: 100%;
  background: url(~@/assets/bigscreen_images/list-bg.png) no-repeat;
  background-size: 100% 100%;

  .title-text {
    font-size: 0.25rem;
    text-align: center;
    color: #e5e5e5;
    line-height: 0.4rem;
    letter-spacing: 2px;
  }
  .panel-box {
    height: 2.916667rem;
    display: flex;
    .panel-item {
      flex: 1;
      position: relative;
      h2 {
        width: 6.616667rem;
        color: #1788f1;
        font-size: 0.23rem;
        font-weight: normal;
        background: url(~@/assets/bigscreen_images/line2.png) no-repeat center;
        background-size: 100%;
        padding: 0;
        margin: 0.25rem 0 0.083333rem 0.186667rem;
      }
      .arrow {
        width: 0.266667rem;
        height: 0.55rem;
        position: absolute;
        top: 45%;
        right: 0;
        -ms-animation: arrow 5s 3s ease-in infinite alternate;
        -moz-animation: arrow 5s 3s ease-in infinite alternate;
        -webkit-animation: arrow 5s 3s ease-in infinite alternate;
        -o-animation: arrow 5s 3s ease-in infinite alternate;
        -webkit-animation: arrow 5s 3s ease-in infinite alternate;
        animation: arrow 5s 3s ease-in infinite alternate;
        img {
          width: 100%;
          height: auto;
        }
      }
    }
  }
}

@-webkit-keyframes arrow {
  0% {
    right: 0;
  }
  25% {
    right: 3%;
  }
  50% {
    right: 0%;
  }
  75% {
    right: -3%;
  }
  100% {
    right: 0;
  }
}
@keyframes arrow {
  0% {
    right: 0;
  }
  25% {
    right: 3%;
  }
  50% {
    right: 0%;
  }
  75% {
    right: -3%;
  }
  100% {
    right: 0;
  }
}
</style>

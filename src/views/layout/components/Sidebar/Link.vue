<template>
  <!-- eslint-disable vue/require-component-is -->
  <component v-bind="linkProps(to)">
    <slot />
  </component>
</template>

<script>
import { isExternal } from '@/utils/validate'

export default {
  props: {
    to: {
      type: String | Object,
      required: true,
    },
    menuLevel: {
      type: String,
      default: '',
    },
  },
  methods: {
    linkProps(url) {
      if (typeof url == 'string') {
        if (isExternal(url)) {
          return {
            is: 'router-link',
            tag: 'a',
            to: url,
            target: '_blank',
          }
        } else {
          /**
           *  一级菜单中除首页和需要跳转的页面(例：isExternal)外，不使用router-link,
           * 解决点击一级菜单时触发router-link，清除当前正处在编辑情况下的页面所携带的参数
           */
          let noLink =
            this.menuLevel === 'top' && url != '/dataStorageMonitoring'
          return {
            is: noLink ? 'div' : 'router-link',
            to: url,
          }
        }
      } else {
        return {
          is: 'router-link',
          to: url,
        }
      }
    },
  },
}
</script>

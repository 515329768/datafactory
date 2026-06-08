<template>
  <router-link v-if="isRouterLink" :to="to" :target="linkTarget">
    <slot />
  </router-link>
  <div v-else>
    <slot />
  </div>
</template>

<script>
import { isExternal } from '@/utils/validate'

export default {
  props: {
    to: {
      type: [String, Object],
      required: true,
    },
    menuLevel: {
      type: String,
      default: '',
    },
  },
  computed: {
    isRouterLink() {
      if (typeof this.to !== 'string') return true
      if (isExternal(this.to)) return true
      // Top-level menu items (except home page) don't use router-link
      if (this.menuLevel === 'top' && this.to !== '/dataStorageMonitoring') return false
      return true
    },
    linkTarget() {
      if (typeof this.to === 'string' && isExternal(this.to)) return '_blank'
      return undefined
    },
  },
}
</script>

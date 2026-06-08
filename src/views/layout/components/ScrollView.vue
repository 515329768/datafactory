<script>
import { h } from 'vue'
import { ArrowLeft, ArrowRight } from '@element-plus/icons'

export default {
  props: {
    width: {
      type: String,
      default: '100%',
    },
  },

  data() {
    return {
      scrollable: false,
      navOffset: 0,
      height: 0,
    }
  },

  computed: {
    navStyle() {
      return {
        transform: `translateX(-${this.navOffset}px)`,
      }
    },
  },

  methods: {
    scrollPrev() {
      const containerSize = this.$refs.navScroll.offsetWidth
      const currentOffset = this.navOffset
      if (!currentOffset) return
      const newOffset =
        currentOffset > containerSize ? currentOffset - containerSize : 0
      this.navOffset = newOffset
    },
    scrollNext() {
      const navSize = this.$refs.nav.offsetWidth
      const containerSize = this.$refs.navScroll.offsetWidth
      const currentOffset = this.navOffset
      if (navSize - currentOffset <= containerSize) return
      const newOffset =
        navSize - currentOffset > containerSize * 2
          ? currentOffset + containerSize
          : navSize - containerSize

      this.navOffset = newOffset
    },
    scrollToActiveTab() {
      if (!this.scrollable) return
      const nav = this.$refs.nav
      const activeTab = this.$el.querySelector('.is-active')
      if (!activeTab) return
      const navScroll = this.$refs.navScroll
      const activeTabBounding = activeTab.getBoundingClientRect()
      const navScrollBounding = navScroll.getBoundingClientRect()
      const maxOffset = nav.offsetWidth - navScrollBounding.width
      const currentOffset = this.navOffset
      let newOffset = currentOffset
      if (activeTabBounding.left < navScrollBounding.left) {
        newOffset =
          currentOffset - (navScrollBounding.left - activeTabBounding.left)
      }
      if (activeTabBounding.right > navScrollBounding.right) {
        newOffset =
          currentOffset + activeTabBounding.right - navScrollBounding.right
      }
      newOffset = Math.max(newOffset, 0)
      this.navOffset = Math.min(newOffset, maxOffset)
    },
    update() {
      if (!this.$refs.nav) return
      const navSize = this.$refs.nav.offsetWidth
      this.height = this.$refs.nav.offsetHeight
      const containerSize = this.$refs.navScroll.offsetWidth
      const currentOffset = this.navOffset
      if (containerSize < navSize) {
        this.scrollable = this.scrollable || {}
        this.scrollable.prev = currentOffset
        this.scrollable.next = currentOffset + containerSize < navSize
        if (navSize - currentOffset < containerSize) {
          this.navOffset = navSize - containerSize
        }
      } else {
        this.scrollable = false
        if (currentOffset > 0) {
          this.navOffset = 0
        }
      }
    },
  },

  updated() {
    this.update()
  },

  render() {
    const { navStyle, scrollable, scrollNext, scrollPrev, height, width } = this
    const lineHeight = {
      'line-height': height + 'px',
    }
    const scrollBtn = scrollable
      ? [
          h('span', {
            class: ['scrollView__nav-prev', scrollable.prev ? '' : 'is-disabled'],
            onClick: scrollPrev,
          }, [
            h('el-icon', { style: lineHeight }, [h(ArrowLeft)]),
          ]),
          h('span', {
            class: ['scrollView__nav-next', scrollable.next ? '' : 'is-disabled'],
            onClick: scrollNext,
          }, [
            h('el-icon', { style: lineHeight }, [h(ArrowRight)]),
          ]),
        ]
      : null
    return h('div', {
      class: ['scrollView__nav-wrap', scrollable ? 'is-scrollable' : ''],
      style: { width },
    }, [
      scrollBtn,
      h('div', { class: 'scrollView__nav-scroll', ref: 'navScroll' }, [
        h('div', { class: 'scrollView__nav', ref: 'nav', style: navStyle }, [
          this.$slots.default && this.$slots.default(),
        ]),
      ]),
    ])
  },
  mounted() {
    this._resizeObserver = new ResizeObserver(() => this.update())
    this._resizeObserver.observe(this.$el)
  },
  beforeUnmount() {
    if (this._resizeObserver) {
      this._resizeObserver.disconnect()
    }
  },
}
</script>

<style></style>

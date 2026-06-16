<template>
  <div class="split-pane" :class="mode" ref="container">
    <div class="split-pane-left" :style="leftStyle">
      <slot name="left" />
    </div>
    <div class="split-pane-divider" @mousedown="startDrag" :style="dividerStyle"></div>
    <div class="split-pane-right" :style="rightStyle">
      <slot name="right" />
    </div>
  </div>
</template>

<script>
import { ref, computed, onBeforeUnmount } from 'vue'

export default {
  name: 'df-split-pane',
  props: {
    modelValue: { type: [String, Number], default: '50%' },
    min: { type: String, default: '0' },
    mode: { type: String, default: 'horizontal' },
  },
  emits: ['update:modelValue', 'on-move-start'],
  setup(props, { emit }) {
    const container = ref(null)
    let dragging = false

    const getRatio = () => {
      const v = props.modelValue
      if (typeof v === 'string' && v.includes('%')) return parseFloat(v) / 100
      return 0.5
    }

    const leftStyle = computed(() => {
      if (props.mode === 'vertical') {
        return { height: props.modelValue, overflow: 'hidden' }
      }
      return { width: props.modelValue, overflow: 'hidden' }
    })

    const rightStyle = computed(() => {
      return { flex: 1, overflow: 'hidden' }
    })

    const dividerStyle = computed(() => {
      if (props.mode === 'vertical') {
        return { cursor: 'row-resize', height: '4px', width: '100%', background: '#e8e8e8' }
      }
      return { cursor: 'col-resize', width: '4px', background: '#e8e8e8' }
    })

    const startDrag = (e) => {
      dragging = true
      emit('on-move-start')
      document.addEventListener('mousemove', onDrag)
      document.addEventListener('mouseup', stopDrag)
    }

    const onDrag = (e) => {
      if (!dragging || !container.value) return
      const rect = container.value.getBoundingClientRect()
      let ratio
      if (props.mode === 'vertical') {
        ratio = ((e.clientY - rect.top) / rect.height) * 100
      } else {
        ratio = ((e.clientX - rect.left) / rect.width) * 100
      }
      // 处理 min 属性
      let minRatio = 10
      if (props.min) {
        const minVal = parseFloat(props.min)
        if (props.min.includes('px') && rect.width > 0) {
          minRatio = (minVal / rect.width) * 100
        } else if (props.min.includes('%')) {
          minRatio = minVal
        } else {
          minRatio = minVal
        }
      }
      if (ratio < minRatio) ratio = minRatio
      if (ratio > 90) ratio = 90
      emit('update:modelValue', ratio + '%')
    }

    const stopDrag = () => {
      dragging = false
      document.removeEventListener('mousemove', onDrag)
      document.removeEventListener('mouseup', stopDrag)
    }

    onBeforeUnmount(() => {
      document.removeEventListener('mousemove', onDrag)
      document.removeEventListener('mouseup', stopDrag)
    })

    return { container, leftStyle, rightStyle, dividerStyle, startDrag }
  }
}
</script>

<style scoped>
.split-pane {
  display: flex;
  height: 100%;
  width: 100%;
}
.split-pane.vertical {
  flex-direction: column;
}
.split-pane-divider {
  flex-shrink: 0;
  position: relative;
  z-index: 10;
}
.split-pane-divider:hover {
  background: #00c2de !important;
}
.split-pane-left, .split-pane-right {
  overflow: hidden;
}
</style>

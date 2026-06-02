<template>
  <span class="custom-text">
    {{ text || '-' }}
  </span>
</template>

<script>
export default {
  name: 'CustomText',
  props: {
    text: {
      type: String,
      default: '',
    },
  },
}
</script>

<style lang="scss" scoped></style>

<template>
  <iframe id="pin-iframe" :src="`${baseUrl}/pin.html#/intro/1`" frameborder="0"></iframe>
</template>

<script>
export default {
  name: 'Basic',
  setup() {
    return {
      baseUrl: process.env.VUE_APP_PAGE_PATH,
    };
  },
};
</script>

<style scoped></style>

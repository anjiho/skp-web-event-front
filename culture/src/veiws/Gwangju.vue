<template>
  <iframe id="gwangju-iframe" :src="`${baseUrl}/gwangju.html#/ready`" frameborder="0"></iframe>
</template>

<script>
  export default {
    name: 'Basic',
    setup() {
      return {
        // baseUrl: '/public/',
        baseUrl: process.env.VUE_APP_PAGE_PATH,
      };
    },
  };
</script>

<style scoped></style>

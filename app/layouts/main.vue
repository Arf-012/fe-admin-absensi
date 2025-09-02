<template>
  <div>
    <HeaderPanel @exportAttendance="showModalExport = true" />
    <slot />
    <Footer/>
  </div>
</template>

<script lang="ts" setup>
  const showModalExport = ref(false);
</script>

<style>

</style>
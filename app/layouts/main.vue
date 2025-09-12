<!-- components/AppLayout.vue -->
<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
    <HeaderPanel @exportAttendance="$emit('exportAttendance')" />
    
    <div class="flex flex-col gap-3 p-5">
      <slot />
    </div>
    
    <Footer />
  </div>
</template>

<script setup lang="ts">
defineEmits(['exportAttendance'])
</script>
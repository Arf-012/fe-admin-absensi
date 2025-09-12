<template>
  <div class="flex justify-center p-2 mt-4 gap-1">
    <button
      @click="emit('go-to', 1)"
      :disabled="page === 1"
      class="px-3 py-1 border rounded cursor-pointer"
    >
      «
    </button>
    <button
      @click="emit('go-to', page - 1)"
      :disabled="page === 1"
      class="px-3 py-1 border rounded cursor-pointer"
    >
      ‹
    </button>
    <button
      v-for="p in visiblePages"
      :key="p"
      @click="emit('go-to', p)"
      :class="[
        'px-3 py-1 border rounded cursor-pointer',
        { 'bg-primary-dark text-white': page === p },
      ]"
    >
      {{ p }}
    </button>
    <button
      @click="emit('go-to', page + 1)"
      :disabled="page === totalPages"
      class="px-3 py-1 border rounded cursor-pointer"
    >
      ›
    </button>
    <button
      @click="emit('go-to', totalPages)"
      :disabled="page === totalPages"
      class="px-3 py-1 border rounded cursor-pointer"
    >
      »
    </button>
  </div>
</template>

<script lang="ts" setup>
  const props = defineProps<{
    page: number;
    totalPages: number;
    visiblePages: number[];
  }>();


  const emit = defineEmits<{
    (e: 'go-to', page: number): void;
  }>();

</script>

<style></style>

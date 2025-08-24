<template>
  <div
    class="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 flex flex-col items-center justify-center text-center gap-2 w-full cursor-pointer transition-all duration-300 overflow-hidden"
    @mouseenter="expanded = true"
    @mouseleave="expanded = false"
  >
    <span :class="['py-2 px-3 rounded-md', bgColor]">
      <icon :name="logo" class="w-8 h-8" :class="iconColor" />
    </span>

    <p class="font-medium">{{ text }}</p>

    <p class="text-xl font-bold">{{ data || value }}</p>

    <transition name="expand">
      <div v-if="expanded" class="mt-3 border-t pt-3 space-y-2 w-full text-sm text-gray-600">
        <div
          v-for="(count, role) in details"
          :key="role"
          class="flex justify-between"
        >
          <span class="capitalize">{{ role }}</span>
          <span>{{ count }}</span>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const props = defineProps({
  text: String,
  data: String,
  value: Number,
  logo: {
    type: String,
    default: "lucide-info",
  },
  bgColor: {
    type: String,
    default: "bg-white",
  },
  iconColor: {
    type: String,
    default: "text-primary-dark",
  },
  details: {
    type: Object as () => Record<string, number>, // { admin: 1, guru: 53 }
    default: () => ({}),
  },
});

const expanded = ref(false);
</script>

<style scoped>
.expand-enter-active,
.expand-leave-active {
  transition: all 0.3s ease;
}
.expand-enter-from,
.expand-leave-to {
  max-height: 0;
  opacity: 0;
}
.expand-enter-to,
.expand-leave-from {
  max-height: 500px;
  opacity: 1;
}
</style>

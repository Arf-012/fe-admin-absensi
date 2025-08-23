<template>
  <div class="bg-white rounded-2xl shadow-lg border border-gray-100  p-6 flex flex-col items-center justify-center text-center gap-2 w-full">
    <span :class="['py-2 px-3 rounded-md', bgColor] ">
      <icon :name="logo" class="w-8 h-8" :class="iconColor" />
    </span>
    <p class="font-medium">{{ text }}</p>
    <p class="text-xl font-bold">{{ data || value}}</p>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({
  text: String,
  data: String,
  value: Number,
  logo: {
    type: String,
    default: "lucide-info"
  },
  bgColor: {
    type: String,
    default: "bg-white"
  },
  iconColor: {
    type: String,
    default: "text-primary-dark"
  }
})
</script>

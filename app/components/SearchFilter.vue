<template>
  <div class="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-6">
    <div class="flex flex-col justify-center items-center sm:flex-row gap-4">
      <div class="flex-1">
        <div class="relative">
          <icon name="lucide-search" class="absolute left-3 top-1/2 -translate-y-1/2"/>
          <input
            type="text"
            placeholder="Cari nama atau Nomor Induk..."
            v-model="search"
            class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            @input="emitSearch"
          >
        </div>
      </div>
      <div class="sm:w-48">
        <input
          id="tanggal"
          v-model="tanggal"
          type="date"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          @change="emitTanggal"
        />
      </div>
      <div class="flex items-end">
        <button
          @click=""
          class="bg-primary-dark hover:bg-secondary-dark text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <svg
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            ></path>
          </svg>
          Refresh
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps<{
  tanggal: string;
  search: string;
}>();

const emit = defineEmits(["update:tanggal", "update:search"]);

const tanggal = ref(props.tanggal);
const search = ref(props.search);

const emitTanggal = () => {
  emit("update:tanggal", tanggal.value);
};

const emitSearch = () => {
  emit("update:search", search.value);
};
watch(
  () => props.tanggal,
  (val) => (tanggal.value = val)
);

watch(
  () => props.search,
  (val) => (search.value = val)
);

watch(tanggal, (val) => {
  emit("update:tanggal", val);
});

watch(search, (val) => {
  emit("update:search", val);
});
</script>

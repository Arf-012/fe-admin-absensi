<template>
  <div class="glass-card rounded-lg shadow-sm border overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full">
        <thead class="bg-gray-300">
          <tr>
            <th class="px-4 py-3 text-center text-xs font-semibold text-gray-900 uppercase tracking-wider">No</th>
            <th class="px-4 py-3 text-center text-xs font-semibold text-gray-900 uppercase tracking-wider">Nama</th>
            <th class="px-4 py-3 text-center text-xs font-semibold text-gray-900 uppercase tracking-wider">Email</th>
            <th class="px-4 py-3 text-center text-xs font-semibold text-gray-900 uppercase tracking-wider">Tanggal</th>
            <th class="px-4 py-3 text-center text-xs font-semibold text-gray-900 uppercase tracking-wider">Jam Masuk</th>
            <th class="px-4 py-3 text-center text-xs font-semibold text-gray-900 uppercase tracking-wider">Jam Pulang</th>
            <th class="px-4 py-3 text-center text-xs font-semibold text-gray-900 uppercase tracking-wider">Keterangan Masuk</th>
            <th class="px-4 py-3 text-center text-xs font-semibold text-gray-900 uppercase tracking-wider">Keterangan Pulang</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr
            v-for="(item, index) in paginatedData"
            :key="item.user_id + item.tanggal"
            class="hover:bg-gray-50 transition-colors"
          >
            <td class="px-4 py-4 text-sm font-medium text-gray-900 text-center">
              {{ (currentPage - 1) * itemsPerPage + index + 1 }}
            </td>
            <td class="px-4 py-4 text-sm font-medium text-gray-900 text-center">{{ item.user.name }}</td>
            <td class="px-4 py-4 text-sm text-gray-600 text-center">{{ item.user.email }}img</td>
            <td class="px-4 py-4 text-sm text-gray-600 text-center">{{ item.tanggal }}</td>
            <td class="px-4 py-4 text-sm text-gray-600 text-center">{{ item.jam_masuk || "-" }}</td>
            <td class="px-4 py-4 text-sm text-gray-600 text-center">{{ item.jam_pulang || "-" }}</td>
            <td class="px-4 py-4 text-sm text-gray-600 text-center">
              <span
                class="px-2.5 self-center py-1 justify-center w-fit rounded-2xl"
                :class="{
                  'bg-green-600 font-semibold text-white': item.keterangan_masuk === 'hadir',
                  'bg-primary-red font-semibold': item.keterangan_masuk === 'tidak hadir',
                  'bg-yellow-300 font-semibold': item.keterangan_masuk === 'izin',
                  'bg-red-300 font-semibold text-white' : item.keterangan_masuk === 'sakit'
                }"
              >
                {{ item.keterangan_masuk }}
              </span>
            </td>
            <td class="px-4 py-4 text-sm text-gray-600 text-center">{{ item.keterangan_pulang }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="flex justify-center p-2 mt-4 gap-1">
      <button @click="goToPage(1)" :disabled="currentPage === 1" class="px-3 py-1 border rounded">«</button>
      <button @click="goToPage(currentPage - 1)" :disabled="currentPage === 1" class="px-3 py-1 border rounded">‹</button>

      <button
        v-for="page in visiblePages"
        :key="page"
        @click="goToPage(page)"
        :class="['px-3 py-1 border rounded', { 'bg-primary-dark text-white': currentPage === page }]"
      >
        {{ page }}
      </button>

      <button @click="goToPage(currentPage + 1)" :disabled="currentPage === totalPages" class="px-3 py-1 border rounded">›</button>
      <button @click="goToPage(totalPages)" :disabled="currentPage === totalPages" class="px-3 py-1 border rounded">»</button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from "vue";
import type { Attendance } from "~/types/main.type";

const props = defineProps<{
  data: Attendance[];
  search: string;
}>();

const currentPage = ref(1);
const itemsPerPage = 10;
const maxVisiblePages = 5;

const filteredData = computed(() => {
  if (!props.data) return [];
  const keyword = props.search?.toLowerCase() || "";
  return props.data.filter(
    (item) =>
      item.user.name.toLowerCase().includes(keyword) ||
      item.user.no_induk.toLowerCase().includes(keyword)
  );
});

const totalPages = computed(() =>
  Math.ceil(filteredData.value.length / itemsPerPage)
);

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  return filteredData.value.slice(start, start + itemsPerPage);
});

const visiblePages = computed(() => {
  let startPage = Math.max(1, currentPage.value - Math.floor(maxVisiblePages / 2));
  let endPage = startPage + maxVisiblePages - 1;

  if (endPage > totalPages.value) {
    endPage = totalPages.value;
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  const pages = [];
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }
  return pages;
});

function goToPage(page: number) {
  if (page < 1 || page > totalPages.value) return;
  currentPage.value = page;
}
</script>

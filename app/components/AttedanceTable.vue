<template>
  <div class="glass-card  rounded-lg shadow-sm border overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full">
        <thead class="bg-gray-300">
          <tr>
            <th
              class="px-4 py-3 text-center text-xs font-semibold text-gray-900 uppercase tracking-wider"
            >
              No
            </th>
            <th
              class="px-4 py-3 text-center text-xs font-semibold text-gray-900 uppercase tracking-wider"
            >
              Nama
            </th>
            <th
              class="px-4 py-3 text-center text-xs font-semibold text-gray-900 uppercase tracking-wider"
            >
              Email
            </th>
            <th
              class="px-4 py-3 text-center text-xs font-semibold text-gray-900 uppercase tracking-wider"
            >
              Tanggal
            </th>
            <th
              class="px-4 py-3 text-center text-xs font-semibold text-gray-900 uppercase tracking-wider"
            >
              Jam Masuk
            </th>
            <th
              class="px-4 py-3 text-center text-xs font-semibold text-gray-900 uppercase tracking-wider"
            >
              Jam Pulang
            </th>
            <th
              class="px-4 py-3 text-center text-xs font-semibold text-gray-900 uppercase tracking-wider"
            >
              Keterangan Masuk
            </th>
            <th
              class="px-4 py-3 text-center text-xs font-semibold text-gray-900 uppercase tracking-wider"
            >
              Keterangan Pulang
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr
            v-for="(item, index) in filteredData"
            :key="item.user_id + item.tanggal"
            class="hover:bg-gray-50 transition-colors"
          >
            <td
              class="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900 text-center"
            >
              {{ index + 1 }}
            </td>
            <td
              class="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900 text-center"
            >
              {{ item.user.name }}
            </td>
            <td
              class="px-4 py-4 whitespace-nowrap text-sm text-gray-600 text-center"
            >
              {{ item.user.email }}
            </td>
            <td
              class="px-4 py-4 whitespace-nowrap text-sm text-gray-600 text-center"
            >
              {{ item.tanggal }}
            </td>
            <td
              class="px-4 py-4 whitespace-nowrap text-sm text-gray-600 text-center"
            >
              {{ item.jam_masuk || "-" }}
            </td>
            <td
              class="px-4 py-4 whitespace-nowrap text-sm text-gray-600 text-center"
            >
              {{ item.jam_pulang || "-" }}
            </td>
            <td
              class="px-4 py-4 whitespace-nowrap text-sm text-gray-600 text-center"
            >
              <span class="p-3 rounded-2xl"
                :class="{
                  'bg-green-600 font-semibold text-white':
                    item.keterangan_masuk === 'hadir',
                  'bg-primary-red font-semibold': item.keterangan_masuk === 'alpha',
                  'bg-yellow-300 font-semibold': item.keterangan_masuk === 'izin',
                }"
              >
                {{ item.keterangan_masuk }}
              </span>
            </td>
            <td
              class="px-4 py-4 whitespace-nowrap text-sm text-gray-600 text-center"
            >
              {{ item.keterangan_pulang }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { Attendance } from "~/types/main.type";

const props = defineProps<{
  data: Attendance[];
  search: String;
}>();

const filteredData = computed(() => {
  if (!props.data) return props.data;
  const keyword = props.search.toLowerCase();
  return props.data.filter(
    (item) =>
      item.user.name.toLowerCase().includes(keyword) ||
      item.user.no_induk.toLowerCase().includes(keyword)
  );
});
</script>

<style></style>

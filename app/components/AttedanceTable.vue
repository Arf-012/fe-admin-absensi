<template>
      <div
      v-if="showModal"
      class=" glass-card fixed inset-0 flex items-center justify-center z-50"
    >
      <div
        class="flex max-w-4xl max-h-[90vh] w-auto h-auto bg-white rounded-lg shadow-lg overflow-hidden"
      >
        <!-- Tombol close -->
        <button
          @click="closeModal"
          class=" bg-white rounded-full p-1 shadow hover:bg-gray-200 z-10"
        >
          ✖
        </button>

        <!-- Gambar -->
        <img
          v-if="selectedPhoto"
          :src="`${apiUrl}/storage/${selectedPhoto}`"
          alt="Foto Absensi"
          class="max-w-full max-h-[90vh] "
        />
      </div>
    </div>
  <div class="glass-card rounded-lg shadow-sm border overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full">
        <thead class="bg-gray-300">
          <tr>
            <th class="px-4 py-3 text-center text-xs font-semibold">No</th>
            <th class="px-4 py-3 text-center text-xs font-semibold">Nama</th>
            <th class="px-4 py-3 text-center text-xs font-semibold">Email</th>
            <th class="px-4 py-3 text-center text-xs font-semibold">Tanggal</th>
            <th class="px-4 py-3 text-center text-xs font-semibold">
              Jam Masuk
            </th>
            <th class="px-4 py-3 text-center text-xs font-semibold">
              Jam Pulang
            </th>
            <th class="px-4 py-3 text-center text-xs font-semibold">
              Keterangan Masuk
            </th>
            <th class="px-4 py-3 text-center text-xs font-semibold">
              Foto Masuk
            </th>
            <th class="px-4 py-3 text-center text-xs font-semibold">
              Keterangan Pulang
            </th>
            <th class="px-4 py-3 text-center text-xs font-semibold">
              Foto Pulang
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr
            v-for="(item, index) in paginatedData"
            :key="item.user_id + item.tanggal"
            class="hover:bg-gray-50 transition-colors"
          >
            <td class="px-4 py-4 text-sm text-center">
              {{ (currentPage - 1) * itemsPerPage + index + 1 }}
            </td>
            <td class="px-4 py-4 text-sm text-center">{{ item.user.name }}</td>
            <td class="px-4 py-4 text-sm text-center">{{ item.user.email }}</td>
            <td class="px-4 py-4 text-sm text-center">{{ item.tanggal }}</td>
            <td class="px-4 py-4 text-sm text-center">
              {{ item.jam_masuk || "-" }}
            </td>
            <td class="px-4 py-4 text-sm text-center">
              {{ item.jam_pulang || "-" }}
            </td>
            <td class="px-4 py-4 text-sm text-center">
              <span
                class="px-2.5 py-1 rounded-2xl"
                :class="{
                  'bg-green-600 font-semibold text-white':
                    item.keterangan_masuk === 'hadir',
                  'bg-primary-red font-semibold':
                    item.keterangan_masuk === 'tidak hadir',
                  'bg-red-900 font-semibold': item.keterangan_masuk === 'Telat',
                  'bg-yellow-300 font-semibold':
                    item.keterangan_masuk === 'izin',
                  'bg-red-300 font-semibold text-white':
                    item.keterangan_masuk === 'sakit',
                }"
              >
                {{ item.keterangan_masuk }}
              </span>
            </td>
            <td class="px-4 py-4 text-sm text-center">
              <button
                v-if="item.photo_masuk"
                class="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                @click="openModal(item.photo_masuk)"
              >
                Lihat Foto
              </button>
              <span v-else>-</span>
            </td>
            <td class="px-4 py-4 text-sm text-center">
              {{ item.keterangan_pulang }}
            </td>
            <td class="px-4 py-4 text-sm text-center">
              <button
                v-if="item.photo_keluar"
                class="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                @click="openModal(item.photo_keluar)"
              >
                Lihat Foto
              </button>
              <span v-else>-</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="flex justify-center p-2 mt-4 gap-1">
      <button
        @click="goToPage(1)"
        :disabled="currentPage === 1"
        class="px-3 py-1 border rounded"
      >
        «
      </button>
      <button
        @click="goToPage(currentPage - 1)"
        :disabled="currentPage === 1"
        class="px-3 py-1 border rounded"
      >
        ‹
      </button>
      <button
        v-for="page in visiblePages"
        :key="page"
        @click="goToPage(page)"
        :class="[
          'px-3 py-1 border rounded',
          { 'bg-primary-dark text-white': currentPage === page },
        ]"
      >
        {{ page }}
      </button>
      <button
        @click="goToPage(currentPage + 1)"
        :disabled="currentPage === totalPages"
        class="px-3 py-1 border rounded"
      >
        ›
      </button>
      <button
        @click="goToPage(totalPages)"
        :disabled="currentPage === totalPages"
        class="px-3 py-1 border rounded"
      >
        »
      </button>
    </div>


  </div>
</template>

<script lang="ts" setup>
import type { Attendance } from "~/types/main.type";
const apiUrl = useRuntimeConfig().public.apiBase;


const props = defineProps<{
  data: Attendance[];
  search: string;
}>();

const currentPage = ref(1);
const itemsPerPage = 10;
const maxVisiblePages = 5;

const showModal = ref(false);
const selectedPhoto = ref<string | null>(null);

function openModal(photo: string) {
  selectedPhoto.value = photo;
  showModal.value = true;
}
function closeModal() {
  showModal.value = false;
  selectedPhoto.value = null;
}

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
  let startPage = Math.max(
    1,
    currentPage.value - Math.floor(maxVisiblePages / 2)
  );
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

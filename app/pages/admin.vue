<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow-sm border-b">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-4">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">Panel Admin - Absensi</h1>
            <p class="text-sm text-gray-600 mt-1">Kelola dan pantau absensi karyawan</p>
          </div>
          <button class="flex items-center gap-2 bg-primary-dark hover:bg-secondary-dark text-white px-4 py-2 rounded-lg transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            Export Data
          </button>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <div class="bg-white rounded-lg shadow-sm border p-6 mb-6">
        <div class="flex flex-col justify-center items-center sm:flex-row gap-4">
          <div class="flex-1">
            <div class="relative">
              <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
              <input
                type="text"
                placeholder="Cari nama karyawan..."
                class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
          </div>
          <div class="sm:w-48">
            <!-- <label for="tanggal" class="block text-sm font-medium text-gray-700 mb-1">Tanggal:</label> -->
            <input
              id="tanggal"
              v-model="tanggal"
              type="date"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              @change="fetchAttendance(tanggal)"
            />
          </div>
          <div class="flex items-end">
            <button
              @click="refreshPage"
              class="bg-primary-dark hover:bg-secondary-dark text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
              Refresh
            </button>
          </div>
        </div>
      </div>

      <div v-if="attendance.length > 0" class="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-4 py-3 text-center  text-xs font-semibold text-gray-900 uppercase tracking-wider">No</th>
                <th class="px-4 py-3 text-center  text-xs font-semibold text-gray-900 uppercase tracking-wider">Nama</th>
                <th class="px-4 py-3 text-center  text-xs font-semibold text-gray-900 uppercase tracking-wider">Email</th>
                <th class="px-4 py-3 text-center  text-xs font-semibold text-gray-900 uppercase tracking-wider">Tanggal</th>
                <th class="px-4 py-3 text-center  text-xs font-semibold text-gray-900 uppercase tracking-wider">Jam Masuk</th>
                <th class="px-4 py-3 text-center  text-xs font-semibold text-gray-900 uppercase tracking-wider">Jam Pulang</th>
                <th class="px-4 py-3 text-center  text-xs font-semibold text-gray-900 uppercase tracking-wider">Keterangan Masuk</th>
                <th class="px-4 py-3 text-center  text-xs font-semibold text-gray-900 uppercase tracking-wider">Keterangan Pulang</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr
                v-for="(item, index) in attendance"
                :key="item.user_id + item.tanggal"
                class="hover:bg-gray-50 transition-colors"
              >
                <td class="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900 text-center">
                  {{ index + 1 }}
                </td>
                <td class="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900 text-center">
                  {{ item.user.name }}
                </td>
                <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-600 text-center">
                  {{ item.user.email }}
                </td>
                <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-600 text-center">
                  {{ item.tanggal }}
                </td>
                <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-600 text-center">
                  {{ item.jam_masuk || "-" }}
                </td>
                <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-600 text-center">
                  {{ item.jam_pulang || "-" }}
                </td>
                <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-600 text-center">
                  {{ item.keterangan_masuk }}
                </td>
                <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-600 text-center">
                  {{ item.keterangan_pulang }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div v-else class="bg-white rounded-lg shadow-sm border p-12">
        <div class="text-center">
          <!-- <img src="../assets/images/absen-icon.svg" alt="" srcset=""> -->
          <p class="text-gray-500 text-lg font-medium">Tidak ada data absensi untuk tanggal ini.</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue';

const { attendance, fetchAttendance } = useAttendance();
const tanggal = ref(new Date().toISOString().substring(0, 10));
const isLoading = ref(false);

const refreshPage = () => {
  window.location.reload();
};

onMounted(async () => {
  await nextTick();
  fetchAttendance(tanggal.value);
});
</script>
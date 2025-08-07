<template>
  <div class="min-h-screen bg-gray-50 flex flex-col gap-3 p-5">
    <HeaderPanel />
    <SearchFilter 
      v-model:tanggal="tanggal"
      v-model:search="searchQuery"
    />
    <AttedanceTable v-if="attendance.length > 0" 
      :data="attendance"
      :search="searchQuery"
    />
    <div v-else class="glass-card rounded-2xl p-5">
      <div class="text-center text-primary-dark text-5xl">
        <Icon name="lucide-calendar"/>
        <p class="text-gray-500 text-lg font-medium">Tidak ada data absensi untuk tanggal ini.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue';

const { attendance, fetchAttendance } = useAttendance();

const tanggal = ref(new Date().toISOString().substring(0, 10));
const searchQuery = ref('');


const isLoading = ref(false);


onMounted(async () => {
  await nextTick();
  fetchAttendance(tanggal.value);
});

watch(tanggal, (newTanggal) => {
  fetchAttendance(newTanggal)
  console.log('Tanggal updated:', newTanggal);
})
</script>
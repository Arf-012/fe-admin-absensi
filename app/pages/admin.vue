<template>
  <div class="min-h-screen bg-gray-50 flex flex-col gap-3 p-5">
    <HeaderPanel />
    <SearchFilter 
      v-model:tanggal="tanggal"
      v-model:search="searchQuery"
    />
    <AttedanceTable 
      :data="attendance"
      :search="searchQuery"
    />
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
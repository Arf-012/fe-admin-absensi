<template>
  <div v-if="visible" class="glass-card fixed inset-0 flex items-center justify-center z-50">
    <div class="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
      <h2 class="text-lg font-bold mb-4">Export Absensi</h2>

      <div class="mb-4 flex gap-4">
        <label class="cursor-pointer flex items-center">
          <input type="radio" v-model="exportType" value="harian" class="mr-2" />
          Harian
        </label>
        <label class="cursor-pointer flex items-center">
          <input type="radio" v-model="exportType" value="bulanan" class="mr-2" />
          Bulanan
        </label>
      </div>

      <form @submit.prevent="submitExport">
        <div v-if="exportType === 'harian'">
          <div class="mb-3">
            <label class="block text-sm font-medium mb-1">Dari Tanggal</label>
            <input v-model="fromDate" type="date" required class="w-full border rounded p-2" />
          </div>
          <div class="mb-3">
            <label class="block text-sm font-medium mb-1">Sampai Tanggal</label>
            <input v-model="toDate" type="date" required class="w-full border rounded p-2" />
          </div>
        </div>

        <div v-if="exportType === 'bulanan'">
          <div class="mb-4">
            <label class="block text-sm font-medium mb-2">Pilihan Export Bulanan</label>
            <div class="flex flex-col gap-2">
              <label class="cursor-pointer p-3 border rounded-lg flex items-center hover:bg-gray-50 transition" :class="{'border-primary-dark bg-blue-50/50': monthType === 'current'}">
                <input type="radio" v-model="monthType" value="current" class="mr-3" />
                <span class="font-medium">Bulan Ini</span>
              </label>
              <label class="cursor-pointer p-3 border rounded-lg flex items-center hover:bg-gray-50 transition" :class="{'border-primary-dark bg-blue-50/50': monthType === 'specific'}">
                <input type="radio" v-model="monthType" value="specific" class="mr-3" />
                <span class="font-medium">Pilih Bulan Spesifik</span>
              </label>
            </div>
          </div>

          <div v-if="monthType === 'specific'" class="flex gap-2 mb-3 p-3 bg-gray-50 rounded-lg border">
            <div class="w-1/2">
              <label class="block text-sm font-medium mb-1">Bulan</label>
              <select v-model="selectedMonth" required class="w-full border rounded p-2 bg-white">
                <option v-for="m in 12" :key="m" :value="m">{{ m }}</option>
              </select>
            </div>
            <div class="w-1/2">
              <label class="block text-sm font-medium mb-1">Tahun</label>
              <input v-model="selectedYear" type="number" required class="w-full border rounded p-2 bg-white" />
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-2 mt-4">
          <button type="button" @click="$emit('close')" class="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">
            Batal
          </button>
          <button type="submit"  class="px-4 py-2 bg-primary-dark text-white rounded hover:bg-primary-red transition">
            Export
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const props = defineProps<{ visible: boolean }>();
const emit = defineEmits(["close", "exported"]);

const exportType = ref("harian");
const monthType = ref("current");
const selectedMonth = ref(new Date().getMonth() + 1);
const selectedYear = ref(new Date().getFullYear());

const fromDate = ref("");
const toDate = ref("");

const { exportAttendance, exportRecapBulanan } = useAttendance();

const submitExport = async () => {
  if (exportType.value === "harian") {
    if (!fromDate.value || !toDate.value) return;
    await exportAttendance(fromDate.value, toDate.value);
  } else {
    if (monthType.value === "current") {
      await exportRecapBulanan();
    } else {
      if (!selectedMonth.value || !selectedYear.value) return;
      await exportRecapBulanan(selectedMonth.value.toString(), selectedYear.value.toString());
    }
  }
  emit("exported"); 
};
</script>

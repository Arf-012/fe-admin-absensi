<template>
  <div v-if="visible" class="glass-card fixed inset-0 flex items-center justify-center z-50">
    <div class="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
      <h2 class="text-lg font-bold mb-4">Export Absensi</h2>

      <form @submit.prevent="submitExport">
        <div class="mb-3">
          <label class="block text-sm font-medium">Dari Tanggal</label>
          <input v-model="fromDate" type="date" required class="w-full border rounded p-2" />
        </div>
        <div class="mb-3">
          <label class="block text-sm font-medium">Sampai Tanggal</label>
          <input v-model="toDate" type="date" required class="w-full border rounded p-2" />
        </div>

        <div class="flex justify-end gap-2 mt-4">
          <button type="button" @click="$emit('close')" class="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">
            Batal
          </button>
          <button type="submit"  class="px-4 py-2 bg-primary-dark text-white rounded hover:bg-primary-red">
            export
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";

const props = defineProps<{ visible: boolean }>();
const emit = defineEmits(["close", "exported"]);

const fromDate = ref("");
const toDate = ref("");

const { exportAttendance } = useAttendance();

const submitExport = async () => {
  if (!fromDate.value || !toDate.value) return;
  await exportAttendance(fromDate.value, toDate.value);
  emit("exported"); // bisa dipakai parent untuk refresh
  emit("close");
};
</script>

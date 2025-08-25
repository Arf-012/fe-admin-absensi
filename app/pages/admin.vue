<template>
  <div class="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-50">
    <HeaderPanel @exportAttendance="showModalExport = true" />

    <div class="flex-grow flex flex-col gap-3 p-5">
      <SearchFilter
        v-model:tanggal="tanggal"
        v-model:search="searchQuery"
        @addUser="showAddUserModal = true"
      />

      <ModalForm
        :visible="showAddUserModal"
        @close="showAddUserModal = false"
        @saved="handleSaved"
      />

      <ModalExport
        :visible="showModalExport"
        @close="showModalExport = false"
      />

      <div class="flex flex-row justify-between items-center gap-2 w-full">
      </div>

      <AttedanceTable
        v-if="attendance.length > 0"
        :data="attendance"
        :search="searchQuery"
      />
      <div v-else class="rounded-2xl p-5">
        <div class="text-center text-primary-dark text-5xl">
          <Icon name="lucide-calendar" />
          <p class="text-gray-500 text-lg font-medium">
            Tidak ada data absensi untuk tanggal ini.
          </p>
        </div>
      </div>
    </div>

    <Footer />
  </div>
</template>


<script setup lang="ts">
import type { UserCount } from "~/types/main.type";
const { attendance, fetchAttendance, CountAllUser } = useAttendance();
const { Register } = UseAuth();

const tanggal = ref(new Date().toISOString().substring(0, 10));
const searchQuery = ref("");
const showAddUserModal = ref(false);
const showModalExport = ref(false);

const userCount = ref<UserCount | null>(null);

const handleSaved = () => {
  showAddUserModal.value = false;
  fetchAttendance(tanggal.value);
};

onMounted(async () => {
  userCount.value = await CountAllUser();
  fetchAttendance(tanggal.value);
});

watch(tanggal, (newTanggal) => {
  fetchAttendance(newTanggal);
});
</script>

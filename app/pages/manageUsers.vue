<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
    <HeaderPanel @exportAttendance="showModalExport = true" />

    <div class="flex flex-col gap-3 p-5">
      <SearchFilter
        v-model:tanggal="tanggal"
        v-model:search="searchQuery"
        v-model:role="selectedRole"
        :show-role-filter="true"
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

      <div
        class="flex flex-wrap md:flex-nowrap flex-row justify-between items-center gap-2 w-full"
      >
        <UsersCard
          v-if="userCount"
          text="Total Pegawai"
          :value="userCount.total_users"
          logo="lucide-users"
          bg-color="bg-blue-100"
          icon-color="text-blue-500"
          :details="userCount.per_role"
        >
          <template #icon>
            <Icon name="lucide-users" class="w-8 h-8 text-blue-500" />
          </template>

          <template #details>
            <div
              v-for="(count, role) in userCount.per_role"
              :key="role"
              class="flex justify-between text-sm text-gray-600"
            >
              <span class="capitalize">{{ role }}</span>
              <span>{{ count }}</span>
            </div>
          </template>
        </UsersCard>

        <InfoCard
          text="Pegawai Hadir"
          :data="
            attendance
              .filter((item) => item.keterangan_masuk === 'hadir')
              .length.toString()
          "
          logo="lucide-user-check"
          bg-color="bg-green-400"
        />

        <InfoCard
          text="Pegawai Izin"
          :data="
            attendance
              .filter((item) => item.keterangan_masuk === 'izin')
              .length.toString()
          "
          logo="lucide-user-plus"
          bg-color="bg-yellow-400"
        />

        <InfoCard
          text="Pegawai Alpha"
          :data="
            attendance
              .filter((item) => item.keterangan_masuk === 'tidak hadir')
              .length.toString()
          "
          logo="lucide-user-x"
          bg-color="bg-red-400"
        />

        <InfoCard
          text="Pegawai Sakit"
          :data="
            attendance
              .filter((item) => item.keterangan_masuk === 'sakit')
              .length.toString()
          "
          logo="lucide-user-x"
          bg-color="bg-red-400"
        />
      </div>

      <UsersTable
        v-if="users.length > 0"
        :data="users"
        :search="searchQuery"
        :role="selectedRole"
        @refresh="loadData"
      />
      <div v-else-if="users.length === 0 && !isLoading" class="rounded-2xl p-5">
        <div class="text-center text-primary-dark text-5xl">
          <Icon name="lucide-users" />
          <p class="text-gray-500 text-lg font-medium">
            Tidak ada data pegawai.
          </p>
        </div>
      </div>

      <div v-else-if="isLoading" class="flex justify-center items-center h-64">
        <Icon
          name="lucide-loader-2"
          size="8rem"
          class="animate-spin inline-block"
        />
      </div>

      <Footer />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { UserCount, User } from "~/types/main.type";
const { attendance, fetchAttendance, CountAllUser } = useAttendance();
const { fetchAllUsers, updateUser, deleteUser } = useUsers();

const tanggal = ref(new Date().toISOString().substring(0, 10));
const searchQuery = ref("");
const selectedRole = ref("");
const showAddUserModal = ref(false);
const showModalExport = ref(false);
const isLoading = ref(false);

const userCount = ref<UserCount | null>(null);
const users = ref<User[]>([]);

const handleSaved = () => {
  showAddUserModal.value = false;
  loadData();
};

const loadData = async () => {
  isLoading.value = true;
  try {
    userCount.value = await CountAllUser();
    const usersResult = await fetchAllUsers();
    if (usersResult) {
      users.value = usersResult;
    }
    fetchAttendance(tanggal.value);
  } catch (error) {
    console.error("Error loading data:", error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(async () => {
  loadData();
});

watch(tanggal, (newTanggal) => {
  fetchAttendance(newTanggal);
});
</script>

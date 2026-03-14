<template>
  <div
    v-if="showModal"
    class="glass-card fixed inset-0 flex items-center justify-center z-50"
    @click.self="closeModal"
  >
    <div
      class="flex max-w-4xl max-h-[90vh] w-auto h-auto bg-white rounded-lg shadow-lg overflow-hidden"
    >
      <img
        v-if="selectedPhoto"
        :src="`${apiUrl}/storage/${selectedPhoto}`"
        alt="Foto Absensi"
        class="max-w-full max-h-[90vh]"
      />
    </div>
  </div>
  <div class="glass-card rounded-lg shadow-sm border overflow-hidden">
    <!-- nah ini anuan tab nya ger, gua kga ngerti coeg ah, sebenarnya ini sama aja gak sih wok  sama filter -->
    <div class="flex border-b overflow-x-auto">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        @click="activeTab = tab.id"
        class="px-6 py-3 cursor-pointer text-lg font-medium transition-colors whitespace-nowrap"
        :class="[
          activeTab === tab.id
            ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-500/10 '
            : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50',
        ]"
      >
        {{ tab.label }}
      </button>
    </div>

    <div class="overflow-x-auto">
      <table class="w-full">
        <thead class="bg-gray-300">
          <tr>
            <th class="px-4 py-3 text-center text-xs font-semibold">No</th>
            <th class="px-4 py-3 text-center text-xs font-semibold">Nama</th>
            <th class="px-4 py-3 text-center text-xs font-semibold">Email</th>
            <th class="px-4 py-3 text-center text-xs font-semibold">
              Tgl Masuk
            </th>
            <th class="px-4 py-3 text-center text-xs font-semibold">
              Tgl Pulang
            </th>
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
              Keterangan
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
            <th class="px-4 py-3 text-center text-xs font-semibold">Aksi</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr
            v-for="(item, index) in paginatedData"
            :key="item.user_id + item.tgl_masuk"
            class="hover:bg-gray-50 transition-colors"
          >
            <td class="px-4 py-4 text-sm text-center">
              {{ (currentPage - 1) * itemsPerPage + index + 1 }}
            </td>
            <td class="px-4 py-4 text-sm text-center">{{ item.user.name }}</td>
            <td class="px-4 py-4 text-sm text-center">{{ item.user.email }}</td>
            <td class="px-4 py-4 text-sm text-center">{{ item.tgl_masuk }}</td>
            <td class="px-4 py-4 text-sm text-center">{{ item.tgl_pulang || "-" }}</td>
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
            <td class="px-4 py-4 text-sm text-center">{{ item.keterangan }}</td>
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
            <td class="px-4 py-4 text-sm text-center">
              <div class="flex flex-col gap-2 justify-center items-center">
                <button
                  @click="openEditModal(item)"
                  class="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 w-full"
                >
                  Edit
                </button>
                <button
                  @click="confirmDelete(item)"
                  class="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 w-full"
                >
                  Hapus
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <Pagination
      :page="currentPage"
      :totalPages="totalPages"
      :visiblePages="visiblePages"
      @go-to="goToPage"
    />
  </div>

  <ModalEditAttendance
    :visible="editModalVisible"
    :attendance="selectedAttendanceToEdit"
    @close="editModalVisible = false"
    @saved="handleSaved"
  />
</template>

<script lang="ts" setup>
import type { Attendance } from "~/types/main.type";
import Swal from "sweetalert2";

const apiUrl = useRuntimeConfig().public.apiBase;
const { deleteAttendance } = useAttendance();

const emit = defineEmits(["refresh"]);

const props = defineProps<{
  data: Attendance[];
  search: string;
}>();

const currentPage = ref(1);
const itemsPerPage = 10;
const maxVisiblePages = 5;

const showModal = ref(false);
const selectedPhoto = ref<string | null>(null);

const activeTab = ref("guru");
const tabs = [
  { id: "guru", label: "Guru" },
  { id: "satpam", label: "Satpam" },
  { id: "ob", label: "OB" },
  { id: "tata-usaha", label: "Tata-usaha" },
];

function openModal(photo: string) {
  selectedPhoto.value = photo;
  showModal.value = true;
}
function closeModal() {
  showModal.value = false;
  selectedPhoto.value = null;
}

const editModalVisible = ref(false);
const selectedAttendanceToEdit = ref<Attendance | null>(null);

function openEditModal(item: Attendance) {
  selectedAttendanceToEdit.value = item;
  editModalVisible.value = true;
}

function handleSaved() {
  editModalVisible.value = false;
  emit("refresh");
}

async function confirmDelete(item: Attendance) {
  const result = await Swal.fire({
    title: "Apakah Anda yakin?",
    text: "Data absensi ini akan dihapus permanen!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Ya, Hapus!",
    cancelButtonText: "Batal",
  });

  if (result.isConfirmed) {
    try {
      if (!item.id) {
         throw new Error("ID Absensi tidak ditemukan");
      }
      await deleteAttendance(item.id);
      Swal.fire("Terhapus!", "Data absensi berhasil dihapus.", "success");
      emit("refresh");
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "Gagal!",
        text: error?.response?._data?.message || "Terjadi kesalahan saat menghapus data.",
      });
    }
  }
}

const filteredData = computed(() => {
  if (!props.data) return [];
  const keyword = props.search?.toLowerCase() || "";
  const roleFilter = activeTab.value.toLowerCase();

  return props.data.filter((item) => {
    const matchesSearch =
      item.user.name.toLowerCase().includes(keyword) ||
      item.user.no_induk.toLowerCase().includes(keyword);

    const matchesRole = item.user.role.toLowerCase() === roleFilter;

    return matchesSearch && matchesRole;
  });
});

const totalPages = computed(() =>
  Math.ceil(filteredData.value.length / itemsPerPage),
);

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  return filteredData.value.slice(start, start + itemsPerPage);
});

const visiblePages = computed(() => {
  let startPage = Math.max(
    1,
    currentPage.value - Math.floor(maxVisiblePages / 2),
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

// Reset to page 1 when search or active tab changes
watch(
  () => [props.search, activeTab.value],
  () => {
    currentPage.value = 1;
  },
);
</script>

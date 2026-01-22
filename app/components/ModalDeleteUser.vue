<template>
  <div
    v-if="visible"
    class="glass-card fixed inset-0 flex items-center justify-center z-50"
  >
    <div class="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
      <div class="text-center mb-6">
        <div class="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
          <Icon name="lucide-alert-triangle" class="w-8 h-8 text-red-500" />
        </div>
        <h2 class="text-lg font-bold mb-2">Konfirmasi Hapus</h2>
        <p class="text-gray-600">
          Apakah Anda yakin ingin menghapus pegawai
          <span class="font-semibold text-gray-800">{{ user?.name }}</span>?
        </p>
        <p class="text-sm text-gray-500 mt-2">
          Tindakan ini tidak dapat dibatalkan.
        </p>
      </div>

      <div class="flex justify-center gap-3">
        <button
          type="button"
          @click="$emit('close')"
          :disabled="isDeleting"
          class="px-6 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition-colors"
        >
          Batal
        </button>
        <button
          type="button"
          @click="confirmDelete"
          :disabled="isDeleting"
          class="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50"
        >
          {{ isDeleting ? 'Menghapus...' : 'Hapus' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { User } from "~/types/main.type";
import Swal from "sweetalert2";

const props = defineProps<{
  visible: boolean;
  user: User | null;
}>();

const emit = defineEmits(["close", "deleted"]);

const { deleteUser } = useUsers();

const isDeleting = ref(false);

const confirmDelete = async () => {
  if (!props.user) return;

  isDeleting.value = true;

  try {
    await deleteUser(props.user.id);

    Swal.fire({
      icon: "success",
      title: "Berhasil!",
      text: "Pegawai berhasil dihapus.",
      timer: 2000,
      showConfirmButton: false,
    });

    emit("deleted");
  } catch (error: any) {
    Swal.fire({
      icon: "error",
      title: "Gagal!",
      text:
        error?.response?._data?.message ||
        "Terjadi kesalahan saat menghapus data.",
    });

    console.error("Gagal hapus user:", error?.response?._data || error);
  } finally {
    isDeleting.value = false;
  }
};
</script>

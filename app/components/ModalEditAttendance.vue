<template>
  <Teleport to="body">
    <div
      v-if="visible"
      class="fixed inset-0 flex items-center justify-center z-[100] bg-black/50 backdrop-blur-sm m-0 p-0"
    >
      <div class="bg-white p-6 rounded-xl shadow-lg w-full max-w-md relative z-[101]">
        <h2 class="text-lg font-bold mb-4">Edit Absensi</h2>

        <form @submit.prevent="submitForm">
          <div class="mb-3">
            <label class="block text-sm font-medium">Tgl Masuk</label>
            <input
              v-model="form.tgl_masuk"
              type="date"
              required
              class="w-full border rounded p-2"
            />
          </div>

          <div class="mb-3">
            <label class="block text-sm font-medium">Tgl Pulang</label>
            <input
              v-model="form.tgl_pulang"
              type="date"
              class="w-full border rounded p-2"
            />
          </div>

          <div class="mb-3">
            <label class="block text-sm font-medium">Jam Masuk</label>
            <input
              v-model="form.jam_masuk"
              type="time"
              step="1"
              class="w-full border rounded p-2"
            />
          </div>

          <div class="mb-3">
            <label class="block text-sm font-medium">Jam Pulang</label>
            <input
              v-model="form.jam_pulang"
              type="time"
              step="1"
              class="w-full border rounded p-2"
            />
          </div>

          <div class="flex justify-end gap-2 mt-4">
            <button
              type="button"
              @click="$emit('close')"
              class="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Batal
            </button>
            <button
              type="submit"
              :disabled="isSubmitting"
              class="px-4 py-2 bg-primary-dark text-white rounded hover:bg-primary-red disabled:opacity-50"
            >
              {{ isSubmitting ? 'Menyimpan...' : 'Simpan' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import type { Attendance } from "~/types/main.type";
import Swal from "sweetalert2";

const props = defineProps<{
  visible: boolean;
  attendance: Attendance | null;
}>();

const emit = defineEmits(["close", "saved"]);

const { updateAttendance } = useAttendance();

const isSubmitting = ref(false);

const form = ref({
  tgl_masuk: "",
  tgl_pulang: "",
  jam_masuk: "",
  jam_pulang: "",
});

watch(
  () => props.attendance,
  (newAttendance) => {
    if (newAttendance) {
      form.value = {
        tgl_masuk: newAttendance.tgl_masuk || "",
        tgl_pulang: newAttendance.tgl_pulang || "",
        jam_masuk: newAttendance.jam_masuk || "",
        jam_pulang: newAttendance.jam_pulang || "",
      };
    }
  },
  { immediate: true }
);

const submitForm = async () => {
  if (!props.attendance) return;

  isSubmitting.value = true;

  try {
    const dataToUpdate: Record<string, string | null> = {};

    if (form.value.tgl_masuk !== props.attendance.tgl_masuk) {
      dataToUpdate.tgl_masuk = form.value.tgl_masuk;
    }
    if (form.value.tgl_pulang !== props.attendance.tgl_pulang) {
      dataToUpdate.tgl_pulang = form.value.tgl_pulang || null;
    }
    if (form.value.jam_masuk !== props.attendance.jam_masuk) {
      dataToUpdate.jam_masuk = form.value.jam_masuk || null;
    }
    if (form.value.jam_pulang !== props.attendance.jam_pulang) {
      dataToUpdate.jam_pulang = form.value.jam_pulang || null;
    }

    // If nothing changed, just close
    if (Object.keys(dataToUpdate).length === 0) {
      emit("close");
      return;
    }

    await updateAttendance(props.attendance.id, dataToUpdate);

    Swal.fire({
      icon: "success",
      title: "Berhasil!",
      text: "Data absensi berhasil diperbarui.",
      timer: 2000,
      showConfirmButton: false,
    });

    emit("saved");
  } catch (error: any) {
    Swal.fire({
      icon: "error",
      title: "Gagal!",
      text:
        error?.response?._data?.message ||
        "Terjadi kesalahan saat menyimpan data.",
    });

    console.error("Gagal update absensi:", error?.response?._data || error);
  } finally {
    isSubmitting.value = false;
  }
};
</script>

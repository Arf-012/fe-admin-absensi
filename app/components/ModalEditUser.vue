<template>
  <div
    v-if="visible"
    class="glass-card fixed inset-0 flex items-center justify-center z-50"
  >
    <div class="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
      <h2 class="text-lg font-bold mb-4">Edit Pegawai</h2>

      <form @submit.prevent="submitForm">
        <div class="mb-3">
          <label class="block text-sm font-medium">Nama</label>
          <input
            v-model="form.name"
            type="text"
            required
            class="w-full border rounded p-2"
          />
        </div>

        <div class="mb-3">
          <label class="block text-sm font-medium">No Induk</label>
          <input
            v-model="form.no_induk"
            type="text"
            required
            class="w-full border rounded p-2"
          />
        </div>

        <div class="mb-3">
          <label class="block text-sm font-medium">Email</label>
          <input
            v-model="form.email"
            type="email"
            required
            class="w-full border rounded p-2"
          />
        </div>

        <div class="mb-3">
          <label class="block text-sm font-medium">Password (Kosongkan jika tidak ingin mengubah)</label>
          <input
            v-model="form.password"
            type="text"
            placeholder="••••••••"
            class="w-full border rounded p-2"
          />
        </div>

        <div class="mb-3">
          <label class="block text-sm font-medium mb-2">Role</label>
          <div class="flex gap-4">
            <label class="flex items-center gap-2">
              <input
                type="radio"
                value="admin"
                v-model="form.role"
                required
                class="accent-primary-dark"
              />
              admin
            </label>
            <label class="flex items-center gap-2">
              <input
                type="radio"
                value="guru"
                v-model="form.role"
                required
                class="accent-primary-dark"
              />
              guru
            </label>
            <label class="flex items-center gap-2">
              <input
                type="radio"
                value="satpam"
                v-model="form.role"
                required
                class="accent-primary-dark"
              />
              satpam
            </label>
            <label class="flex items-center gap-2">
              <input
                type="radio"
                value="ob"
                v-model="form.role"
                required
                class="accent-primary-dark"
              />
              ob
            </label>
            <label class="flex items-center gap-2">
              <input
                type="radio"
                value="tata-usaha"
                v-model="form.role"
                required
                class="accent-primary-dark"
              />
              tata-usaha
            </label>
          </div>
        </div>

        <div class="flex justify-end gap-2">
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
</template>

<script setup lang="ts">
import type { User } from "~/types/main.type";
import Swal from "sweetalert2";

const props = defineProps<{
  visible: boolean;
  user: User | null;
}>();

const emit = defineEmits(["close", "saved"]);

const { updateUser } = useUsers();

const isSubmitting = ref(false);

const form = ref({
  name: "",
  no_induk: "",
  email: "",
  password: "",
  role: "",
});

watch(
  () => props.user,
  (newUser) => {
    if (newUser) {
      form.value = {
        name: newUser.name,
        no_induk: newUser.no_induk,
        email: newUser.email,
        password: "",
        role: newUser.role,
      };
    }
  },
  { immediate: true }
);

const submitForm = async () => {
  if (!props.user) return;

  isSubmitting.value = true;

  try {
    const dataToUpdate: Record<string, string> = {};

    if (form.value.name !== props.user.name) {
      dataToUpdate.name = form.value.name;
    }
    if (form.value.no_induk !== props.user.no_induk) {
      dataToUpdate.no_induk = form.value.no_induk;
    }
    if (form.value.email !== props.user.email) {
      dataToUpdate.email = form.value.email;
    }
    if (form.value.password) {
      dataToUpdate.password = form.value.password;
    }
    if (form.value.role !== props.user.role) {
      dataToUpdate.role = form.value.role;
    }

    if (Object.keys(dataToUpdate).length === 0) {
      emit("close");
      return;
    }

    await updateUser(props.user.id, dataToUpdate);

    Swal.fire({
      icon: "success",
      title: "Berhasil!",
      text: "Data pegawai berhasil diperbarui.",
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

    console.error("Gagal update user:", error?.response?._data || error);
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <div
    v-if="visible"
    class="glass-card fixed inset-0 flex items-center justify-center z-50"
  >
    <div class="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
      <h2 class="text-lg font-bold mb-4">Tambah User Baru</h2>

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
          <label class="block text-sm font-medium">Password</label>
          <input
            v-model="form.password"
            type="text"
            required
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
            class="px-4 py-2 bg-primary-dark text-white rounded hover:bg-primary-red"
          >
            Simpan
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
const apiUrl = useRuntimeConfig().public.apiBase;

import Swal from "sweetalert2";

const props = defineProps({
  visible: Boolean,
});
const emit = defineEmits(["close", "saved"]);

const form = ref({
  name: "",
  no_induk: "",
  email: "",
  password: "",
  role: "",
});

const submitForm = async () => {
  try {
    await $fetch(`${apiUrl}/api/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: form.value,
    });

    Swal.fire({
      icon: "success",
      title: "Berhasil!",
      text: "User baru berhasil ditambahkan.",
      timer: 2000,
      showConfirmButton: false,
    });

    emit("saved");
    emit("close");
  } catch (error: any) {
    Swal.fire({
      icon: "error",
      title: "Gagal!",
      text:
        error?.response?._data?.message ||
        "Terjadi kesalahan saat menyimpan data.",
    });

    console.error("Gagal tambah user:", error?.response?._data || error);
  }
};
</script>

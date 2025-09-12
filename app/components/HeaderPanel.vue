<template>
    <header class="bg-white shadow-lg border-b border-gray-100 rounded-2xl">
      <div class=" mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-4">
          <div class="flex items-center gap-4">
            <Sidebar @logout="Logout()"/>
            <div>
              <h1 class="text-2xl font-bold text-gray-900">Panel Admin - Trabsen</h1>
              <p class="text-sm text-gray-600 mt-1">Kelola dan pantau absensi karyawan</p>
            </div>
          </div>
          <div class="flex gap-2">
            <button class="flex items-center gap-2 bg-primary-dark hover:bg-secondary-dark text-white px-4 py-2 rounded-lg transition-colors" @click="$emit('exportAttendance')">
              <icon name="lucide-file-down" />
              Export Data
            </button>
            <button @click="Logout" class="flex items-center gap-2 bg-primary-dark hover:bg-secondary-dark text-white px-4 py-2 rounded-lg transition-colors">
              <icon name="lucide-log-out" />
              Log Out
            </button>
          </div>
        </div>
      </div>
    </header>
</template>

<script lang="ts" setup>
import Sidebar from './Sidebar.vue';

  const { Logout } = UseAuth()

  const emit = defineEmits(['exportAttendance', "close"])
</script>

<style>

</style>
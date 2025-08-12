<template>
  <div
    class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex flex-col"
  >
    <div class="flex-grow flex items-center justify-center px-4 py-12">
      <div class="max-w-md w-full">
        <div
          class="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
        >
          <div class="bg-secondary-dark p-8 text-center">
            <img
              src="../../assets/images/logo.webp"
              alt="Logo"
              class="w-14 mx-auto mb-3"
            />
            <h1 class="text-2xl font-bold text-white mb-2">LOGIN</h1>
            <p class="text-blue-100 text-sm">
              Masukkan kredensial untuk masuk ke akun Anda
            </p>
          </div>

          <div class="p-8">
            <form @submit.prevent="handleLogin" class="space-y-6">
              <div class="space-y-2">
                <label
                  for="no_induk"
                  class="block text-gray-700 text-sm font-semibold"
                >
                  Nomor Induk
                </label>
                <div class="relative">
                  <div
                    class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
                  >
                    <Icon name="lucide:user" class="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    id="no_induk"
                    v-model="state.no_induk"
                    class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-dark focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                    placeholder="Masukkan Nomor Induk"
                    required
                  />
                </div>
              </div>

              <div class="space-y-2">
                <label
                  for="password"
                  class="block text-gray-700 text-sm font-semibold"
                >
                  Kata Sandi
                </label>
                <div class="relative">
                  <div
                    class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
                  >
                    <Icon name="lucide:lock" class="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    :type="showPassword ? 'text' : 'password'"
                    id="password"
                    v-model="state.password"
                    class="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-dark focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                    placeholder="Masukkan Password"
                    required
                  />
                  <button
                    type="button"
                    @click="showPassword = !showPassword"
                    class="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    <Icon
                      :name="showPassword ? 'lucide:eye-off' : 'lucide:eye'"
                      class="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                    />
                  </button>
                </div>
                <p
                  v-if="errorMessage"
                  class="text-red-500 text-sm font-semibold text-center"
                >
                  {{ errorMessage }}
                </p>
              </div>

              <button
                :disabled="isLoading"
                class="w-full flex justify-center items-center gap-2 font-mono font-bold rounded-lg py-3 px-6 text-lg border-2 border-primary-dark text-primary-dark hover:bg-primary-dark hover:text-white transition-all hover:shadow-none hover:translate-y-[3px]"
                type="submit"
              >
                <template v-if="isLoading">
                  <Icon
                    name="lucide-loader-2"
                    class="animate-spin inline-block mr-2"
                  />
                  Memproses...
                </template>
                <template v-else>
                  <Icon name="lucide-log-in" />
                  <span>Masuk</span>
                </template>
              </button>
            </form>
          </div>
        </div>

        <!-- Footer -->
        <div
          class="mt-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-200 p-5 text-center"
        >
          <div
            class="flex items-center justify-center space-x-2 text-sm text-gray-600"
          >
            <div class="flex items-center">
              <Icon name="lucide:shield" class="w-4 h-4 text-green-600" />
              <span>Powered by Devaccto RPL</span>
            </div>
            <div class="w-1 h-4 bg-gray-300 rounded-full"></div>
            <div class="flex items-center">
              <span>© 2024 - SMK Plus PNB</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { ApiError } from "~/types/main.type";
const { Login } = UseAuth();

const isLoading = ref(false);
const showPassword = ref(false);
const errorMessage = ref("");

const state = ref({
  no_induk: "",
  password: "",
});

const handleLogin = async () => {
  try {
    isLoading.value = true;
    errorMessage.value = "";
    await Login(state.value);
  } catch (err) {
    const error = err as ApiError;
    errorMessage.value =
      error?.data?.message || error?.message || "Terjadi kesalahan saat login.";
  } finally {
    isLoading.value = false;
  }
};
</script>

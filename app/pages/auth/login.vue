<template>
  <div class="flex justify-center items-center h-screen px-6 ">
    
    <div
      class="absolute top-30 sm:top-36 text-7xl font-extrabold text-secondary-dark opacity-10 select-none pointer-events-none  z-0"
    >
      ABSENSI
    </div>
    <form
      action=""
      class="glass-card flex flex-col gap-6  rounded-xl w-full max-w-md p-8 shadow-2xl z-10"
      @submit.prevent="handleLogin"
    >
      <div class="flex flex-col items-center gap-2 text-center">
        <img src="../../assets/images/LogoPenus.webp" alt="Logo" class="w-14" />
        <h1 class="font-sans font-bold text-3xl text-primary-dark text-shadow-sm">LOGIN</h1>
        <p class="text-primary-dark font-sans text-md text-shadow-sm">
          Masukkan kredensial untuk masuk ke akun Anda
        </p>
      </div>

      <div class="flex flex-col gap-2 text-primary-dark">
        <label for="noInduk" class="text-sm font-medium">No Induk</label>
        <input
          class="bg-primary-light rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-primary-dark text-black"
          type="text"
          id="noInduk"
          name="noInduk"
          v-model="state.no_induk"
          required
        />
      </div>

      <div class="flex flex-col gap-2 text-primary-dark">
        <label for="password" class="text-sm font-medium">Kata Sandi</label>
        <input
          class="bg-primary-light rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-primary-dark text-black"
          type="password"
          id="password"
          name="password"
          v-model="state.password"
          required
        />
      </div>

      <button
        class="hover:bg-primary-dark hover:text-primary-light font-mono text-primary-dark font-bold border-2 border-primary-dark rounded-lg py-3 px-6 text-lg w-full transition-all hover:shadow-none hover:translate-y-[3px]"
        type="submit"
      >
        Masuk
      </button>
    </form>
  </div>
</template>

<script lang="ts" setup>
const { Login } = UseAuth()

const state = ref({
    no_induk: '',
    password: ''
  }
  )

const handleLogin = async () => {
  try {
    await Login(state.value)
  } catch (error) {
    console.error('login gagal', error)
  }
}
</script>

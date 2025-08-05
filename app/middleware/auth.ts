export default defineNuxtRouteMiddleware((to, from) => {
    const { getToken } = UseStorage()
    const token = getToken()

    if (!token) {
        return navigateTo("/auth/login")
    }

})

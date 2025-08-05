import type { loginResponse } from "~/types/main.type";
import { UseStorage } from "./useStorage" 

export const UseAuth = () => {
   const { setToken } = UseStorage();
  const apiUrl = "https://api-absensi.synchronizeteams.my.id/api";

  const Login = async (data: any) => {
    try {
      const res: loginResponse = await $fetch(`${apiUrl}/auth/login`, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        method: "POST",
        body: data,
      });
      setToken(res.token)

      if (res) {
        navigateTo('/admin')
        console.log(res)
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return { Login };
};

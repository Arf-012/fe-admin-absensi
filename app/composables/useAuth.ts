import type { loginResponse } from "~/types/main.type";
import { UseStorage } from "./useStorage" 

export const UseAuth = () => {
   const { setToken } = UseStorage();
  const apiUrl = "http://127.0.0.1:8000/api";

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


  const Logout = async () => {
    try {
      setToken("")
      return navigateTo("auth/login")
    } catch (error) {
      
    }
  }

  return { Login, Logout };
};

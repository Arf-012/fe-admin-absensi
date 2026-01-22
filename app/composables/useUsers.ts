import type { User } from "~/types/main.type";

export const useUsers = () => {
  const { getToken } = UseStorage();
  const users = ref<User[]>([]);
  const isLoading = ref(false);

  const apiUrl = useRuntimeConfig().public.apiBase;

  /**
   * Fetch all users from API
   * @returns Array of users
   */
  const fetchAllUsers = async (): Promise<User[]> => {
    const token = await getToken();
    isLoading.value = true;
    try {
      const res = await $fetch<User[] | { data: User[] }>(`${apiUrl}/api/v1/admin/users`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
      });

      // Handle both direct array and wrapped response formats
      if (Array.isArray(res)) {
        users.value = res;
      } else if (res && 'data' in res && Array.isArray(res.data)) {
        users.value = res.data;
      } else {
        users.value = [];
        console.warn("Unexpected API response format:", res);
      }

      console.log("Fetched users:", users.value.length);
      return users.value;
    } catch (error) {
      users.value = [];
      console.error("Error fetching users:", error);
      throw error;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * Update user information
   * @param id - User ID (numeric id, not user_id)
   * @param data - Partial user data to update
   */
  const updateUser = async (
    id: number,
    data: Partial<{
      name: string;
      no_induk: string;
      email: string;
      password: string;
      role: string;
    }>
  ) => {
    const token = await getToken();
    try {
      const res = await $fetch(`${apiUrl}/api/v1/admin/users/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        body: data,
      });

      return res;
    } catch (error) {
      console.error("Error updating user:", error);
      throw error;
    }
  };

  /**
   * Delete user by ID
   * @param id - User ID (numeric id, not user_id)
   */
  const deleteUser = async (id: number) => {
    const token = await getToken();
    try {
      const res = await $fetch(`${apiUrl}/api/v1/admin/users/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
      });

      return res;
    } catch (error) {
      console.error("Error deleting user:", error);
      throw error;
    }
  };

  return {
    users,
    isLoading,
    fetchAllUsers,
    updateUser,
    deleteUser,
  };
};

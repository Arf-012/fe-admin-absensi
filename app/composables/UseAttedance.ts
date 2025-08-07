import type { Attendance } from "~/types/main.type";

export const useAttendance = () => {
  const { getToken } = UseStorage()
  const attendance = ref<Attendance[]>([]);

  const apiUrl = useRuntimeConfig().public.apiBase;

  const fetchAttendance = async (tanggal: string) => {
    const token = await getToken()
    try {
      const res = await $fetch<Attendance[]>(`${apiUrl}/absen/cek/${tanggal}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "authorization": `Bearer ${token}`
        },
      });

      attendance.value = res;
    } catch (error) {
      attendance.value = []
      console.error("Error fetching attendance:", error);
    }
  };

  return {
    attendance,
    fetchAttendance,
  };
};

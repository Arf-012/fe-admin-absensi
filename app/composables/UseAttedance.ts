import type { Attendance } from "~/types/main.type";

export const useAttendance = () => {
  const { getToken } = UseStorage()
  const attendance = ref<Attendance[]>([]);

  const apiUrl = useRuntimeConfig().public.apiBase;

  const fetchAttendance = async (tanggal: string) => {
    const token = await getToken()
    try {
      const res = await $fetch<Attendance[]>(`${apiUrl}/v1/absen/cek/${tanggal}`, {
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

  const exportAttendance = async (from: string, to: string) => {
    try {
      const token = await getToken()
      const response = await $fetch<Blob>(`${apiUrl}/v1/admin/export-absensi?from=${from}&to=${to}`, {
        method: "GET",
        headers: {
          "authorization": `Bearer ${token}`,
          "accept": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        },
        responseType: "blob", // penting supaya dapat file
      });

      // Buat file blob untuk di-download
      const blob = new Blob([response], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `absensi-${from}-to-${to}.xlsx`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Gagal export data:", error);
    } finally {
    }
  };


  return {
    attendance,
    fetchAttendance,
    exportAttendance
  };
};  

import type { Attendance, UserCount } from "~/types/main.type";

export const useAttendance = () => {
  const { getToken } = UseStorage()
  const attendance = ref<Attendance[]>([]);

  const apiUrl = useRuntimeConfig().public.apiBase;

  const fetchAttendance = async (tanggal: string) => {
    const token = await getToken()
    try {
      const res = await $fetch<Attendance[]>(`${apiUrl}/api/v1/absen/cek/${tanggal}`, {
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
        const token = await getToken();
        
        const response = await fetch(`${apiUrl}/api/v1/admin/export-absensi?from=${from}&to=${to}`, {
            method: "GET",
            headers: {
                "authorization": `Bearer ${token}`,
                "accept": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                "content-type": "aplication/json"
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `absensi-${from}-to-${to}.xlsx`;
        document.body.appendChild(a); 
        a.click();
        document.body.removeChild(a); 
        window.URL.revokeObjectURL(url);
        
    } catch (error) {
        console.error("Gagal export data:", error);
        alert('Gagal mengunduh file. Silakan coba lagi.');
    }
};

const CountAllUser = async () => {
  const token = await getToken()

    try {
        const res = await $fetch<UserCount>(`${apiUrl}/api/v1/admin/count-user`, {
          method: "GET",
          headers: {
            "authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
          }
        })

        return res
    } catch (error) {
        console.error("Error fetching user count:", error);
        return null
    }
}


  return {
    attendance,
    fetchAttendance,
    exportAttendance,
    CountAllUser
  };
};  

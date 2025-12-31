// API Configuration
const API_BASE_URL = 'http://127.0.0.1:8000/api/v1'; // Ganti dengan URL API Laravel Anda

// Helper function untuk membuat HTTP request
const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  const url = `${API_BASE_URL}${endpoint}`;
  console.log(`[API] Request: ${options.method || 'GET'} ${url}`);

  try {
    const response = await fetch(url, config);
    console.log(`[API] Response status: ${response.status}`);
    
    // Check content type before parsing
    const contentType = response.headers.get('content-type');
    let data;
    
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
      console.log(`[API] Response data:`, data);
    } else {
      const text = await response.text();
      console.error('[API] Non-JSON response:', text);
      throw {
        status: response.status,
        message: 'Server mengembalikan response tidak valid',
        errors: null,
      };
    }

    if (!response.ok) {
      throw {
        status: response.status,
        message: data.message || 'Terjadi kesalahan',
        errors: data.errors || null,
      };
    }

    return data;
  } catch (error) {
    console.error('[API] Request Error:', error);
    // Jika error dari network (bukan dari server response)
    if (!error.status) {
      throw {
        status: 0,
        message: 'Tidak dapat terhubung ke server. Pastikan server Laravel berjalan di http://127.0.0.1:8000',
        errors: null,
      };
    }
    throw error;
  }
};

// Auth API
export const authAPI = {
  login: async (username, password) => {
    return await apiRequest('/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
  },

  logout: async () => {
    return await apiRequest('/logout', {
      method: 'POST',
    });
  },

  me: async () => {
    return await apiRequest('/me');
  },
};

// Karyawan API
export const karyawanAPI = {
  getProfile: async () => {
    return await apiRequest('/karyawan/profile');
  },

  updateProfile: async (data) => {
    return await apiRequest('/karyawan/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
};

// Jadwal API
export const jadwalAPI = {
  getAll: async () => {
    return await apiRequest('/jadwal');
  },

  getToday: async () => {
    return await apiRequest('/jadwal/today');
  },

  getShifts: async () => {
    return await apiRequest('/jadwal/shifts');
  },
};

// Cuti API
export const cutiAPI = {
  getAll: async () => {
    return await apiRequest('/cuti');
  },

  create: async (data) => {
    return await apiRequest('/cuti', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  getSaldo: async () => {
    return await apiRequest('/cuti/saldo');
  },
};

// Izin API
export const izinAPI = {
  getAll: async () => {
    return await apiRequest('/izin');
  },

  create: async (data) => {
    return await apiRequest('/izin', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

// Absensi API
export const absensiAPI = {
  getAll: async () => {
    return await apiRequest('/absensi');
  },

  getToday: async () => {
    return await apiRequest('/absensi/today');
  },

  getTodaySchedule: async () => {
    return await apiRequest('/absensi/today-schedule');
  },

  clockIn: async (lokasi_id, latitude, longitude, foto_masuk) => {
    return await apiRequest('/absensi/clock-in', {
      method: 'POST',
      body: JSON.stringify({ lokasi_id, latitude, longitude, foto_masuk }),
    });
  },

  clockOut: async (latitude, longitude, foto_keluar) => {
    return await apiRequest('/absensi/clock-out', {
      method: 'POST',
      body: JSON.stringify({ latitude, longitude, foto_keluar }),
    });
  },

  getLocations: async () => {
    return await apiRequest('/absensi/locations');
  },

  getStatistics: async () => {
    return await apiRequest('/absensi/statistics');
  },
};

// Export default
export default {
  authAPI,
  karyawanAPI,
  jadwalAPI,
  cutiAPI,
  izinAPI,
  absensiAPI,
};

import axios from 'axios';

const axiosClient = axios.create({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Response interceptor for centralized error logging
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with a status outside the 2xx range
      console.error(
        `[axiosClient] HTTP ${error.response.status} — ${error.response.config?.url}`,
        error.response.data,
      );
    } else if (error.request) {
      // Request was made but no response received (network error / timeout)
      console.error(
        '[axiosClient] No response received:',
        error.message,
      );
    } else {
      // Something went wrong while setting up the request
      console.error('[axiosClient] Request setup error:', error.message);
    }

    return Promise.reject(error);
  },
);

export default axiosClient;

import axios from "axios";

export const apiClient = axios.create({
  baseURL: "http://localhost:3006",
  timeout: 3000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const localKey = localStorage.getItem("communityKey");
  let token;
  if (localKey) {
    token = JSON.parse(localKey);
  }
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

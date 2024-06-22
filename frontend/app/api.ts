import axios from "axios";
import {ACCESS_TOKEN} from "@/constants/vars";

const api = axios.create({
    // baseURL: import.meta.env.VITE_API_URL,
    baseURL: process.env.DJANGO_AUTH_BASE_URL,
});
//
// api.interceptors.request.use(
//     (config) => {
//         const token = localStorage.getItem(ACCESS_TOKEN);
//         if (token) {
//             config.headers.Authorization = `Bearer ${token}`;
//         }
//         return config;
//     },
//     (error) => {
//         return Promise.reject(error);
//     }
// );

export default api;
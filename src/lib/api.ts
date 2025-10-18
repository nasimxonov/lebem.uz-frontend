import axios, { AxiosInstance, AxiosRequestConfig } from "axios";

// @ts-ignore

export const BASE_URL = import.meta.env.VITE_BASE_URL ?? "https://lebemuz.duckdns.org";

export const API_BASE_URL: string = BASE_URL + "/api";

export const buildAbsoluteUrl = (url: string) => `${BASE_URL}${url}`;

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        "Content-Type": "application/json",
      },
      // validateStatus: (status) => status > 500
    });

    // @ts-ignore
    this.client.interceptors.request.use((config: AxiosRequestConfig) => {
      const token = localStorage.getItem("token");
      if (token && config.headers) {
        (config.headers as Record<string, string>).Authorization = `Bearer ${token}`;
      }
      return config;
    });

    this.client.interceptors.response.use(
      (res: any) => res,
      (error: any) => {
        return Promise.reject(error);
      }
    );
  }

  async get<T>(endpoint: string, config?: AxiosRequestConfig): Promise<T> {
    const res = await this.client.get<T>(endpoint, config);
    return res.data;
  }

  async post<T>(endpoint: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const res = await this.client.post<T>(endpoint, data, config);
    return res.data;
  }

  async put<T>(endpoint: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const res = await this.client.put<T>(endpoint, data, config);
    return res.data;
  }

  async patch<T>(endpoint: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const res = await this.client.patch<T>(endpoint, data, config);
    return res.data;
  }

  async delete<T>(endpoint: string, config?: AxiosRequestConfig): Promise<T> {
    const res = await this.client.delete<T>(endpoint, config);
    return res.data;
  }
}

export const api = new ApiClient();
